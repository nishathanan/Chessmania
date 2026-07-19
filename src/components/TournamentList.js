import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

function TournamentList() {
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true })

  const players = useCounter(1248, 2000, statsInView)
  const tournaments = useCounter(94, 2000, statsInView)
  const prize = useCounter(72000, 2000, statsInView)
  const countries = useCounter(38, 2000, statsInView)

  return (
    <div>
      {/* HERO */}
      <div className="hero">
        {/* Chessboard background */}
        <div className="hero-board">
          {Array(64).fill(null).map((_, i) => {
            const row = Math.floor(i / 8)
            const col = i % 8
            const isLight = (row + col) % 2 === 0
            return <div key={i} className={`board-sq ${isLight ? 'light' : 'dark'}`} />
          })}
        </div>

        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          ↑ The Competitive Chess Platform
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          Play. Compete.<br />
          <span>Conquer.</span>
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Host and manage professional chess tournaments with live standings, ELO tracking, automated pairings, and prize distribution.
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          <Link to="/register" className="btn-large primary">Register for a Tournament</Link>
          <Link to="/tournaments" className="btn-large secondary">Browse Events</Link>
        </motion.div>

        {/* STATS */}
        <motion.div
          className="stats-bar"
          ref={statsRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {[
            { num: players, label: 'Active Players' },
            { num: tournaments, label: 'Tournaments Hosted' },
            { num: `$${prize.toLocaleString()}`, label: 'Prize Pool', static: true },
            { num: countries, label: 'Countries' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="stat-num">
                {stat.label === 'Prize Pool'
                  ? `$${prize.toLocaleString()}`
                  : stat.num}
              </div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default TournamentList