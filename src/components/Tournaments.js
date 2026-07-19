import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { useState } from 'react'

const tournamentsData = [
  { id: 1, name: 'World Rapid Open 2026', date: '2026-07-10', players: 128, prize: '$5,000', type: 'Rapid', status: 'live', rounds: 9, location: 'Online' },
  { id: 2, name: 'City Blitz Masters', date: '2026-08-02', players: 64, prize: '$2,500', type: 'Blitz', status: 'open', rounds: 11, location: 'New York' },
  { id: 3, name: 'National Classical Championship', date: '2026-08-20', players: 32, prize: '$10,000', type: 'Classical', status: 'upcoming', rounds: 9, location: 'Chicago' },
  { id: 4, name: 'Online Bullet Cup', date: '2026-09-01', players: 256, prize: '$1,000', type: 'Bullet', status: 'open', rounds: 13, location: 'Online' },
  { id: 5, name: 'Grand Masters Invitational', date: '2026-09-15', players: 16, prize: '$25,000', type: 'Classical', status: 'upcoming', rounds: 15, location: 'London' },
  { id: 6, name: 'Weekend Rapid Series', date: '2026-07-25', players: 64, prize: '$500', type: 'Rapid', status: 'open', rounds: 7, location: 'Online' },
]

function Tournaments() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? tournamentsData
    : tournamentsData.filter(t => t.status === filter)

  return (
    <div className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="section-sub" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '8px' }}>
          ↑ Compete at every level
        </p>
        <h1 className="section-title">Tournaments</h1>
        <div className="divider"></div>
        <p className="section-sub">Browse and register for upcoming chess tournaments across all time controls and skill levels.</p>
      </motion.div>

      {/* FILTERS */}
      <motion.div
        style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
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

      {/* TOURNAMENT GRID */}
      <div className="tournament-grid">
        {filtered.map((t, i) => (
          <motion.div
            key={t.id}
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
              <span>📅 {t.date}</span>
              <span>👥 {t.players} players</span>
              <span>🎯 {t.rounds} rounds</span>
              <span>📍 {t.location}</span>
              <span>♟ {t.type}</span>
            </div>

            <div className="t-card-footer">
              <span className="prize-tag">{t.prize}</span>
              <Link to={`/tournament/${t.id}`} className="btn-outline" style={{ padding: '6px 16px', fontSize: '12px' }}>
                View Details
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Tournaments