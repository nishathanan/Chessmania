import { motion } from 'motion/react'
import { useState } from 'react'

const standingsData = [
  {
    id: 1,
    tournament: 'World Rapid Open 2026',
    type: 'Rapid',
    status: 'live',
    round: '3/9',
    players: [
      { rank: 1, name: 'Magnus Carlsen', country: '🇳🇴', initials: 'MC', rating: 2847, score: 3, perf: 2900, results: ['w','w','w'] },
      { rank: 2, name: 'Fabiano Caruana', country: '🇺🇸', initials: 'FC', rating: 2786, score: 2.5, perf: 2820, results: ['w','d','w'] },
      { rank: 3, name: 'Hikaru Nakamura', country: '🇺🇸', initials: 'HN', rating: 2768, score: 2.5, perf: 2810, results: ['d','w','w'] },
      { rank: 4, name: 'Ding Liren', country: '🇨🇳', initials: 'DL', rating: 2762, score: 2, perf: 2780, results: ['w','w','l'] },
      { rank: 5, name: 'Anish Giri', country: '🇳🇱', initials: 'AG', rating: 2745, score: 2, perf: 2770, results: ['w','d','w'] },
      { rank: 6, name: 'Wesley So', country: '🇺🇸', initials: 'WS', rating: 2778, score: 1.5, perf: 2740, results: ['w','d','l'] },
      { rank: 7, name: 'Levon Aronian', country: '🇦🇲', initials: 'LA', rating: 2735, score: 1, perf: 2700, results: ['l','w','l'] },
      { rank: 8, name: 'Ian Nepomniachtchi', country: '🇷🇺', initials: 'IN', rating: 2758, score: 0.5, perf: 2650, results: ['d','l','l'] },
    ]
  },
  {
    id: 2,
    tournament: 'City Blitz Masters',
    type: 'Blitz',
    status: 'open',
    round: '0/11',
    players: [
      { rank: 1, name: 'Wesley So', country: '🇺🇸', initials: 'WS', rating: 2778, score: 0, perf: 0, results: [] },
      { rank: 2, name: 'Anish Giri', country: '🇳🇱', initials: 'AG', rating: 2745, score: 0, perf: 0, results: [] },
      { rank: 3, name: 'Levon Aronian', country: '🇦🇲', initials: 'LA', rating: 2735, score: 0, perf: 0, results: [] },
    ]
  }
]

function Standings() {
  const [selected, setSelected] = useState(0)
  const t = standingsData[selected]

  return (
    <div className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '8px' }}>
          ↑ Live Results
        </p>
        <h1 className="section-title">Standings</h1>
        <div className="divider"></div>
        <p className="section-sub">Live tournament standings updated after each round.</p>
      </motion.div>

      {/* TOURNAMENT SELECTOR */}
      <motion.div
        style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {standingsData.map((t, i) => (
          <button
            key={t.id}
            className={`filter-btn ${selected === i ? 'active' : ''}`}
            onClick={() => setSelected(i)}
          >
            {t.tournament}
          </button>
        ))}
      </motion.div>

      {/* TOURNAMENT INFO */}
      <motion.div
        key={selected}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '20px 24px',
          marginBottom: '24px',
          display: 'flex',
          gap: '32px',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', fontWeight: 700, color: 'var(--ivory)' }}>{t.tournament}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{t.type} · Round {t.round}</div>
        </div>
        <span className={`t-badge ${t.status === 'live' ? 'badge-live' : t.status === 'open' ? 'badge-open' : 'badge-upcoming'}`}>
          {t.status === 'live' ? '● Live' : t.status === 'open' ? 'Registration Open' : 'Upcoming'}
        </span>
      </motion.div>

      {/* STANDINGS TABLE */}
      <motion.div
        key={`table-${selected}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{ overflowX: 'auto' }}
      >
        <table className="standings-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>Rating</th>
              <th>Score</th>
              <th>Perf</th>
              <th>Results</th>
            </tr>
          </thead>
          <tbody>
            {t.players.map((p, i) => (
              <motion.tr
                key={p.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
              >
                <td className={`rank ${i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : ''}`}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${p.rank}`}
                </td>
                <td>
                  <div className="player-cell">
                    <div className="avatar">{p.initials}</div>
                    <div>
                      <div className="player-name">{p.name} {p.country}</div>
                    </div>
                  </div>
                </td>
                <td className="rating-cell">{p.rating}</td>
                <td className="score-cell">{p.score}</td>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-muted)', fontSize: '13px' }}>
                  {p.perf || '—'}
                </td>
                <td>
                  <div className="result-dots">
                    {p.results.length > 0
                      ? p.results.map((r, j) => <div key={j} className={`rd rd-${r}`} />)
                      : <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Not started</span>
                    }
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}

export default Standings