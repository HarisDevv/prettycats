import { NavLink, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Layout.css'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/health', label: 'Health' },
  { to: '/emergency', label: 'Emergency' },
  { to: '/grooming', label: 'Grooming' },
  { to: '/kitten-guide', label: 'Day-One Kittens' },
  { to: '/boutique', label: 'Boutique' },
]

export default function Layout() {
  return (
    <div className="shell">
      <div className="paws-bg" aria-hidden="true" />
      <header className="site-header">
        <NavLink to="/" className="brand" end>
          <motion.span
            className="brand-mark"
            initial={{ scale: 0.9, rotate: -6 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          >
            🐾
          </motion.span>
          <span className="brand-text">
            Pretty <em>Cats</em>
          </span>
        </NavLink>
        <nav className="site-nav" aria-label="Main">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <motion.main
        className="site-main"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <Outlet />
      </motion.main>
      <footer className="site-footer">
        <p>
          Educational love letter to cats. Not a substitute for in-person
          veterinary diagnosis or treatment.
        </p>
        <p className="footer-note">Imagery from Unsplash · Made with React & Vite</p>
      </footer>
    </div>
  )
}
