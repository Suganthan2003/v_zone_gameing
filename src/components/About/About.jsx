import React from 'react'
import { Link } from 'react-router-dom'
import styles from './About.module.css'

const SITE = {
  name: "BOUV ZONE"
}

const ABOUT_FEATURES = [
  "High-Performance Hardware",
  "Competitive Community",
  "Pro-Level Coaching",
  "Weekly Tournaments"
]

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.grid}>

          {/* Left — Visual Block */}
          <div className={styles.visual}>
            <div className={styles.visualInner}>
              <div className={styles.imageWrap}>
                <img
                  src="h1.webp"
                  alt="BOUV ZONE Interior"
                  className={styles.visualImage}
                />
              </div>

              {/* Four Corners */}
              <div className={styles.cornerTL} />
              <div className={styles.cornerTR} />
              <div className={styles.cornerBL} />
              <div className={styles.cornerBR} />
            </div>
          </div>

          {/* Right — Text */}
          <div className={styles.text}>
            <div className={styles.eyebrow}>
              <span className={styles.slash}>/ /</span>
              <span className={styles.eyebrowLabel}>About us</span>
            </div>

            <h2 className={styles.heading}>
              WHERE{' '}
              <span className={styles.headingAccent}>CHAMPIONS</span>
              {' '}ARE<br />FORGED
            </h2>

            <p className={styles.body}>
              {SITE.name} is not just a venue; it's a high-octane ecosystem
              designed for the next generation of gamers. We bridge the gap
              between casual play and professional esports through cutting-edge
              hardware and a community-driven atmosphere.
            </p>

            <ul className={styles.features}>
              {ABOUT_FEATURES.map((feat) => (
                <li key={feat} className={styles.feature}>
                  <span className={styles.featureDot} />
                  {feat}
                </li>
              ))}
            </ul>

            <div className={styles.btnWrapper}>
              <Link to="/about" className={styles.navButton}>
                EXPLORE MORE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}