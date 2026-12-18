import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import JobCard from '../components/JobCard'
import { AlertBanner, Badge, Button, Card, EmptyState, InputField, LoadingSpinner, SelectField } from '../components/UI'
import { useApp } from '../context/AppContext'
import { applyToJob, fetchJobMatchStates, fetchJobs, toggleSaveJob } from '../services/dataService'
import {
  EXPERIENCE_LEVELS,
  JOB_CATEGORIES,
  JOB_TYPES,
  SALARY_FILTERS,
  isJobRecommendedForPassion,
} from '../utils/jobsData'

export default function JobsPortalPage() {
  const { user, profile, latestPassion } = useApp()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [jobs, setJobs] = useState([])
  const [savedIds, setSavedIds] = useState([])
  const [appliedIds, setAppliedIds] = useState([])
  const [tab, setTab] = useState('recommended') // 'recommended' | 'all' | 'saved' | 'applied'

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [locationFilter, setLocationFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [expFilter, setExpFilter] = useState('All')
  const [salaryFilter, setSalaryFilter] = useState('all')

  const [applyingJob, setApplyingJob] = useState(null)
  const [applying, setApplying] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      try {
        const [jobList, userState] = await Promise.all([
          fetchJobs(),
          fetchJobMatchStates(user.id),
        ])
        if (!active) return
        setJobs(jobList)
        setSavedIds(userState.savedIds)
        setAppliedIds(userState.appliedIds)
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [user.id])

  const handleToggleSave = async (job) => {
    const shouldSave = !savedIds.includes(job.id)
    setSavedIds((prev) => (shouldSave ? [...prev, job.id] : prev.filter((id) => id !== job.id)))
    try {
      await toggleSaveJob(user, job, shouldSave, latestPassion?.passion_category || '')
      setStatusMsg(shouldSave ? `Saved "${job.title}".` : `Removed "${job.title}" from saved jobs.`)
    } catch (err) {
      setSavedIds((prev) => (shouldSave ? prev.filter((id) => id !== job.id) : [...prev, job.id]))
      setError(err.message)
    }
  }

  const handleConfirmApply = async () => {
    if (!applyingJob) return
    setApplying(true)
    setError('')
    try {
      await applyToJob(user, applyingJob, latestPassion?.passion_category || '')
      setAppliedIds((prev) => [...prev, applyingJob.id])
      setStatusMsg(`Application saved for "${applyingJob.title}".`)
      setApplyingJob(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setApplying(false)
    }
  }

  if (loading) return <LoadingSpinner label="Loading recommended jobs…" />

  const recommendedList = jobs.filter((job) => isJobRecommendedForPassion(job, latestPassion))

  const visibleJobs = jobs.filter((job) => {
    if (tab === 'recommended' && latestPassion && !isJobRecommendedForPassion(job, latestPassion)) {
      return false
    }
    if (tab === 'saved' && !savedIds.includes(job.id)) return false
    if (tab === 'applied' && !appliedIds.includes(job.id)) return false

    const q = query.trim().toLowerCase()
    if (q) {
      const text = `${job.title} ${job.companyName} ${job.category || ''} ${(job.requiredSkills || []).join(' ')}`.toLowerCase()
      if (!text.includes(q)) return false
    }
    if (categoryFilter !== 'All' && job.category !== categoryFilter) return false
    if (locationFilter.trim() && !job.location.toLowerCase().includes(locationFilter.trim().toLowerCase())) {
      return false
    }
    if (typeFilter !== 'All' && job.jobType !== typeFilter) return false
    if (expFilter !== 'All' && job.experienceLevel !== expFilter) return false
    if (salaryFilter !== 'all' && (job.salaryMin || 0) < Number(salaryFilter)) return false
    return true
  })

  const clearFilters = () => {
    setQuery('')
    setCategoryFilter('All')
    setLocationFilter('')
    setTypeFilter('All')
    setExpFilter('All')
    setSalaryFilter('all')
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>
            Recommended <span className="text-gradient">Jobs</span>
          </h1>
          <p>
            {latestPassion
              ? `Personalized opportunities for your ${latestPassion.passion_category} profile.`
              : 'Browse open opportunities or take the Passion Test for personalized matches.'}
          </p>
        </div>
        <Badge tone="gray">Sample roles labeled as Demo Data</Badge>
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />
      <AlertBanner type="success" message={statusMsg} onClose={() => setStatusMsg('')} />

      {!latestPassion && (
        <div className="cta-banner" style={{ padding: '16px 20px', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: '1rem' }}>Personalize your job feed</h2>
            <p>Take the passion test to highlight jobs that fit your interests.</p>
          </div>
          <Button size="sm" variant="primary" onClick={() => navigate('/passion')}>
            Start Passion Test
          </Button>
        </div>
      )}

      <div className="pill-tabs">
        <button
          type="button"
          className={`pill-tab ${tab === 'recommended' ? 'pill-tab--active' : ''}`}
          onClick={() => setTab('recommended')}
        >
          Recommended ({latestPassion ? recommendedList.length : jobs.length})
        </button>
        <button
          type="button"
          className={`pill-tab ${tab === 'all' ? 'pill-tab--active' : ''}`}
          onClick={() => setTab('all')}
        >
          All Jobs ({jobs.length})
        </button>
        <button
          type="button"
          className={`pill-tab ${tab === 'saved' ? 'pill-tab--active' : ''}`}
          onClick={() => setTab('saved')}
        >
          Saved ({savedIds.length})
        </button>
        <button
          type="button"
          className={`pill-tab ${tab === 'applied' ? 'pill-tab--active' : ''}`}
          onClick={() => setTab('applied')}
        >
          Applied ({appliedIds.length})
        </button>
      </div>

      <Card style={{ marginBottom: 22, padding: 18 }}>
        <div className="grid grid--3" style={{ gap: 12 }}>
          <InputField
            label="Search"
            placeholder="Job title, company, category, or skill"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <SelectField
            label="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            options={JOB_CATEGORIES}
          />
          <InputField
            label="Location"
            placeholder="City or Remote"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          />
        </div>
        <div className="grid grid--3" style={{ gap: 12 }}>
          <SelectField
            label="Job Type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={JOB_TYPES}
          />
          <SelectField
            label="Experience"
            value={expFilter}
            onChange={(e) => setExpFilter(e.target.value)}
            options={EXPERIENCE_LEVELS}
          />
          <SelectField
            label="Minimum Salary"
            value={salaryFilter}
            onChange={(e) => setSalaryFilter(e.target.value)}
            options={SALARY_FILTERS}
          />
        </div>
        <div className="row-between" style={{ marginTop: 4 }}>
          <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
            Showing {visibleJobs.length} {visibleJobs.length === 1 ? 'opportunity' : 'opportunities'}
          </span>
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Reset filters
          </Button>
        </div>
      </Card>

      {visibleJobs.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching jobs found"
          description="Adjust your search or filters to view more opportunities."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setTab('all')
                clearFilters()
              }}
            >
              Show All Jobs
            </Button>
          }
        />
      ) : (
        <div className="grid grid--2">
          {visibleJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isRecommended={isJobRecommendedForPassion(job, latestPassion)}
              isSaved={savedIds.includes(job.id)}
              isApplied={appliedIds.includes(job.id)}
              onToggleSave={handleToggleSave}
              onApplyClick={(j) => setApplyingJob(j)}
            />
          ))}
        </div>
      )}

      {applyingJob && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Apply for job">
          <div className="modal-card">
            <h2 style={{ fontSize: '1.2rem', marginBottom: 4 }}>Apply for {applyingJob.title}</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 14 }}>
              {applyingJob.companyName} · {applyingJob.location} · {applyingJob.salaryDisplay}
            </p>
            <p style={{ fontSize: '0.9rem', marginBottom: 18 }}>
              Your profile ({profile?.full_name || user.name}, {profile?.email || user.email}) will be included with this application.
            </p>
            <div className="row-actions">
              <Button variant="primary" loading={applying} onClick={handleConfirmApply}>
                Submit Application
              </Button>
              <Button variant="secondary" onClick={() => setApplyingJob(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
