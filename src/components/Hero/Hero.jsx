import { useNavigate } from 'react-router-dom'
import { SITE } from '@constants'
import styles from './Hero.module.css'

export default function Hero() {
  const navigate = useNavigate()

  const handleAction = (target) => {
    // Scroll inside same page
    if (target.startsWith('#')) {
      const el = document.querySelector(target)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } 
    // Navigate to route
    else {
      navigate(target)
    }
  }

  return (
    <section id="home" className={styles.hero}>
      {/* Background */}
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glowCenter} aria-hidden="true" />
      <div className={styles.glowLeft} aria-hidden="true" />
      <div className={styles.glowRight} aria-hidden="true" />

      {/* Logo */}
      <div className={styles.logo}>
        <img className={styles.logoimg} src="logo.webp" alt="V Zone Logo" />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h1 className={styles.title}>
          <span className={styles.titleLine1}>LEVEL UP YOUR</span>
          <span className={styles.titleLine2}>
            <span className={styles.titleAccent}>GAMING</span>{' '}
            <span className={styles.titleAccent2}>EXPERIENCE</span>
          </span>
        </h1>

        <p className={styles.subtitle}>{SITE.subTagline}</p>

        <div className={styles.actions}>
          {/* ✅ Go to contact page */}
          <button
            className={styles.btnPrimary}
            onClick={() => handleAction('/contact')}
          >
            BOOK NOW
          </button>

          {/* ✅ Scroll to services */}
          <button
            className={styles.btnSecondary}
            onClick={() => handleAction('#services')}
          >
            EXPLORE SERVICES
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className={styles.scrollIndicator}>
          <span className={styles.scrollLabel}>INITIALISE SYSTEM</span>
          <div className={styles.scrollLine} />
        </div>
      </div>
    </section>
  )
}