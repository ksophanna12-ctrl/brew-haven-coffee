import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiCoffee } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

function getFriendlyError(code) {
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.'
    case 'auth/user-disabled':
      return 'This account has been disabled.'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.'
    default:
      return 'Something went wrong. Please try again.'
  }
}

function Login() {
  const { login, resetPassword } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetMessage, setResetMessage] = useState('')
  const [resetError, setResetError] = useState('')
  const [resetLoading, setResetLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    if (!validate()) return

    setLoading(true)
    try {
      await login(formData.email, formData.password)
      navigate('/')
    } catch (err) {
      setFormError(getFriendlyError(err.code))
    } finally {
      setLoading(false)
    }
  }

  const handleResetSubmit = async (e) => {
    e.preventDefault()
    setResetMessage('')
    setResetError('')

    if (!resetEmail.trim()) {
      setResetError('Please enter your email address.')
      return
    }

    setResetLoading(true)
    try {
      await resetPassword(resetEmail)
      setResetMessage('Password reset link sent. Check your inbox.')
    } catch (err) {
      setResetError(getFriendlyError(err.code))
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <FiCoffee className="auth-icon" />
          <h1>{showForgotPassword ? 'Reset Password' : 'Welcome Back'}</h1>
          <p>
            {showForgotPassword
              ? 'Enter your email to receive a password reset link.'
              : 'Log in to continue to Brew Haven Coffee.'}
          </p>
        </div>

        {!showForgotPassword ? (
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {formError && <p className="auth-error-banner">{formError}</p>}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-with-icon">
                <FiMail />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <span className="field-error">{errors.email}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <FiLock />
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="********"
                />
              </div>
              {errors.password && (
                <span className="field-error">{errors.password}</span>
              )}
            </div>

            <button
              type="button"
              className="auth-forgot-link"
              onClick={() => {
                setShowForgotPassword(true)
                setResetEmail(formData.email)
              }}
            >
              Forgot Password?
            </button>

            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <p className="auth-switch">
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleResetSubmit} noValidate>
            {resetMessage && (
              <p className="auth-success-banner">{resetMessage}</p>
            )}
            {resetError && <p className="auth-error-banner">{resetError}</p>}

            <div className="form-group">
              <label htmlFor="resetEmail">Email</label>
              <div className="input-with-icon">
                <FiMail />
                <input
                  id="resetEmail"
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary auth-submit"
              disabled={resetLoading}
            >
              {resetLoading ? 'Sending...' : 'Send Reset Link'}
            </button>

            <button
              type="button"
              className="auth-forgot-link"
              onClick={() => {
                setShowForgotPassword(false)
                setResetMessage('')
                setResetError('')
              }}
            >
              Back to Login
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Login
