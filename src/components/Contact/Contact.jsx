'use client'
import { useState, useEffect, useRef } from 'react'
import styles from './Contact.module.css'

const REVIEWS = [
  {
    id: 1,
    name: 'APEX_REAPER',
    handle: '@apex.reaper',
    avatar: 'AR',
    avatarColor: '#ff4655',
    rating: 5,
    game: 'VALORANT',
    text: 'The setup here is absolutely insane. Mechanical keyboards, 240Hz monitors — I dropped my highest K/D ever. This place is the real deal for competitive players.',
    badge: 'VETERAN',
    badgeColor: '#ff4655',
  },
  {
    id: 2,
    name: 'VOID_WITCH',
    handle: '@void.witch',
    avatar: 'VW',
    avatarColor: '#bf5af2',
    rating: 4.5,
    game: 'ELDEN RING',
    text: "Finally a lounge that gets the RPG crowd. Comfortable seating, zero lag, and nobody disturbing your flow state. Finished the Margit fight on my first try here.",
    badge: 'ELITE',
    badgeColor: '#bf5af2',
  },
  {
    id: 3,
    name: 'NOVA_STRIKER',
    handle: '@nova.striker',
    avatar: 'NS',
    avatarColor: '#00f5ff',
    rating: 5,
    game: 'HELLDIVERS 2',
    text: 'Brought my squad for a co-op session — 4 setups side by side, all perfectly synced. The staff even helped us set up voice comms. Legendary experience.',
    badge: 'LEGEND',
    badgeColor: '#00f5ff',
  },
  {
    id: 4,
    name: 'GHOST_PROTOCOL',
    handle: '@ghost.protocol',
    avatar: 'GP',
    avatarColor: '#fcee09',
    rating: 4,
    game: 'CS2',
    text: "Best response times I've felt outside of LAN tournaments. The network here is stupid fast. My reaction time actually improved just from the hardware quality.",
    badge: 'PRO',
    badgeColor: '#fcee09',
  },
  {
    id: 5,
    name: 'CRIMSON_FLUX',
    handle: '@crimson.flux',
    avatar: 'CF',
    avatarColor: '#ff6b35',
    rating: 4.5,
    game: 'GOD OF WAR',
    text: "Playing Ragnarök on a massive display with proper surround sound is something else entirely. The atmosphere here made every cutscene feel cinematic.",
    badge: 'ELITE',
    badgeColor: '#ff6b35',
  },
  {
    id: 6,
    name: 'ZERO_KELVIN',
    handle: '@zero.kelvin',
    avatar: 'ZK',
    avatarColor: '#5aae45',
    rating: 3.5,
    game: 'MINECRAFT',
    text: 'Good setup overall. The Minecraft server they run is actually well-maintained with custom mods. Would love slightly longer session slots but still worth every penny.',
    badge: 'MEMBER',
    badgeColor: '#5aae45',
  },
  {
    id: 7,
    name: 'STELLAR_ACE',
    handle: '@stellar.ace',
    avatar: 'SA',
    avatarColor: '#ff00aa',
    rating: 5,
    game: 'STELLAR BLADE',
    text: "The PS5 stations are elite — DualSense haptics actually work perfectly here. Stellar Blade felt completely different from my home setup. Truly immersive.",
    badge: 'LEGEND',
    badgeColor: '#ff00aa',
  },
  {
    id: 8,
    name: 'IRON_VERSE',
    handle: '@iron.verse',
    avatar: 'IV',
    avatarColor: '#c89b3c',
    rating: 4,
    game: "BALDUR'S GATE 3",
    text: 'Spent 6 hours in a single session without even noticing. The ergonomic chairs and dim, focused lighting made it perfect for deep RPG immersion. Coming back weekly.',
    badge: 'PRO',
    badgeColor: '#c89b3c',
  },
]

function StarRating({ rating }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    const fill = Math.min(1, Math.max(0, rating - (i - 1)))
    stars.push(
      <span key={i} className={styles.star} style={{ '--fill': fill }}>
        ★
      </span>
    )
  }
  return <div className={styles.stars}>{stars}</div>
}

