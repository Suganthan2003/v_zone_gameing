'use client'
import { useState } from 'react'
import styles from './Gallery.module.css'

// ── Row 1: Action / Exclusive Titles ─────────────────────────────────────────
const ACTION_GAMES = [
  {
    id: 'sm2',
    label: "SPIDER-MAN 2",
    genre: 'ACTION / EXCLUSIVE',
    viewers: '3.2M',
    tag: 'PS5 EXCLUSIVE',
    accent: '#e8001d',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co7dqa.webp',
  },
  {
    id: 'gow',
    label: 'GOD OF WAR RAGNARÖK',
    genre: 'ACTION / EXCLUSIVE',
    viewers: '2.8M',
    tag: 'TOP SELLER',
    accent: '#4a90e2',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co5vmg.webp',
  },
  {
    id: 'astro',
    label: 'ASTRO BOT',
    genre: 'PLATFORMER / EXCLUSIVE',
    viewers: '1.1M',
    tag: 'TOP 2026',
    accent: '#f9c846',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co8ub4.webp',
  },
  {
    id: 'rac',
    label: 'RATCHET & CLANK',
    genre: 'ACTION / EXCLUSIVE',
    viewers: '890K',
    tag: 'PS5 SHOWCASE',
    accent: '#ff8c00',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2tvd.webp',
  },
  {
    id: 'hd2',
    label: 'HELLDIVERS 2',
    genre: 'CO-OP SHOOTER',
    viewers: '2.1M',
    tag: 'MOST ACTIVE',
    accent: '#ffe600',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co7unk.webp',
  },
  {
    id: 'sb',
    label: 'STELLAR BLADE',
    genre: 'ACTION',
    viewers: '1.4M',
    tag: 'TRENDING',
    accent: '#bf5af2',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co7wn5.webp',
  },
  {
    id: 'sm2w',
    label: 'SPACE MARINE 2',
    genre: 'ACTION / WARHAMMER',
    viewers: '960K',
    tag: 'BREAKOUT HIT',
    accent: '#c0392b',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co7ugg.webp',
  },
]

// ── Row 2: RPG / Open-World Titles ────────────────────────────────────────────
const RPG_GAMES = [
  {
    id: 'er',
    label: 'ELDEN RING',
    genre: 'ACTION RPG',
    viewers: '4.0M',
    tag: 'LEGENDARY',
    accent: '#c89b3c',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4udx.webp',
  },
  {
    id: 'bg3',
    label: "BALDUR'S GATE 3",
    genre: 'RPG',
    viewers: '3.5M',
    tag: 'GOTY WINNER',
    accent: '#7b68ee',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co6ly7.webp',
  },
  {
    id: 'cp77',
    label: 'CYBERPUNK 2077',
    genre: 'OPEN-WORLD RPG',
    viewers: '2.6M',
    tag: 'ULTIMATE ED.',
    accent: '#fcee09',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4hk9.webp',
  },
  {
    id: 'gy',
    label: 'GHOST OF YOTEI',
    genre: 'OPEN-WORLD',
    viewers: '1.8M',
    tag: 'MAJOR HIT',
    accent: '#e0e0e0',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co8kz5.webp',
  },
  {
    id: 'kcd2',
    label: 'KINGDOM COME 2',
    genre: 'RPG',
    viewers: '1.3M',
    tag: 'EPIC SEQUEL',
    accent: '#cd853f',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co8bp6.webp',
  },
  {
    id: 'ff7r',
    label: 'FF VII REBIRTH',
    genre: 'JRPG',
    viewers: '2.0M',
    tag: 'RPG HIT',
    accent: '#00b4d8',
    img: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co7dax.webp',
  },
]

const ACTION_MARQUEE = [...ACTION_GAMES, ...ACTION_GAMES]
const RPG_MARQUEE    = [...RPG_GAMES,    ...RPG_GAMES]

function GameCard({ game, onMouseEnter, onMouseLeave }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`${styles.card} ${hovered ? styles.cardHovered : ''}`}
      onMouseEnter={() => { setHovered(true); onMouseEnter() }}
      onMouseLeave={() => { setHovered(false); onMouseLeave() }}
      style={{ '--card-accent': game.accent }}
    >
      <div className={styles.cardGlare} />

      <div className={styles.cardImgWrap}>
        <img
          src={game.img}
          alt={game.label}
          className={styles.cardImg}
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className={styles.cardImgOverlay} />
      </div>

      <div className={styles.cardScanlines} />

      <div className={styles.cardBadge}>
        <span className={styles.cardBadgeDot} />
        {game.tag}
      </div>

      <div className={styles.cardInfo}>
        <p className={styles.cardGenre}>{game.genre}</p>
        <h3 className={styles.cardTitle}>{game.label}</h3>
        <div className={styles.cardMeta}>
          <span className={styles.cardViewers}>
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <circle cx="4" cy="4" r="3" fill="var(--card-accent)" opacity="0.9"/>
            </svg>
            {game.viewers} WATCHING
          </span>
          <div className={styles.cardCornerBR} />
        </div>
      </div>

      <div className={styles.cardBorderGlow} />
    </div>
  )
}

function MarqueeRow({ items, label, rowTag, paused, onEnter, onLeave, reverse }) {
  return (
    <div className={styles.marqueeRow}>
      <div className={styles.rowLabel}>
        <span className={styles.rowLabelDot} />
        <span>{label}</span>
        <span className={styles.rowLabelTag}>{rowTag}</span>
      </div>

      <div className={styles.marqueeOuter}>
        <div className={styles.marqueeFadeLeft} />
        <div className={styles.marqueeFadeRight} />
        <div
          className={[
            styles.marqueeTrack,
            reverse  ? styles.marqueeReverse : '',
            paused   ? styles.marqueePaused  : '',
          ].filter(Boolean).join(' ')}
        >
          {items.map((game, idx) => (
            <GameCard
              key={`${game.id}-${idx}`}
              game={game}
              onMouseEnter={onEnter}
              onMouseLeave={onLeave}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [pausedRow, setPausedRow] = useState(null)

  return (
    <section id="gallery" className={styles.gallery}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h2 className={styles.heading}>
              EXPLORE<span className={styles.headingAccent}> OUR POPULAR</span> GAMES 
            </h2>
            <p className={styles.subheading}>LET'S PLAY</p>
          </div>
          <button className={styles.viewBtn}>
            <span className={styles.viewBtnDot} />
            LIVE STREAMING PORTAL
          </button>
        </div>
      </div>

      <MarqueeRow
        items={ACTION_MARQUEE}
        label="ACTION & EXCLUSIVES"
        rowTag="7 TITLES"
        paused={pausedRow === 'action'}
        onEnter={() => setPausedRow('action')}
        onLeave={() => setPausedRow(null)}
        reverse={false}
      />

      <MarqueeRow
        items={RPG_MARQUEE}
        label="RPG & OPEN WORLD"
        rowTag="6 TITLES"
        paused={pausedRow === 'rpg'}
        onEnter={() => setPausedRow('rpg')}
        onLeave={() => setPausedRow(null)}
        reverse={true}
      />
    </section>
  )
}