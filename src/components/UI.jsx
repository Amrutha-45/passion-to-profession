import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`btn btn--${variant} btn--${size} ${className}`.trim()}
      {...props}
    >
      {loading && <Loader2 size={15} className="spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div className={`card ${hover ? 'card--hover' : ''} ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export function ProgressBar({ value = 0, max = 100, label, showPercent = true }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0
  return (
    <div className="progress-wrap">
      {(label || showPercent) && (
        <div className="progress-head">
          <span>{label}</span>
          {showPercent && <span>{pct}%</span>}
        </div>
      )}
      <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function Badge({ children, tone = 'blue', className = '' }) {
  return <span className={`badge badge--${tone} ${className}`.trim()}>{children}</span>
}

export function AlertBanner({ type = 'info', message, onClose }) {
  if (!message) return null
  const Icon = type === 'error' ? AlertCircle : type === 'success' ? CheckCircle2 : Info
  return (
    <div className={`alert alert--${type}`} role="status">
      <Icon size={17} aria-hidden="true" />
      <span className="alert__text">{message}</span>
      {onClose && (
        <button type="button" className="alert__close" onClick={onClose} aria-label="Dismiss message">
          ×
        </button>
      )}
    </div>
  )
}

export function InputField({ label, error, id, hint, className = '', ...props }) {
  const fieldId = id || `input-${label?.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <div className="form-field">
      {label && (
        <label htmlFor={fieldId} className="form-label">
          {label}
        </label>
      )}
      <input id={fieldId} className={`form-control ${error ? 'form-control--err' : ''} ${className}`.trim()} {...props} />
      {hint && !error && <span className="form-hint">{hint}</span>}
      {error && <span className="form-error">{error}</span>}
    </div>
  )
}

export function SelectField({ label, error, id, options = [], ...props }) {
  const fieldId = id || `select-${label?.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return (
    <div className="form-field">
      {label && (
        <label htmlFor={fieldId} className="form-label">
          {label}
        </label>
      )}
      <select id={fieldId} className={`form-control ${error ? 'form-control--err' : ''}`} {...props}>
        {options.map((opt) =>
          typeof opt === 'string' ? (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ) : (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          )
        )}
      </select>
      {error && <span className="form-error">{error}</span>}
    </div>
  )
}

export function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div className="loading-box" role="status">
      <Loader2 size={26} className="spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card className="empty-state">
      {Icon && (
        <div className="icon-box">
          <Icon size={20} />
        </div>
      )}
      <h3>{title}</h3>
      <p style={{ color: 'var(--muted)', maxWidth: 420 }}>{description}</p>
      {action}
    </Card>
  )
}