export default function Contact() {
  const [active, setActive] = useState(0)
  const [prev, setPrev] = useState(null)
  const [direction, setDirection] = useState('next')
  const timerRef = useRef(null)

  const goTo = (idx, dir = 'next') => {
    setDirection(dir)
    setPrev(active)
    setActive(idx)
  }

  const advance = () => {
    goTo((active + 1) % REVIEWS.length, 'next')
  }

  useEffect(() => {
    timerRef.current = setInterval(advance, 5000)
    return () => clearInterval(timerRef.current)
  }, [active])

  const handleDotClick = (idx) => {
    clearInterval(timerRef.current)
    goTo(idx, idx > active ? 'next' : 'prev')
  }

  const review = REVIEWS[active]

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">

        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2 className={styles.heading}>
              PLAYER <span className={styles.headingAccent}>INTEL</span>
            </h2>
            <p className={styles.subheading}>VERIFIED OPERATOR REVIEWS</p>
          </div>
          <div className={styles.headerMeta}>
            <span className={styles.totalRating}>4.7</span>
            <div>
              <StarRating rating={4.7} />
              <p className={styles.totalCount}>FROM {REVIEWS.length} OPERATIVES</p>
            </div>
          </div>
        </div>

        {/* Card Stage */}
        <div className={styles.stage}>

          {/* Ambient glow behind card */}
          <div
            className={styles.stageGlow}
            style={{ '--glow-color': review.avatarColor }}
          />

          {/* The Card */}
          <div
            key={active}
            className={`${styles.card} ${styles[`enter_${direction}`]}`}
            style={{ '--accent': review.avatarColor }}
          >
            {/* Corner brackets */}
            <div className={styles.cornerTL} />
            <div className={styles.cornerBR} />

            {/* Scanlines */}
            <div className={styles.scanlines} />

            {/* Top section */}
            <div className={styles.cardTop}>
              <div className={styles.avatar} style={{ '--avatar-color': review.avatarColor }}>
                <span className={styles.avatarText}>{review.avatar}</span>
                <div className={styles.avatarRing} />
              </div>
              <div className={styles.identity}>
                <div className={styles.name}>{review.name}</div>
                <div className={styles.handle}>{review.handle}</div>
                <span
                  className={styles.badge}
                  style={{ '--badge-color': review.badgeColor }}
                >
                  {review.badge}
                </span>
              </div>
              <div className={styles.idNum}>#{String(review.id).padStart(3, '0')}</div>
            </div>

            {/* Divider */}
            <div className={styles.divider}>
              <div className={styles.dividerLine} />
              <span className={styles.dividerGame}>{review.game}</span>
              <div className={styles.dividerLine} />
            </div>

            {/* Stars */}
            <div className={styles.ratingRow}>
              <StarRating rating={review.rating} />
              <span className={styles.ratingValue}>{review.rating} / 5</span>
            </div>

            {/* Review text */}
            <p className={styles.reviewText}>"{review.text}"</p>

            {/* Progress bar */}
            <div className={styles.progressBar}>
              <div className={styles.progressFill} key={active} />
            </div>
          </div>

          {/* Nav dots */}
          <div className={styles.dots}>
            {REVIEWS.map((r, i) => (
              <button
                key={r.id}
                className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                onClick={() => handleDotClick(i)}
                style={{ '--dot-color': r.avatarColor }}
                aria-label={`Review by ${r.name}`}
              />
            ))}
          </div>

          {/* Prev / Next arrows */}
          <button
            className={`${styles.arrow} ${styles.arrowLeft}`}
            onClick={() => handleDotClick((active - 1 + REVIEWS.length) % REVIEWS.length)}
            aria-label="Previous"
          >‹</button>
          <button
            className={`${styles.arrow} ${styles.arrowRight}`}
            onClick={() => handleDotClick((active + 1) % REVIEWS.length)}
            aria-label="Next"
          >›</button>

        </div>
      </div>
    </section>
  )
}