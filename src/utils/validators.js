export function validateName(name) {
  const trimmed = (name || '').trim()
  if (trimmed.length < 2) return 'Please enter your full name (at least 2 characters).'
  if (trimmed.length > 80) return 'Full name must be under 80 characters.'
  return ''
}

export function validateEmail(email) {
  const trimmed = (email || '').trim()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Please enter a valid email address.'
  }
  return ''
}

export function validatePassword(password) {
  if (!password || password.length < 6) {
    return 'Password must be at least 6 characters long.'
  }
  return ''
}

export function validatePhone(phone) {
  const digits = (phone || '').replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) {
    return 'Please enter a valid phone number (10–15 digits).'
  }
  return ''
}

export function validateCollege(college) {
  const trimmed = (college || '').trim()
  if (trimmed.length < 2) return 'Please enter your college or university name.'
  if (trimmed.length > 120) return 'College name must be under 120 characters.'
  return ''
}
