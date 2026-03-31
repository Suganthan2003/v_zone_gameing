import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS, SITE } from '@constants'
import { useScrolled } from '@hooks/useScrollSpy'
import styles from './Navbar.module.css'

export default function Navbar() {
  const scrolled = useScrolled(20)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav}>

        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={() => setOpen(false)}>
          <span className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <polygon points="14,2 26,9 26,21 14,26 2,21 2,9"
                stroke="var(--color-cyan)" strokeWidth="1.5" fill="none"/>
              <polygon points="14,6 22,11 22,19 14,23 6,19 6,11"
                fill="rgba(0,245,255,0.08)"
                stroke="var(--color-cyan)" strokeWidth="0.5"/>
              <text x="14" y="17" textAnchor="middle"
                fill="var(--color-cyan)" fontSize="9"
                fontFamily="var(--font-display)" fontWeight="700">V</text>
            </svg>
          </span>
          <span className={styles.logoText}>{SITE.name}</span>
        </Link>

        {/* Desktop Nav */}
        <ul className={styles.links}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link
                to={href}
                className={`${styles.link} ${
                  location.pathname === href ? styles.active : ''
                }`}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          to="/contact"
          className={styles.cta}
          onClick={() => setOpen(false)}
        >
          <span>BOOK NOW</span>
          <span className={styles.ctaCorner} />
        </Link>

        {/* Mobile Toggle */}
        <button
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${open ? styles.mobileOpen : ''}`}>
        {NAV_LINKS.map(({ label, href }) => (
          <Link
            key={href}
            to={href}
            className={styles.mobileLink}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}

        <Link
          to="/contact"
          className={styles.mobileCta}
          onClick={() => setOpen(false)}
        >
          BOOK NOW
        </Link>
      </div>
    </header>
  )
}