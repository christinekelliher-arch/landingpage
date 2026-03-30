import { useState } from 'react'

function Registration() {
  const [form, setForm] = useState({ name: '', email: '', company: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required.'
    if (!form.email.trim()) {
      errs.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!form.company.trim()) errs.company = 'Company is required.'
    return errs
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: undefined })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  return (
    <section id="registration">
      <div className="container">
        <h2 className="section-title">Secure Your <span>Spot</span></h2>
        <p className="section-subtitle">Registration is free. Limited seats available.</p>
        <div className="registration-wrapper">
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✅</div>
              <h3>You're registered!</h3>
              <p>Thanks, <strong>{form.name}</strong>! We've received your registration and will send a confirmation to <strong>{form.email}</strong> shortly. See you in San Francisco!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="form-error">{errors.name}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="form-error">{errors.email}</div>}
              </div>
              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Acme Corp"
                  value={form.company}
                  onChange={handleChange}
                />
                {errors.company && <div className="form-error">{errors.company}</div>}
              </div>
              <button type="submit" className="btn-submit">Register Now →</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Registration
