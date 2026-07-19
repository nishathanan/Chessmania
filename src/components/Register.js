import { useState } from 'react'

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    tournament: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const tournaments = [
    { id: 1, name: "Summer Blitz Open" },
    { id: 2, name: "City Rapid Championship" },
    { id: 3, name: "Online Bullet Cup" },
  ]

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.tournament) {
      alert('Please fill in all fields')
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <main>
        <div className="details-container">
          <h2>Registration Complete</h2>
          <p>Welcome, {formData.name}! You have been registered for {formData.tournament}.</p>
          <p>A confirmation will be sent to {formData.email}</p>
        </div>
      </main>
    )
  }

  return (
    <main>
      <div className="details-container">
        <h2>Register for Tournament</h2>
        <div className="form-group">
          <label>Player Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>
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
          <label>Select Tournament</label>
          <select
            name="tournament"
            value={formData.tournament}
            onChange={handleChange}
          >
            <option value="">-- Choose a tournament --</option>
            {tournaments.map((t) => (
              <option key={t.id} value={t.name}>{t.name}</option>
            ))}
          </select>
        </div>
        <button onClick={handleSubmit}>Register Now</button>
      </div>
    </main>
  )
}

export default Register