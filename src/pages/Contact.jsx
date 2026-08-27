import { useState } from 'react'
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiUser,
  FiMessageSquare,
} from 'react-icons/fi'
import { addContactMessage } from '../firebase/firestoreService'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a message.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    if (!validate()) return

    setLoading(true)
    try {
      await addContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      })
      setFormSuccess("Message sent! We'll get back to you soon.")
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('Failed to send contact message:', err)
      setFormError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="contact-page">
      {/* ---------- Hero / Banner ---------- */}
      <section className="contact-hero">
        <div className="contact-hero-overlay" />
        <div className="contact-hero-content">
          <span className="about-breadcrumb">Home / Contact</span>
          <h1>Get In Touch</h1>
          <p>Questions, feedback, or a catering request? We'd love to hear from you.</p>
        </div>
      </section>

      {/* ---------- Contact Body ---------- */}
      <section className="contact-body">
        <div className="section-container contact-grid">
          {/* Info column */}
          <div className="contact-info">
            <h2>Visit or Reach Us</h2>
            <p className="contact-info-intro">
              Stop by for a cup, or send us a message and we'll respond as
              soon as we can.
            </p>

            <ul className="contact-info-list">
              <li>
                <FiMapPin />
                <div>
                  <span className="contact-info-label">Address</span>
                  <span>123 Coffee Lane, Phnom Penh, Cambodia</span>
                </div>
              </li>
              <li>
                <FiPhone />
                <div>
                  <span className="contact-info-label">Phone</span>
                  <span>+855 12 345 678</span>
                </div>
              </li>
              <li>
                <FiMail />
                <div>
                  <span className="contact-info-label">Email</span>
                  <span>hello@brewhavencoffee.com</span>
                </div>
              </li>
              <li>
                <FiClock />
                <div>
                  <span className="contact-info-label">Opening Hours</span>
                  <span>Mon - Fri: 7:00 AM - 9:00 PM</span>
                  <span>Sat - Sun: 8:00 AM - 10:00 PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Form column */}
          <div className="contact-form-card">
            <h2>Send a Message</h2>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {formSuccess && (
                <p className="auth-success-banner">{formSuccess}</p>
              )}
              {formError && <p className="auth-error-banner">{formError}</p>}

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <div className="input-with-icon">
                  <FiUser />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                </div>
                {errors.name && (
                  <span className="field-error">{errors.name}</span>
                )}
              </div>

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
                <label htmlFor="message">Message</label>
                <div className="input-with-icon input-with-icon-textarea">
                  <FiMessageSquare />
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help?"
                  />
                </div>
                {errors.message && (
                  <span className="field-error">{errors.message}</span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary auth-submit"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
