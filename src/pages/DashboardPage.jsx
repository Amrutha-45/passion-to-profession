import { useEffect, useState } from 'react'
import { ArrowRight, Compass } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import JobCard from '../components/JobCard'
import { AlertBanner, Button, LoadingSpinner } from '../components/UI'
import { useApp } from '../context/AppContext'
import { applyToJob, fetchJobMatchStates, fetchJobs, toggleSaveJob } from '../services/dataService'
import { isJobRecommendedForPassion } from '../utils/jobsData'

export default function DashboardPage() {
  const { user, profile, latestPassion } = useApp()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [jobs, setJobs] = useState([])
  const [savedIds, setSavedIds] = useState([])
  const [appliedIds, setAppliedIds] = useState([])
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

  if (loading) return <LoadingSpinner label="Loading your dashboard…" />

  const matchedJobs = latestPassion
    ? jobs.filter((job) => isJobRecommendedForPassion(job, latestPassion))
    : []
  const recommendedJobs = (matchedJobs.length > 0 ? matchedJobs : jobs).slice(0, 4)
  const displayName = profile?.full_name || user?.name || 'Student'

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>
            Welcome back, <span className="text-gradient">{displayName}</span>
          </h1>
          <p>Explore career opportunities aligned with your interests and assessment results.</p>
        </div>
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />
      <AlertBanner type="success" message={statusMsg} onClose={() => setStatusMsg('')} />

      <div className="cta-banner">
        <div>
          <h2>
            {latestPassion
              ? `Identified Passion: ${latestPassion.passion_category}`
              : 'Discover your career direction'}
          </h2>
          <p>
            {latestPassion
              ? 'Your job feed is personalized using your latest passion test result.'
              : 'Complete a 2-minute passion test to unlock tailored job recommendations.'}
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate('/passion')}>
          <Compass size={16} />
          {latestPassion ? 'Retake Passion Test' : 'Start Passion Test'}
        </Button>
      </div>

      <div className="section-head">
        <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Recommended Jobs</h2>
        <Link to="/jobs" style={{ fontSize: '0.88rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          View all jobs <ArrowRight size={15} />
        </Link>
      </div>

      <div className="grid grid--2">
        {recommendedJobs.map((job) => (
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

      {applyingJob && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Apply for job">
          <div className="modal-card">
            <h2 style={{ fontSize: '1.2rem', marginBottom: 4 }}>Apply for {applyingJob.title}</h2>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: 14 }}>
              {applyingJob.companyName} · {applyingJob.location} · {applyingJob.salaryDisplay}
            </p>
            <p style={{ fontSize: '0.9rem', marginBottom: 18 }}>
              Your profile ({displayName}, {profile?.email || user.email}) will be submitted with this application.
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
