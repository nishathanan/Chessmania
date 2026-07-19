import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main>
        <div className="details-container">
          <h2>Access Granted</h2>
          <p>Welcome back, {formData.email}</p>
          <Link to="/" className="back-link">Go to Dashboard</Link>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="details-container">
        <h2>Player Login</h2>

        {error && <p className="error-msg">{error}</p>}

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
          />
        </div>

        <button onClick={handleSubmit}>Login</button>

        <p className="form-footer">
          Don't have an account? <Link to="/register" className="form-link">Register here</Link>
        </p>
      </div>
    </main>
  )
}

export default Login