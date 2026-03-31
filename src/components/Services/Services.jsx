import { useNavigate } from 'react-router-dom'
import { SERVICES } from '@constants'
import styles from './Services.module.css'

export default function Services() {
  const navigate = useNavigate()

  return (
    <section id="services" className={styles.services}>
      <div className="container">

        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.heading}>
            THE <span className={styles.headingAccent}>CORE</span> SERVICES
          </h2>
          <p className={styles.subheading}>ELITE HARDWARE AND IMMERSIVE EXPERIENCES</p>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              className={`${styles.card} ${styles[`card--${svc.accent}`]}`}
              onClick={() => navigate('/services')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && navigate('/services')}
              aria-label={`Go to ${svc.title} services page`}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardIcon} aria-hidden="true">{svc.icon}</span>
                <span className={styles.cardArrow} aria-hidden="true">→</span>
              </div>
              <h3 className={styles.cardTitle}>{svc.title}</h3>
              <p className={styles.cardDesc}>{svc.description}</p>

              <div className={styles.cardTags}>
                {svc.tags.map(t => (
                  <span key={t} className={styles.cardTag}>{t}</span>
                ))}
              </div>

              {svc.cta && (
                <button
                  className={styles.cardCta}
                  onClick={(e) => { e.stopPropagation(); navigate('/services') }}
                  tabIndex={-1}
                >
                  {svc.cta}
                </button>
              )}

              {/* Glow Effects */}
              {/* Center/Top-Left glow (Blue) */}
              <div className={styles.cardGlow} aria-hidden="true" />
              
              {/* Right Margin Glow (Pink) */}
              <div className={styles.cardGlowRight} aria-hidden="true" />
              
              {/* Corners */}
              {/* Top-Left Blue */}
              <div className={styles.cardCornerTL} />
              {/* Bottom-Right Pink */}
              <div className={styles.cardCornerBR} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}