import { Link, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'

function Header() {
  const location = useLocation()

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Tournaments', path: '/tournaments' },
    { label: 'Standings', path: '/standings' },
    { label: 'Leaderboard', path: '/leaderboard' },
    { label: 'Players', path: '/players' },
  ]

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Link to="/" className="logo">
        ♛ ChessMaster Pro
      </Link>

      <nav>
        {navLinks.map((link, i) => (
          <motion.div
            key={link.path}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
          >
            <Link
              to={link.path}
              className={location.pathname === link.path ? 'active' : ''}
            >
              {link.label}
            </Link>
          </motion.div>
        ))}
      </nav>

      <div className="nav-right">
        <Link to="/login" className="btn-outline">Sign In</Link>
        <Link to="/register" className="btn-primary">Register</Link>
      </div>
    </motion.header>
  )
}

export default Header