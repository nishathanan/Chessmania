import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getTournament } from '../api'

function TournamentDetails() {
  const { id } = useParams()
  const [tournament, setTournament] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getTournament(id)
      .then(data => {
        setTournament(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <main>
        <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
          Loading tournament...
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main>
        <div style={{ textAlign: 'center', padding: '80px', color: 'var(--lose)' }}>
          Failed to load: {error}
        </div>
      </main>
    )
  }

  if (!tournament) {
    return null
  }

  return (
    <div>
      <div className="t-detail-hero">
        <div style={{ maxWidth: '800px' }}>
          <Link to="/tournaments" className="back-link" style={{ marginBottom: '24px', display: 'inline-flex' }}>
            Back to Tournaments
          </Link>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, marginBottom: '16px', lineHeight: 1.1 }}>
            {tournament.name}
          </h1>
          {tournament.format && (
            <p style={{ color: 'var(--silver)', fontSize: '16px', marginBottom: '32px' }}>
              {tournament.format}
            </p>
          )}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-large primary">Register Now</Link>
            <Link to="/tournaments" className="btn-large secondary">Back</Link>
          </div>
        </div>
      </div>

      <div className="t-detail-stats">
        <div className="t-detail-stat">
          <div className="t-detail-stat-icon">🏆</div>
          <div className="t-detail-stat-value">{tournament.prize ? `₹${Number(tournament.prize).toLocaleString()}` : '—'}</div>
          <div className="t-detail-stat-label">Prize Pool</div>
        </div>
        <div className="t-detail-stat">
          <div className="t-detail-stat-icon">👥</div>
          <div className="t-detail-stat-value">{tournament.players || '—'}</div>
          <div className="t-detail-stat-label">Max Players</div>
        </div>
        <div className="t-detail-stat">
          <div className="t-detail-stat-icon">✅</div>
          <div className="t-detail-stat-value">{tournament.registered || 0}</div>
          <div className="t-detail-stat-label">Registered</div>
        </div>
        <div className="t-detail-stat">
          <div className="t-detail-stat-icon">🎟</div>
          <div className="t-detail-stat-value">{tournament.entry ? `₹${tournament.entry}` : 'Free'}</div>
          <div className="t-detail-stat-label">Entry Fee</div>
        </div>
        <div className="t-detail-stat">
          <div className="t-detail-stat-icon">⏱</div>
          <div className="t-detail-stat-value">{tournament.format || '—'}</div>
          <div className="t-detail-stat-label">Format</div>
        </div>
        <div className="t-detail-stat">
          <div className="t-detail-stat-icon">📅</div>
          <div className="t-detail-stat-value">{tournament.date || '—'}</div>
          <div className="t-detail-stat-label">Date</div>
        </div>
      </div>

      <div className="t-detail-section">
        <h2 className="t-detail-section-title">About this Tournament</h2>
        <p style={{ color: 'var(--silver)', lineHeight: 1.8, fontSize: '15px' }}>
          {tournament.format && `Format: ${tournament.format}. `}
          {tournament.players && `Open to ${tournament.players} players. `}
          {tournament.entry ? `Entry fee: ₹${tournament.entry}.` : 'Free to enter.'}
          {tournament.prize && ` Prize pool: ₹${Number(tournament.prize).toLocaleString()}.`}
        </p>
      </div>

      <div style={{ background: 'rgba(201,168,76,0.04)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '40px', margin: '0 40px 60px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', marginBottom: '12px' }}>
          Ready to compete?
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          {tournament.registered} players have already registered. Don't miss out.
        </p>
        <Link to="/register" className="btn-large primary">Register Now</Link>
      </div>
    </div>
  )
}

export default TournamentDetails