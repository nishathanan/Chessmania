import { motion } from 'motion/react'
import { useState } from 'react'

const players = [
  { id: 1, name: 'Magnus Carlsen', country: '🇳🇴', initials: 'MC', rating: 2847, title: 'GM', wins: 45, draws: 12, losses: 3, score: '6.5', trend: '+12', results: ['w','w','d','l','w'] },
  { id: 2, name: 'Fabiano Caruana', country: '🇺🇸', initials: 'FC', rating: 2786, title: 'GM', wins: 38, draws: 18, losses: 4, score: '6.0', trend: '+8', results: ['w','d','w','w','d'] },
  { id: 3, name: 'Hikaru Nakamura', country: '🇺🇸', initials: 'HN', rating: 2768, title: 'GM', wins: 35, draws: 20, losses: 5, score: '5.5', trend: '+22', results: ['d','w','l','w','w'] },
  { id: 4, name: 'Ding Liren', country: '🇨🇳', initials: 'DL', rating: 2762, title: 'GM', wins: 32, draws: 22, losses: 6, score: '5.5', trend: '+5', results: ['l','w','w','d','w'] },
  { id: 5, name: 'Anish Giri', country: '🇳🇱', initials: 'AG', rating: 2745, title: 'GM', wins: 30, draws: 25, losses: 5, score: '5.0', trend: '+18', results: ['w','w','w','d','l'] },
  { id: 6, name: 'Levon Aronian', country: '🇦🇲', initials: 'LA', rating: 2735, title: 'GM', wins: 28, draws: 22, losses: 8, score: '5.0', trend: '+3', results: ['d','d','w','w','w'] },
  { id: 7, name: 'Wesley So', country: '🇺🇸', initials: 'WS', rating: 2778, title: 'GM', wins: 33, draws: 19, losses: 6, score: '4.5', trend: '+28', results: ['w','w','d','w','l'] },
  { id: 8, name: 'Ian Nepomniachtchi', country: '🇷🇺', initials: 'IN', rating: 2758, title: 'GM', wins: 31, draws: 21, losses: 8, score: '4.0', trend: '+35', results: ['w','w','w','w','d'] },
]

function Leaderboard() {
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')

  const filtered = players.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '8px' }}>
          ↑ Global Rankings
        </p>
        <h1 className="section-title">Leaderboard</h1>
        <div className="divider"></div>
        <p className="section-sub">Top players ranked by rating, performance, and tournament results.</p>
      </motion.div>

      {/* CONTROLS */}
      <motion.div
        style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <input
          type="text"
          placeholder="Search players..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '8px 14px',
            color: 'var(--ivory)',
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            outline: 'none',
            width: '220px',
          }}
        />
        {['all', 'GM', 'IM', 'FM'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filterType === f ? 'active' : ''}`}
            onClick={() => setFilterType(f)}
          >
            {f === 'all' ? 'All Titles' : f}
          </button>
        ))}
      </motion.div>

      {/* TABLE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{ overflowX: 'auto' }}
      >
        <table className="lb-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              <th>Rating</th>
              <th>Score</th>
              <th>W/D/L</th>
              <th>Last 5</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <motion.tr
                key={p.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                whileHover={{ backgroundColor: 'rgba(201,168,76,0.03)' }}
              >
                <td className={`rank ${i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : ''}`}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                </td>
                <td>
                  <div className="player-cell">
                    <div className="avatar">{p.initials}</div>
                    <div>
                      <div className="player-name">{p.name} {p.country}</div>
                      <div className="player-title">{p.title}</div>
                    </div>
                  </div>
                </td>
                <td className="rating-cell">{p.rating}</td>
                <td className="score-cell">{p.score}</td>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                  {p.wins}/{p.draws}/{p.losses}
                </td>
                <td>
                  <div className="result-dots">
                    {p.results.map((r, j) => (
                      <div key={j} className={`rd rd-${r}`} title={r === 'w' ? 'Win' : r === 'd' ? 'Draw' : 'Loss'} />
                    ))}
                  </div>
                </td>
                <td>
                  <span className="pos-change pos-up">{p.trend}</span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}

export default Leaderboard