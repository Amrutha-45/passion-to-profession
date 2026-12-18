import { useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { AlertBanner, Button, InputField } from '../components/UI'
import { useApp } from '../context/AppContext'
import { supabase, isSupabaseConfigured } from '../services/supabase'
import {
  validateCollege,
  validateEmail,
  validateName,
  validatePassword,
  validatePhone,
} from '../utils/validators'

function formatAuthError(err) {
  const msg = err?.message || ''
  const lower = msg.toLowerCase()
  if (lower.includes('email logins are disabled')) {
    return 'Email logins are disabled in your Supabase project. In Supabase Dashboard, go to Authentication -> Sign In / Providers -> Email and turn ON "Enable Email provider", then save and try again.'
  }
  if (lower.includes('signups not allowed') || lower.includes('email signups are disabled')) {
    return 'New user signups are disabled in your Supabase project. In Supabase Dashboard, go to Authentication -> Sign In / Providers and enable "Allow new users to sign up".'
  }
  if (lower.includes('email not confirmed')) {
    return 'Email confirmation is still enabled in Supabase. Go to Authentication -> Sign In / Providers -> Email and turn OFF "Confirm email" to allow instant sign-in.'
  }
  return msg || 'Authentication failed. Please check your details and try again.'
}

export default function LoginPage() {
  const { authError } = useApp()
  const navigate = useNavigate()

  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [collegeName, setCollegeName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const toggleMode = () => {
    setMode((prev) => (prev === 'login' ? 'signup' : 'login'))
    setError('')
    setFieldErrors({})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!isSupabaseConfigured || !supabase) {
      setError(
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file and restart the dev server.'
      )
      return
    }

    const errs = {}
    if (mode === 'signup') {
      const nameErr = validateName(fullName)
      if (nameErr) errs.fullName = nameErr
      const phoneErr = validatePhone(phone)
      if (phoneErr) errs.phone = phoneErr
      const collegeErr = validateCollege(collegeName)
      if (collegeErr) errs.collegeName = collegeErr
    }
    const emailErr = validateEmail(email)
    if (emailErr) errs.email = emailErr
    const passErr = validatePassword(password)
    if (passErr) errs.password = passErr

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      return
    }
    setFieldErrors({})

    setBusy(true)
    try {
      if (mode === 'signup') {
        const trimmedName = fullName.trim()
        const trimmedEmail = email.trim()
        const trimmedPhone = phone.trim()
        const trimmedCollege = collegeName.trim()

        const { data, error: signUpErr } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: {
              full_name: trimmedName,
              phone: trimmedPhone,
              college_name: trimmedCollege,
            },
          },
        })
        if (signUpErr) throw signUpErr

        let activeSession = data?.session
        let activeUser = data?.user

        if (!activeSession) {
          const { data: signInData, error: signInErr } = await supabase.auth.signInWithPassword({
            email: trimmedEmail,
            password,
          })
          if (signInErr) throw signInErr
          activeSession = signInData?.session
          activeUser = signInData?.user
        }

        if (activeSession && activeUser) {
          const { error: profErr } = await supabase.from('profiles').upsert({
            id: activeUser.id,
            user_id: activeUser.id,
            full_name: trimmedName,
            email: trimmedEmail,
            phone: trimmedPhone,
            college_name: trimmedCollege,
          })
          if (profErr) console.error('Profile save after signup:', profErr.message)
          navigate('/dashboard')
        }
      } else {
        const { data, error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (signInErr) throw signInErr
        if (data?.session) {
          navigate('/dashboard')
        }
      }
    } catch (err) {
      setError(formatAuthError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card" style={{ maxWidth: mode === 'signup' ? 480 : 440 }}>
        <div className="auth-header">
          <Link to="/" className="auth-header__logo">
            <Logo size="md" />
          </Link>
          <h1>
            {mode === 'signup' ? (
              <>
                Create your <span className="text-gradient">student account</span>
              </>
            ) : (
              <>
                Sign in to <span className="text-gradient">P2P</span>
              </>
            )}
          </h1>
          <p>
            {mode === 'signup'
              ? 'Register to take the passion test and discover matching jobs.'
              : 'Welcome back. Enter your email and password to continue.'}
          </p>
        </div>

        {!isSupabaseConfigured && (
          <AlertBanner
            type="error"
            message="Supabase credentials are missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env to enable authentication and database persistence."
          />
        )}
        <AlertBanner type="error" message={error || authError} onClose={() => setError('')} />

        <form onSubmit={handleSubmit} noValidate>
          {mode === 'signup' && (
            <>
              <InputField
                label="Full Name"
                placeholder="Priya Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={fieldErrors.fullName}
                required
              />
              <div className="grid grid--2" style={{ gap: 12 }}>
                <InputField
                  label="Phone Number"
                  type="tel"
                  placeholder="+91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  error={fieldErrors.phone}
                  required
                />
                <InputField
                  label="College Name"
                  placeholder="Osmania University"
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  error={fieldErrors.collegeName}
                  required
                />
              </div>
            </>
          )}

          <InputField
            label="Email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
            required
          />

          <div className="form-field">
            <label htmlFor="auth-password" className="form-label">
              Password
            </label>
            <div className="form-control-wrap">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`form-control form-control--with-toggle ${fieldErrors.password ? 'form-control--err' : ''}`}
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {fieldErrors.password && <span className="form-error">{fieldErrors.password}</span>}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={busy}
            disabled={!isSupabaseConfigured}
            style={{ width: '100%' }}
          >
            {mode === 'signup' ? 'Create Account' : 'Sign In'} <ArrowRight size={16} />
          </Button>
        </form>

        <div className="auth-footer-link">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button type="button" onClick={toggleMode}>
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button type="button" onClick={toggleMode}>
                Sign In
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
