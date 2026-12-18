import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import OptionIllustration from '../components/OptionIllustration'
import { AlertBanner, Badge, Button, Card, ProgressBar } from '../components/UI'
import { useApp } from '../context/AppContext'
import { savePassionResult } from '../services/dataService'
import { ASSESSMENT_QUESTIONS, PASSION_CATEGORIES, computePassionResults } from '../utils/passionData'

export default function KnowPassionPage() {
  const { user, latestPassion, refreshStudentData } = useApp()
  const navigate = useNavigate()

  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [error, setError] = useState('')

  const currentQuestion = ASSESSMENT_QUESTIONS[stepIndex]
  const answeredCount = Object.keys(answers).length
  const totalQuestions = ASSESSMENT_QUESTIONS.length

  const selectOption = (optionId) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }))
  }

  const handleSubmit = async () => {
    const computed = computePassionResults(answers)
    setSaving(true)
    setError('')
    setStatusMsg('')

    try {
      await savePassionResult(user, computed, answers)
      await refreshStudentData()
      setResult(computed)
      setStatusMsg('Your passion test responses, result, and job matches have been saved.')
    } catch (err) {
      setError(`Could not save your result to Supabase: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  const restartTest = () => {
    setResult(null)
    setStepIndex(0)
    setAnswers({})
    setStatusMsg('')
    setError('')
  }

  const viewSavedResult = () => {
    if (!latestPassion) return
    const matchedCat =
      PASSION_CATEGORIES.find((c) => c.name === latestPassion.passion_category) || {
        name: latestPassion.passion_category,
        description: 'Based on your saved passion assessment.',
      }
    setResult({
      primary: matchedCat,
      suitableCareers: latestPassion.suitable_careers || [],
      recommendedJobRoles: latestPassion.recommended_roles || [],
    })
  }

  return (
    <div className="test-wrap">
      <AlertBanner type="error" message={error} onClose={() => setError('')} />
      <AlertBanner type="success" message={statusMsg} onClose={() => setStatusMsg('')} />

      {!result ? (
        <>
          {latestPassion && (
            <div className="cta-banner" style={{ padding: '14px 20px', marginBottom: 18 }}>
              <div>
                <h2 style={{ fontSize: '0.98rem', marginBottom: 2 }}>
                  Previous Result: {latestPassion.passion_category}
                </h2>
                <p style={{ fontSize: '0.84rem' }}>
                  Completed on {new Date(latestPassion.created_at).toLocaleDateString()}
                </p>
              </div>
              <Button size="sm" variant="secondary" onClick={viewSavedResult}>
                View Saved Result
              </Button>
            </div>
          )}

          <Card style={{ padding: 28 }}>
            <div className="row-between" style={{ marginBottom: 10 }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--purple)' }}>
                Question {stepIndex + 1} of {totalQuestions}
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                {answeredCount} of {totalQuestions} completed
              </span>
            </div>

            <ProgressBar value={stepIndex + 1} max={totalQuestions} showPercent={false} />

            <h1 style={{ fontSize: '1.45rem', marginTop: 22, marginBottom: 4 }}>
              {currentQuestion.question}
            </h1>

            <div className="option-grid-2x2">
              {currentQuestion.options.map((opt) => {
                const selected = answers[currentQuestion.id] === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectOption(opt.id)}
                    aria-pressed={selected}
                    className={`option-card ${selected ? 'option-card--selected' : ''}`}
                  >
                    <OptionIllustration imageSrc={opt.imageSrc} alt={opt.label} />
                    <div className="option-card__footer">
                      <span className="option-card__label">{opt.label}</span>
                      {selected && <Check size={17} color="#7C3AED" strokeWidth={2.5} />}
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="row-between" style={{ paddingTop: 8, borderTop: '1px solid var(--border)' }}>
              <Button
                variant="secondary"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              >
                <ArrowLeft size={15} /> Previous
              </Button>

              {stepIndex < totalQuestions - 1 ? (
                <Button
                  variant="primary"
                  disabled={!answers[currentQuestion.id]}
                  onClick={() => setStepIndex((i) => Math.min(totalQuestions - 1, i + 1))}
                >
                  Next <ArrowRight size={15} />
                </Button>
              ) : (
                <Button
                  variant="primary"
                  disabled={answeredCount < totalQuestions}
                  loading={saving}
                  onClick={handleSubmit}
                >
                  Submit Assessment
                </Button>
              )}
            </div>
          </Card>
        </>
      ) : (
        <div style={{ display: 'grid', gap: 18 }}>
          <Card
            style={{
              padding: 30,
              background: 'linear-gradient(135deg, #ffffff 0%, #f0eafe 75%, #e0e7ff 100%)',
              borderColor: '#ddd6fe',
            }}
          >
            <Badge tone="gradient">Your Passion</Badge>
            <h1 style={{ fontSize: '1.9rem', marginTop: 12, marginBottom: 8 }}>
              <span className="text-gradient">{result.primary.name}</span>
            </h1>
            <p style={{ color: 'var(--text)', margin: 0, fontSize: '1rem' }}>
              {result.primary.description}
            </p>
          </Card>

          <div className="grid grid--2">
            <Card>
              <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Suitable Career Fields</h2>
              <div className="tag-row">
                {result.suitableCareers.map((field) => (
                  <Badge key={field} tone="blue">
                    {field}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card>
              <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Recommended Job Opportunities</h2>
              <div className="tag-row">
                {result.recommendedJobRoles.map((role) => (
                  <span key={role} className="skill-tag">
                    {role}
                  </span>
                ))}
              </div>
            </Card>
          </div>

          <div className="row-actions">
            <Button variant="primary" size="lg" onClick={() => navigate('/jobs')}>
              Explore Jobs <ArrowRight size={16} />
            </Button>
            <Button variant="secondary" size="lg" onClick={restartTest}>
              Retake Test
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
