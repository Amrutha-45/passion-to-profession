import { useEffect, useState } from 'react'
import { ArrowRight, Edit3, Save } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AlertBanner, Badge, Button, Card, InputField } from '../components/UI'
import { useApp } from '../context/AppContext'
import { saveUserProfile } from '../services/dataService'
import { validateCollege, validateName, validatePhone } from '../utils/validators'

export default function ProfilePage() {
  const { user, profile, latestPassion, passionHistory, refreshStudentData } = useApp()
  const navigate = useNavigate()

  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [error, setError] = useState('')

  const [fullNameInput, setFullNameInput] = useState('')
  const [phoneInput, setPhoneInput] = useState('')
  const [collegeInput, setCollegeInput] = useState('')
  const [interestsInput, setInterestsInput] = useState('')

  useEffect(() => {
    setFullNameInput(profile?.full_name || user?.name || '')
    setPhoneInput(profile?.phone || user?.phone || '')
    setCollegeInput(profile?.college_name || user?.collegeName || '')
    setInterestsInput((profile?.interests || latestPassion?.top_categories || []).join(', '))
  }, [profile, user, latestPassion])

  const handleSave = async (e) => {
    e.preventDefault()
    const nameErr = validateName(fullNameInput)
    const phoneErr = phoneInput.trim() ? validatePhone(phoneInput) : ''
    const collegeErr = collegeInput.trim() ? validateCollege(collegeInput) : ''

    if (nameErr || phoneErr || collegeErr) {
      setError(nameErr || phoneErr || collegeErr)
      return
    }

    setSaving(true)
    setError('')
    setStatusMsg('')
    try {
      const interests = interestsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)

      await saveUserProfile(user, {
        fullName: fullNameInput,
        email: profile?.email || user?.email || '',
        phone: phoneInput,
        collegeName: collegeInput,
        interests,
      })
      await refreshStudentData()
      setEditing(false)
      setStatusMsg('Profile updated and saved to Supabase.')
    } catch (err) {
      setError(err.message || 'Could not update profile.')
    } finally {
      setSaving(false)
    }
  }

  const displayName = profile?.full_name || user?.name || 'Student'
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'ST'
  const displayEmail = profile?.email || user?.email || '—'
  const displayPhone = profile?.phone || user?.phone || 'Not provided'
  const displayCollege = profile?.college_name || user?.collegeName || 'Not provided'
  const passionCategory = latestPassion?.passion_category || profile?.identified_passion || ''
  const careerInterests =
    profile?.interests?.length > 0
      ? profile.interests
      : latestPassion?.top_categories || []

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>
            My <span className="text-gradient">Profile</span>
          </h1>
          <p>Manage your student details, career interests, and saved assessment results.</p>
        </div>
        <Button variant={editing ? 'secondary' : 'primary'} onClick={() => setEditing((v) => !v)}>
          <Edit3 size={15} /> {editing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <AlertBanner type="error" message={error} onClose={() => setError('')} />
      <AlertBanner type="success" message={statusMsg} onClose={() => setStatusMsg('')} />

      {/* Clean Text-Based Profile Header */}
      <Card className="profile-header-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div className="profile-monogram" aria-hidden="true">
            {initials}
          </div>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <h2 style={{ fontSize: '1.35rem', margin: 0 }}>{displayName}</h2>
              {passionCategory ? (
                <Badge tone="gradient">{passionCategory}</Badge>
              ) : (
                <Badge tone="gray">Passion Test Pending</Badge>
              )}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px', fontSize: '0.89rem', color: 'var(--muted)' }}>
              <span><strong>Email:</strong> {displayEmail}</span>
              <span><strong>Phone:</strong> {displayPhone}</span>
              <span><strong>College:</strong> {displayCollege}</span>
            </div>
          </div>
        </div>
        <Button variant="secondary" onClick={() => navigate('/passion')}>
          {latestPassion ? 'Retake Passion Test' : 'Start Passion Test'}
        </Button>
      </Card>

      {editing ? (
        <Card style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: 14 }}>Edit Profile</h2>
          <form onSubmit={handleSave}>
            <div className="grid grid--2">
              <InputField
                label="Full Name"
                value={fullNameInput}
                onChange={(e) => setFullNameInput(e.target.value)}
                required
              />
              <InputField
                label="Email"
                value={displayEmail}
                disabled
                hint="Verified Supabase account email."
              />
              <InputField
                label="Phone Number"
                type="tel"
                placeholder="+91 9876543210"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
              />
              <InputField
                label="College Name"
                placeholder="e.g. Osmania University"
                value={collegeInput}
                onChange={(e) => setCollegeInput(e.target.value)}
              />
            </div>
            <InputField
              label="Career Interests (comma-separated)"
              placeholder="Coding & Software, Graphic & UI Design"
              value={interestsInput}
              onChange={(e) => setInterestsInput(e.target.value)}
            />
            <Button type="submit" variant="primary" loading={saving}>
              <Save size={15} /> Save Changes
            </Button>
          </form>
        </Card>
      ) : (
        <div className="grid grid--2">
          <Card>
            <h2 style={{ fontSize: '1.08rem', marginBottom: 14 }}>Student Information & Interests</h2>
            <div style={{ display: 'grid', gap: 8, marginBottom: 16, fontSize: '0.92rem' }}>
              <div><strong>Full Name:</strong> {displayName}</div>
              <div><strong>Email:</strong> {displayEmail}</div>
              <div><strong>Phone Number:</strong> {displayPhone}</div>
              <div><strong>College Name:</strong> {displayCollege}</div>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--muted)', display: 'block', marginBottom: 8 }}>
              Career Interests
            </span>
            {careerInterests.length > 0 ? (
              <div className="tag-row">
                {careerInterests.map((item) => (
                  <Badge key={item} tone="blue">
                    {item}
                  </Badge>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--muted)', margin: 0 }}>
                No career interests recorded yet. Take the Passion Test or click Edit Profile.
              </p>
            )}
          </Card>

          <Card>
            <h2 style={{ fontSize: '1.08rem', marginBottom: 14 }}>Passion Test Result</h2>
            {latestPassion ? (
              <div style={{ display: 'grid', gap: 14 }}>
                <div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--muted)', display: 'block', marginBottom: 6 }}>
                    Suitable Career Fields
                  </span>
                  <div className="tag-row">
                    {(latestPassion.suitable_careers || []).map((field) => (
                      <Badge key={field} tone="blue">
                        {field}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--muted)', display: 'block', marginBottom: 6 }}>
                    Recommended Job Roles
                  </span>
                  <div className="tag-row">
                    {(latestPassion.recommended_roles || []).map((role) => (
                      <span key={role} className="skill-tag">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
                {passionHistory.length > 1 && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--muted)', margin: 0 }}>
                    Saved assessments on file: {passionHistory.length} (latest on{' '}
                    {new Date(latestPassion.created_at).toLocaleDateString()})
                  </p>
                )}
                <div>
                  <Button variant="primary" size="sm" onClick={() => navigate('/jobs')}>
                    Explore Recommended Jobs <ArrowRight size={14} />
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
                  Complete the Passion Test to view your identified passion and recommended career roles.
                </p>
                <Button variant="primary" size="sm" onClick={() => navigate('/passion')}>
                  Start Passion Test
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
