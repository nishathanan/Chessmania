import { motion } from 'motion/react'
import { useState } from 'react'

const players = [
  { id: 1, name: 'Magnus Carlsen', country: '🇳🇴', initials: 'MC', rating: 2847, title: 'GM', wins: 45, draws: 12, losses: 3, tournaments: 28, perf: 2890, rating_history: [2810,2820,2835,2828,2840,2847] },
  { id: 2, name: 'Fabiano Caruana', country: '🇺🇸', initials: 'FC', rating: 2786, title: 'GM', wins: 38, draws: 18, losses: 4, tournaments: 24, perf: 2820, rating_history: [2750,2760,2775,2780,2782,2786] },
  { id: 3, name: 'Hikaru Nakamura', country: '🇺🇸', initials: 'HN', rating: 2768, title: 'GM', wins: 35, draws: 20, losses: 5, tournaments: 32, perf: 2800, rating_history: [2730,2745,2755,2760,2765,2768] },
  { id: 4, name: 'Ding Liren', country: '🇨🇳', initials: 'DL', rating: 2762, title: 'GM', wins: 32, draws: 22, losses: 6, tournaments: 20, perf: 2790, rating_history: [2720,2735,2748,2755,2758,2762] },
  { id: 5, name: 'Anish Giri', country: '🇳🇱', initials: 'AG', rating: 2745, title: 'GM', wins: 30, draws: 25, losses: 5, tournaments: 26, perf: 2770, rating_history: [2710,2720,2730,2738,2741,2745] },
  { id: 6, name: 'Levon Aronian', country: '🇦🇲', initials: 'LA', rating: 2735, title: 'GM', wins: 28, draws: 22, losses: 8, tournaments: 22, perf: 2760, rating_history: [2700,2710,2720,2728,2731,2735] },
  { id: 7, name: 'Wesley So', country: '🇺🇸', initials: 'WS', rating: 2778, title: 'GM', wins: 33, draws: 19, losses: 6, tournaments: 25, perf: 2810, rating_history: [2740,2752,2760,2768,2774,2778] },
  { id: 8, name: 'Ian Nepomniachtchi', country: '🇷🇺', initials: 'IN', rating: 2758, title: 'GM', wins: 31, draws: 21, losses: 8, tournaments: 23, perf: 2785, rating_history: [2720,2730,2742,2749,2754,2758] },
]

function PlayerProfile({ player, onBack }) {
  const wr = Math.round(player.wins / (player.wins + player.draws + player.losses) * 100)

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <button className="back-link" onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '24px' }}>
        ← Back to Players
      </button>

      {/* PROFILE HEADER */}
      <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '32px', marginBottom: '20px' }}>
        <div className="profile-header" style={{ padding: 0, border: 'none' }}>
          <div className="profile-avatar">{player.initials}</div>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', fontWeight: 700 }}>{player.name} {player.country}</div>
            <div style={{ color: 'var(--gold)', fontSize: '13px', marginTop: '4px' }}>{player.title} — Grandmaster</div>
          </div>
        </div>
      </div>

      {/* STATS GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
        {[
          { label: 'Rating', value: player.rating },
          { label: 'Performance', value: player.perf },
          { label: 'Win Rate', value: `${wr}%` },
          { label: 'Tournaments', value: player.tournaments },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px', textAlign: 'center' }}
          >
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '24px', fontWeight: 600, color: 'var(--gold)' }}>{stat.value}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '6px' }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* W/D/L */}
      <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '24px', marginBottom: '20px' }}>
        <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>Performance</div>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <div style={{ flex: player.wins, background: '#2ECC71', height: '6px', borderRadius: '3px' }}></div>
          <div style={{ flex: player.draws, background: '#F39C12', height: '6px', borderRadius: '3px' }}></div>
          <div style={{ flex: player.losses, background: '#E74C3C', height: '6px', borderRadius: '3px' }}></div>
        </div>
        <div style={{ display: 'flex', gap: '24px', fontSize: '13px' }}>
          <span style={{ color: '#2ECC71' }}>● {player.wins} Wins</span>
          <span style={{ color: '#F39C12' }}>● {player.draws} Draws</span>
          <span style={{ color: '#E74C3C' }}>● {player.losses} Losses</span>
        </div>
      </div>

      {/* RECENT TOURNAMENTS */}
      <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '24px' }}>
        <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>Recent Tournaments</div>
        {[
          { name: 'World Open 2025', score: '5.5/9', pos: '2nd', type: 'Classical' },
          { name: 'City Blitz Masters', score: '8/11', pos: '1st', type: 'Blitz' },
          { name: 'National Rapid', score: '6.5/9', pos: '3rd', type: 'Rapid' },
        ].map((t, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: '13px' }}>
            <div>
              <div>{t.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{t.type}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--gold)', fontFamily: 'JetBrains Mono, monospace' }}>{t.score}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{t.pos}</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function Players() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = players.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  if (selected) {
    return (
      <div className="section">
        <PlayerProfile player={selected} onBack={() => setSelected(null)} />
      </div>
    )
  }

  return (
    <div className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '8px' }}>
          ↑ Community
        </p>
        <h1 className="section-title">Players</h1>
        <div className="divider"></div>
        <p className="section-sub">Browse player profiles, ratings, and tournament history.</p>
      </motion.div>

      {/* SEARCH */}
      <motion.div
        style={{ marginBottom: '24px' }}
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
            width: '280px',
          }}
        />
      </motion.div>

      {/* PLAYERS TABLE */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ overflowX: 'auto' }}
      >
        <table className="lb-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              <th>Rating</th>
              <th>Title</th>
              <th>Country</th>
              <th>W/D/L</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <motion.tr
                key={p.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelected(p)}
              >
                <td className={`rank ${i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : ''}`}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                </td>
                <td>
                  <div className="player-cell">
                    <div className="avatar">{p.initials}</div>
                    <div className="player-name">{p.name}</div>
                  </div>
                </td>
                <td className="rating-cell">{p.rating}</td>
                <td><span style={{ color: 'var(--gold)', fontSize: '12px' }}>{p.title}</span></td>
                <td>{p.country}</td>
                <td style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                  {p.wins}/{p.draws}/{p.losses}
                </td>
                <td>
                  <button
                    className="btn-outline"
                    style={{ padding: '4px 14px', fontSize: '12px' }}
                    onClick={e => { e.stopPropagation(); setSelected(p) }}
                  >
                    View
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}

export default Players