import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { useState, useEffect } from 'react'
import { getTournaments } from '../api'

function Tournaments() {
  const [filter, setFilter] = useState('all')
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getTournaments()
      .then(data => {
        setTournaments(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const filtered = filter === 'all'
    ? tournaments
    : tournaments.filter(t => t.status === filter)

  return (
    <div className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '8px' }}>
          ↑ Compete at every level
        </p>
        <h1 className="section-title">Tournaments</h1>
        <div className="divider"></div>
        <p className="section-sub">Browse and register for upcoming chess tournaments.</p>
      </motion.div>

      {/* FILTERS */}
      <motion.div
        style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {['all', 'live', 'open', 'upcoming'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All Events' : f === 'live' ? '🔴 Live' : f === 'open' ? 'Open' : 'Upcoming'}
          </button>
        ))}
      </motion.div>

      {/* LOADING */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace' }}>
          Loading tournaments...
        </div>
      )}

      {/* ERROR */}
      {error && (
        <div style={{ textAlign: 'center', padding: '60px', color: 'var(--lose)' }}>
          Failed to load tournaments: {error}
        </div>
      )}

      {/* TOURNAMENT GRID */}
      {!loading && !error && (
        <div className="tournament-grid">
          {filtered.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontFamily: 'JetBrains Mono, monospace', fontSize: '13px' }}>
              No tournaments found.
            </div>
          ) : (
            filtered.map((t, i) => (
              <motion.div
                key={t._id || t.id}
                className="t-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <span className={`t-badge ${
                  t.status === 'live' ? 'badge-live' :
                  t.status === 'open' ? 'badge-open' : 'badge-upcoming'
                }`}>
                  {t.status === 'live' ? '● Live' : t.status === 'open' ? 'Open' : 'Upcoming'}
                </span>

                <h3>{t.name}</h3>

<div className="t-card-meta">
  <span>📅 {t.date || 'TBD'}</span>
  <span>👥 {t.players} players</span>
  <span>✅ {t.registered} registered</span>
  {t.format && <span>⏱ {t.format}</span>}
  {t.entry && <span>🎟 ₹{t.entry} entry</span>}
</div>

<div className="t-card-footer">
  <span className="prize-tag">₹{t.prize?.toLocaleString()}</span>
  <Link
    to={`/tournament/${t.id}`}
    className="btn-outline"
    style={{ padding: '6px 16px', fontSize: '12px' }}
  >
    View Details
  </Link>
</div>
              </motion.div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default Tournaments