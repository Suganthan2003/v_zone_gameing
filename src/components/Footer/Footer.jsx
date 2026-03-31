// Footer.jsx — V ZONE GAMING
// Uses NAV_LINKS from @constants (same source as Navbar)
// Place at: src/components/Footer/Footer.jsx

import { Link } from 'react-router-dom'
import { NAV_LINKS, SITE } from '@constants'
import styles from './Footer.module.css'

const CONTACT = {
  address: '2nd Floor KMP Plaza, Raju Naidu Road, Sivananda colony busstop near ananda medicals Coimbatore -12',
  email: 'hello@vzone.gg',
  phone: '6383766817',
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="2,4 12,13 22,4" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.8 19.8 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topLine} />

      <div className={styles.main}>

        {/* ── Col 1: Brand ── */}
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            
        <img className={styles.logoMark} src="logo.webp" alt="V Zone Logo" />
      
          </Link>
          <div className={styles.tagline}>Elite Gaming Arena</div>
          <p className={styles.brandDesc}>
            Where champions are forged. Premium gaming infrastructure,
            elite tournaments, and an unmatched competitive environment.
          </p>
        </div>

        {/* ── Col 2: Quick Links — pulled directly from NAV_LINKS ── */}
        <div>
          <div className={styles.colHead}>Quick Links</div>
          <nav className={styles.links}>
            {NAV_LINKS.map(({ label, href }) => (
              <Link key={href} to={href} className={styles.link}>
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Col 3: Contact ── */}
        <div>
          <div className={styles.colHead}>Contact</div>
          <div className={styles.contactList}>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}><LocationIcon /></div>
              <div className={styles.contactText}>
                <span className={styles.contactLabel}>Address</span>
                <span className={styles.contactValue} style={{ whiteSpace: 'pre-line' }}>
                  {CONTACT.address}
                </span>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}><EmailIcon /></div>
              <div className={styles.contactText}>
                <span className={styles.contactLabel}>Email</span>
                <a href={`mailto:${CONTACT.email}`} className={styles.contactLink}>
                  {CONTACT.email}
                </a>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIcon}><PhoneIcon /></div>
              <div className={styles.contactText}>
                <span className={styles.contactLabel}>Phone</span>
                <a href={`tel:${CONTACT.phone}`} className={styles.contactLink}>
                  {CONTACT.phone}
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* ── Col 4: Social ── */}
        <div>
          <div className={styles.colHead}>Follow Us</div>
          <div className={styles.socialList}>

            <a href="https://www.instagram.com/vzone_gaming_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer"
              className={`${styles.socialBtn} ${styles.instagram}`} aria-label="Instagram">
              <span className={styles.socialIcon}><InstagramIcon /></span>
              <span className={styles.socialLabel}>Instagram</span>
              <span className={styles.socialArrow}>›</span>
            </a>

            <a href={`mailto:${CONTACT.email}`}
              className={styles.socialBtn} aria-label="Email">
              <span className={styles.socialIcon}><EmailIcon /></span>
              <span className={styles.socialLabel}>Email Us</span>
              <span className={styles.socialArrow}>›</span>
            </a>

            <a href={`tel:${CONTACT.phone}`}
              className={styles.socialBtn} aria-label="Phone">
              <span className={styles.socialIcon}><PhoneIcon /></span>
              <span className={styles.socialLabel}>Call Us</span>
              <span className={styles.socialArrow}>›</span>
            </a>

          </div>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className={styles.bottom}>
        <div className={styles.copy}>
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </div>
        <div className={styles.bottomLinks}>
          <Link to="/privacy" className={styles.bottomLink}>Privacy Policy</Link>
          <Link to="/terms" className={styles.bottomLink}>Terms of Use</Link>
          <Link to="/sitemap" className={styles.bottomLink}>Sitemap</Link>
        </div>
        <div className={styles.badge}>
          <div className={styles.badgeDot} />
          Systems Online
        </div>
      </div>
    </footer>
  )
}