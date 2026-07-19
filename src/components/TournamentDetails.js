import { useParams, Link } from 'react-router-dom'
import { motion } from 'motion/react'

const tournamentsData = [
  {
    id: '1',
    name: 'Summer Blitz Open',
    date: '2026-07-10',
    players: 32,
    prize: '$1,000',
    type: 'Blitz',
    rounds: 7,
    timeControl: '3+2',
    status: 'Upcoming',
    description: 'A fast-paced blitz tournament open to all skill levels. Battle through 7 rounds of intense 3-minute games with a 2-second increment.',
  },
  {
    id: '2',
    name: 'City Rapid Championship',
    date: '2026-08-02',
    players: 64,
    prize: '$2,500',
    type: 'Rapid',
    rounds: 9,
    timeControl: '15+10',
    status: 'Upcoming',
    description: 'The premier rapid chess event of the season. 64 players compete across 9 rounds for the city championship title and prize money.',
  },
  {
    id: '3',
    name: 'Online Bullet Cup',
    date: '2026-06-25',
    players: 128,
    prize: '$500',
    type: 'Bullet',
    rounds: 11,
    timeControl: '1+0',
    status: 'Live',
    description: 'Lightning-fast bullet chess at its finest. 128 players, 1 minute per game, no increment. Only the sharpest survive.',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}

function TournamentDetails() {
  const { id } = useParams()
  const tournament = tournamentsData.find(t => t.id === id)

  if (!tournament) {
    return (
      <main>
        <motion.div
          className="details-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>Tournament not found</h2>
          <p>This tournament doesn't exist.</p>
          <Link to="/" className="back-link">← Back to Home</Link>
        </motion.div>
      </main>
    )
  }

  return (
    <main>
      {/* HERO BANNER */}
      <motion.div
        className="t-detail-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="t-detail-hero-inner"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <span className={`t-status-badge ${tournament.status === 'Live' ? 'live' : 'upcoming'}`}>
              {tournament.status === 'Live' ? '🔴 LIVE' : '🟡 UPCOMING'}
            </span>
          </motion.div>

          <motion.h1 className="t-detail-title" variants={fadeUp}>
            {tournament.name}
          </motion.h1>

          <motion.p className="t-detail-desc" variants={fadeUp}>
            {tournament.description}
          </motion.p>

          <motion.div className="t-detail-cta" variants={fadeUp}>
            <Link to="/register" className="btn-primary">Register Now</Link>
            <Link to="/" className="btn-ghost">← Back to Tournaments</Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* STATS ROW */}
      <motion.div
        className="t-detail-stats"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {[
          { label: 'Prize Pool', value: tournament.prize, icon: '🏆' },
          { label: 'Players', value: tournament.players, icon: '👥' },
          { label: 'Rounds', value: tournament.rounds, icon: '🎯' },
          { label: 'Time Control', value: tournament.timeControl, icon: '⏱️' },
          { label: 'Format', value: tournament.type, icon: '♟️' },
          { label: 'Date', value: tournament.date, icon: '📅' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            className="t-detail-stat"
            variants={fadeUp}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <span className="t-detail-stat-icon">{stat.icon}</span>
            <span className="t-detail-stat-value">{stat.value}</span>
            <span className="t-detail-stat-label">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* ROUNDS TIMELINE */}
      <motion.div
        className="t-detail-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="t-detail-section-title">Tournament Rounds</h2>
        <div className="rounds-timeline">
          {Array(tournament.rounds).fill(null).map((_, i) => (
            <motion.div
              key={i}
              className={`round-item ${i < 3 ? 'completed' : i === 3 ? 'active' : 'upcoming'}`}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <div className="round-circle">{i + 1}</div>
              <div className="round-label">
                {i < 3 ? 'Done' : i === 3 ? 'Live' : 'Soon'}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* LEADERBOARD */}
      <motion.div
        className="t-detail-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="t-detail-section-title">Top Players</h2>
        <div className="leaderboard">
          {[
            { rank: 1, name: 'Magnus C.', rating: 2847, score: '3/3', country: '🇳🇴' },
            { rank: 2, name: 'Fabiano C.', rating: 2786, score: '2.5/3', country: '🇺🇸' },
            { rank: 3, name: 'Hikaru N.', rating: 2768, score: '2.5/3', country: '🇺🇸' },
            { rank: 4, name: 'Ding L.', rating: 2762, score: '2/3', country: '🇨🇳' },
            { rank: 5, name: 'Anish G.', rating: 2745, score: '2/3', country: '🇳🇱' },
          ].map((player, i) => (
            <motion.div
              key={player.rank}
              className={`leaderboard-row ${player.rank <= 3 ? 'top-three' : ''}`}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ x: 5, transition: { duration: 0.2 } }}
            >
              <span className={`rank rank-${player.rank}`}>{player.rank}</span>
              <span className="player-flag">{player.country}</span>
              <span className="player-name">{player.name}</span>
              <span className="player-rating">{player.rating}</span>
              <span className="player-score">{player.score}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </main>
  )
}

export default TournamentDetails