import { Bookmark, BookmarkCheck, MapPin } from 'lucide-react'
import { Badge, Button, Card } from './UI'

export default function JobCard({
  job,
  isRecommended = false,
  isSaved = false,
  isApplied = false,
  onToggleSave,
  onApplyClick,
}) {
  return (
    <Card hover className="job-card">
      <div className="job-card__header">
        <div className="company-avatar" aria-hidden="true">
          {job.companyLogoText || 'CO'}
        </div>
        <div className="job-card__title-wrap">
          <div className="job-card__top-row">
            <div>
              <h3 className="job-card__title">{job.title}</h3>
              <p className="job-card__company">
                {job.companyName}
                {job.category ? ` · ${job.category}` : ''}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {isRecommended && <Badge tone="gradient">Recommended</Badge>}
              {job.isDemo && <Badge tone="gray">Demo Data</Badge>}
            </div>
          </div>
        </div>
      </div>

      <div className="job-card__meta-line">
        <span>
          <MapPin size={13} style={{ verticalAlign: -2 }} /> {job.location}
        </span>
        <span>{job.jobType}</span>
        {job.experienceLevel && <span>{job.experienceLevel}</span>}
        <strong style={{ color: 'var(--navy)' }}>{job.salaryDisplay}</strong>
      </div>

      <p className="job-card__desc">{job.description}</p>

      <div className="tag-row">
        {(job.requiredSkills || []).map((skill) => (
          <span key={skill} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>

      <div className="job-card__footer">
        <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
          {job.isDemo ? 'Sample listing' : 'Verified opportunity'}
        </span>
        <div className="job-card__actions">
          <Button
            size="sm"
            variant={isSaved ? 'secondary' : 'ghost'}
            onClick={() => onToggleSave?.(job)}
          >
            {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            {isSaved ? 'Saved' : 'Save'}
          </Button>
          {isApplied ? (
            <Badge tone="green">Applied</Badge>
          ) : (
            <Button size="sm" variant="primary" onClick={() => onApplyClick?.(job)}>
              Apply
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
