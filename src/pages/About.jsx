import { useState, useEffect, useRef, useCallback } from "react";

// ─── Styles using V ZONE Global Design Tokens ───────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --color-bg:           #0a0a0a;
    --color-bg-2:         #0d0d0d;
    --color-surface:      #111111;
    --color-surface-2:    #161616;
    --color-border:       #1e1e1e;
    --color-border-glow:  #2a2a2a;
    --color-cyan:         #00f5ff;
    --color-cyan-dim:     #00c4cc;
    --color-cyan-glow:    rgba(0, 245, 255, 0.15);
    --color-pink:         #ff00aa;
    --color-pink-dim:     #cc0088;
    --color-pink-glow:    rgba(255, 0, 170, 0.15);
    --color-text-primary:   #ffffff;
    --color-text-secondary: #888888;
    --color-text-muted:     #444444;
    --font-display: 'Orbitron', monospace;
    --font-body:    'Rajdhani', sans-serif;
    --font-mono:    'Share Tech Mono', monospace;
    --space-xs:  4px;
    --space-sm:  8px;
    --space-md:  16px;
    --space-lg:  32px;
    --space-xl:  64px;
    --space-2xl: 128px;
    --max-width:  1280px;
    --nav-height: 64px;
    --transition-fast:   0.15s ease;
    --transition-normal: 0.3s ease;
    --transition-slow:   0.6s ease;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--color-bg); }
  ::-webkit-scrollbar-thumb { background: var(--color-cyan-dim); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--color-cyan); }
  ::selection { background: var(--color-cyan-glow); color: var(--color-cyan); }

  .about-page {
    background: var(--color-bg);
    color: var(--color-text-primary);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.6;
    min-height: 100vh;
    overflow-x: hidden;
    position: relative;
    -webkit-font-smoothing: antialiased;
  }

  .about-page::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
    z-index: 0;
  }

  .about-page::after {
    content: '';
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.015) 2px, rgba(0,0,0,0.015) 4px);
    pointer-events: none;
    z-index: 1;
  }

  .content-wrap { position: relative; z-index: 2; }

  .container { width: 100%; max-width: var(--max-width); margin: 0 auto; padding: 0 var(--space-lg); }
  .section     { padding: var(--space-2xl) 0; }
  .section--sm { padding: var(--space-xl) 0; }

  .text-cyan  { color: var(--color-cyan); }
  .text-pink  { color: var(--color-pink); }
  .text-muted { color: var(--color-text-secondary); }

  /* ─── SLIDER ─── */
  .vz-slider {
    position: relative;
    overflow: hidden;
    width: 100%;
    height: 100%;
    user-select: none;
    -webkit-user-select: none;
  }

  .vz-slider__slides {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .vz-slider__img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.7s ease;
    pointer-events: none;
  }
  .vz-slider__img.active { opacity: 1; }

  .vz-slider__arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 5;
    width: 36px;
    height: 36px;
    border: 1px solid rgba(0,245,255,0.4);
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(6px);
    color: var(--color-cyan);
    font-size: 18px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all var(--transition-normal);
    font-family: var(--font-mono);
    line-height: 1;
  }
  .vz-slider__arrow:hover {
    background: rgba(0,245,255,0.15);
    border-color: var(--color-cyan);
    box-shadow: 0 0 20px var(--color-cyan-glow);
  }
  .vz-slider__arrow--left  { left: 8px;  border-radius: 2px 0 0 2px; }
  .vz-slider__arrow--right { right: 8px; border-radius: 0 2px 2px 0; }

  .vz-slider__dots {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 5;
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .vz-slider__dot {
    width: 6px;
    height: 6px;
    border: none;
    background: rgba(255,255,255,0.3);
    cursor: pointer;
    transition: all var(--transition-normal);
    padding: 0;
    border-radius: 1px;
  }
  .vz-slider__dot.active {
    width: 22px;
    background: var(--color-cyan);
    box-shadow: 0 0 10px var(--color-cyan-glow);
  }

  .vz-slider__counter {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 5;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: rgba(255,255,255,0.5);
    background: rgba(0,0,0,0.5);
    backdrop-filter: blur(4px);
    padding: 3px 8px;
  }

  .vz-slider__label {
    position: absolute;
    bottom: 10px;
    left: 10px;
    z-index: 5;
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.15em;
    color: var(--color-cyan);
    background: rgba(0,0,0,0.7);
    backdrop-filter: blur(4px);
    padding: 4px 10px;
  }

  .vz-slider__progress {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background: var(--color-cyan);
    z-index: 5;
    transition: width linear;
    box-shadow: 0 0 8px var(--color-cyan-glow);
  }

  /* small slider variant */
  .vz-slider--sm .vz-slider__arrow { width: 26px; height: 26px; font-size: 13px; }
  .vz-slider--sm .vz-slider__arrow--left { left: 4px; }
  .vz-slider--sm .vz-slider__arrow--right { right: 4px; }
  .vz-slider--sm .vz-slider__dot { width: 4px; height: 4px; }
  .vz-slider--sm .vz-slider__dot.active { width: 14px; }
  .vz-slider--sm .vz-slider__counter { font-size: 8px; padding: 2px 6px; top: 6px; right: 6px; }
  .vz-slider--sm .vz-slider__dots { bottom: 6px; gap: 4px; }

  /* team avatar slider */
  .vz-slider--avatar .vz-slider__arrow { width: 24px; height: 24px; font-size: 12px; }
  .vz-slider--avatar .vz-slider__arrow--left { left: 4px; }
  .vz-slider--avatar .vz-slider__arrow--right { right: 4px; }
  .vz-slider--avatar .vz-slider__dot { width: 4px; height: 4px; border-radius: 50%; }
  .vz-slider--avatar .vz-slider__dot.active { width: 12px; border-radius: 6px; }
  .vz-slider--avatar .vz-slider__dots { bottom: 8px; gap: 3px; }
  .vz-slider--avatar .vz-slider__counter { display: none; }
  .vz-slider--avatar .vz-slider__img {
    filter: saturate(0.7) contrast(1.1);
    transition: opacity 0.7s ease, filter 0.7s ease;
  }
  .vz-slider--avatar .vz-slider__img.active { filter: saturate(0.85) contrast(1.05); }
  .vz-slider--avatar::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8));
    z-index: 3;
    pointer-events: none;
  }


  /* ─── HERO ─── */
  .hero {
    position: relative;
    min-height: 70vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--space-2xl) var(--space-md);
    overflow: hidden;
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,245,255,0.06) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 80% 80%, rgba(255,0,170,0.06) 0%, transparent 60%),
      radial-gradient(ellipse 40% 50% at 20% 50%, rgba(180,79,255,0.04) 0%, transparent 60%);
  }

  .hero-tag {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.25em;
    color: var(--color-cyan);
    border: 1px solid rgba(0,245,255,0.3);
    padding: 6px 20px;
    display: inline-block;
    margin-bottom: var(--space-lg);
    animation: fade-up 0.8s ease forwards;
  }

  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(40px, 8vw, 88px);
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -1px;
    margin-bottom: var(--space-lg);
    animation: fade-up 0.8s ease 0.2s both;
  }
  .hero-title .v    { color: var(--color-pink); text-shadow: 0 0 40px var(--color-pink); }
  .hero-title .zone { color: var(--color-cyan); text-shadow: 0 0 40px var(--color-cyan); }

  .hero-sub {
    max-width: 560px;
    margin: 0 auto var(--space-lg);
    font-family: var(--font-body);
    font-size: 17px;
    font-weight: 400;
    color: var(--color-text-secondary);
    line-height: 1.7;
    animation: fade-up 0.8s ease 0.4s both;
  }

  /* ─── MISSION ─── */
  .mission {
    padding: var(--space-2xl) var(--space-lg);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-2xl);
    align-items: center;
    max-width: var(--max-width);
    margin: 0 auto;
  }

  .mission-text .section-title { margin-bottom: var(--space-lg); }
  .mission-text .section-title span { color: var(--color-pink); }

  .mission-body {
    color: var(--color-text-secondary);
    font-family: var(--font-body);
    font-size: 16px;
    line-height: 1.8;
    margin-bottom: var(--space-md);
  }

  .mission-badges { display: flex; gap: var(--space-md); margin-top: var(--space-lg); flex-wrap: wrap; }

  .badge {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    color: var(--color-cyan);
  }
  .badge::before { content: '⚡'; font-size: 14px; }

  .mission-img-wrap {
    position: relative;
    border: 1px solid var(--color-border-glow);
    overflow: hidden;
    transition: border-color var(--transition-normal);
    aspect-ratio: 4/3;
  }
  .mission-img-wrap:hover { border-color: rgba(0,245,255,0.4); }

  .mission-img-wrap::before {
    content: '';
    position: absolute;
    top: var(--space-md);
    right: var(--space-md);
    color: #fff;
    font-family: var(--font-display);
    font-size: 12px;
    font-weight: 700;
    padding: 6px 14px;
    z-index: 10;
  }

  .corner-tl, .corner-br {
    position: absolute;
    width: 20px;
    height: 20px;
    z-index: 10;
  }
  .corner-tl { top: -1px; left: -1px; border-top: 2px solid var(--color-cyan); border-left: 2px solid var(--color-cyan); }
  .corner-br { bottom: -1px; right: -1px; border-bottom: 2px solid var(--color-cyan); border-right: 2px solid var(--color-cyan); }

  /* ─── TECH SPECS ─── */
  .tech-specs {
    padding: var(--space-2xl) var(--space-lg);
    background: var(--color-surface);
    position: relative;
    overflow: hidden;
  }
  .tech-specs::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--color-cyan), transparent);
  }

  .tech-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: var(--space-xl);
    max-width: var(--max-width);
    margin-left: auto;
    margin-right: auto;
    flex-wrap: wrap;
    gap: var(--space-md);
  }

  .tech-header .section-label { color: var(--color-text-secondary); }

  .optimized-tag {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.18em;
    color: var(--color-text-secondary);
    border: 1px solid var(--color-border);
    padding: 6px 16px;
  }

  .specs-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    max-width: var(--max-width);
    margin: 0 auto;
  }

  .spec-card {
    background: var(--color-surface-2);
    padding: var(--space-xl) 36px;
    border: 1px solid var(--color-border);
    transition: border-color var(--transition-normal), background var(--transition-normal);
    cursor: default;
  }
  .spec-card:hover {
    border-color: var(--color-border-glow);
    background: rgba(0,245,255,0.02);
  }

  .spec-icon { font-size: 24px; margin-bottom: var(--space-md); color: var(--color-cyan); }
  .spec-name {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 1px;
    margin-bottom: var(--space-sm);
    color: var(--color-text-primary);
  }
  .spec-desc {
    font-family: var(--font-body);
    font-size: 14px;
    color: var(--color-text-secondary);
    line-height: 1.7;
  }

  /* ─── PULSE ─── */
  .pulse-section {
    padding: var(--space-2xl) var(--space-lg);
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: var(--space-2xl);
    align-items: center;
    max-width: var(--max-width);
    margin: 0 auto;
  }

  .pulse-text .section-title { margin-bottom: var(--space-md); }
  .pulse-text .section-title .highlight { color: var(--color-pink); }

  .pulse-body {
    font-family: var(--font-body);
    color: var(--color-text-secondary);
    font-size: 16px;
    line-height: 1.8;
    margin-bottom: var(--space-lg);
  }

  .stat-block {
    border-left: 3px solid var(--color-pink);
    padding-left: var(--space-md);
    margin-top: var(--space-md);
  }

  .stat-num {
    font-family: var(--font-display);
    font-size: 42px;
    font-weight: 900;
    color: var(--color-text-primary);
    line-height: 1;
  }
  .stat-num span { color: var(--color-pink); }

  .stat-label {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.18em;
    color: var(--color-text-secondary);
    margin-top: var(--space-xs);
  }

  .pulse-images {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    gap: var(--space-xs);
  }

  .pulse-img-main {
    grid-column: 1;
    grid-row: 1 / 3;
    background: var(--color-surface-2);
    border: 1px solid var(--color-border-glow);
    min-height: 340px;
    position: relative;
    overflow: hidden;
    transition: border-color var(--transition-normal);
  }
  .pulse-img-main:hover { border-color: rgba(0,245,255,0.35); }

  .pulse-img-sm {
    background: var(--color-surface-2);
    border: 1px solid var(--color-border-glow);
    min-height: 140px;
    position: relative;
    overflow: hidden;
    transition: border-color var(--transition-normal);
  }
  .pulse-img-sm:hover { border-color: rgba(0,245,255,0.35); }

  .lounge-tag {
    position: absolute;
    bottom: 10px;
    left: 10px;
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.12em;
    color: #fff;
    background: #b44fff;
    padding: 3px 10px;
    z-index: 10;
  }

  /* ─── ARCHITECTS ─── */
  .architects {
    padding: var(--space-2xl) var(--space-lg);
    background: var(--color-surface);
    position: relative;
  }
  .architects::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--color-pink), transparent);
  }

  .architects-header { text-align: center; margin-bottom: var(--space-2xl); }
  .architects-header .section-title { margin-top: var(--space-sm); }

  .team-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 2px;
    max-width: var(--max-width);
    margin: 0 auto;
  }

  .team-card {
    background: var(--color-bg-2);
    border: 1px solid var(--color-border);
    overflow: hidden;
    transition: border-color var(--transition-normal), transform var(--transition-normal);
    cursor: default;
  }
  .team-card:hover { border-color: rgba(0,245,255,0.25); transform: translateY(-2px); }

  .team-avatar {
    width: 100%;
    aspect-ratio: 1;
    position: relative;
    overflow: hidden;
  }

  .team-info {
    padding: var(--space-md) var(--space-md) var(--space-lg);
    border-top: 1px solid var(--color-border);
  }

  .team-id {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.18em;
    color: var(--color-cyan);
    margin-bottom: var(--space-sm);
  }

  .team-name {
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 700;
    line-height: 1.3;
    margin-bottom: var(--space-xs);
    color: var(--color-text-primary);
  }

  .team-role {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    color: var(--color-text-secondary);
    text-transform: uppercase;
  }

  /* ─── ANIMATIONS ─── */
  @keyframes fade-up {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes glitch {
    0%, 94%, 100% { transform: translateX(0); clip-path: none; }
    95% { transform: translateX(-4px); clip-path: inset(20% 0 50% 0); }
    97% { transform: translateX(4px);  clip-path: inset(60% 0 10% 0); }
  }
  .glitch { animation: glitch 6s infinite; }

  @keyframes pulse-glow {
    0%, 100% { text-shadow: 0 0 20px var(--color-cyan); }
    50%       { text-shadow: 0 0 40px var(--color-cyan), 0 0 80px var(--color-cyan-glow); }
  }
  .pulse-text-anim { animation: pulse-glow 3s ease-in-out infinite; }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 1024px) {
    .specs-grid { grid-template-columns: 1fr 1fr; }
    .team-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 768px) {
    nav { padding: 0 var(--space-md); }
    .nav-links { display: none; }
    .mission { grid-template-columns: 1fr; padding: var(--space-xl) var(--space-md); gap: var(--space-xl); }
    .tech-specs { padding: var(--space-xl) var(--space-md); }
    .specs-grid { grid-template-columns: 1fr; }
    .spec-card { padding: var(--space-lg) var(--space-md); }
    .pulse-section { grid-template-columns: 1fr; padding: var(--space-xl) var(--space-md); gap: var(--space-xl); }
    .pulse-images { grid-template-columns: 1fr; grid-template-rows: auto auto auto; }
    .pulse-img-main { grid-column: 1; grid-row: auto; min-height: 260px; }
    .pulse-img-sm { min-height: 180px; }
    .team-grid { grid-template-columns: 1fr 1fr; gap: 8px; }
    .architects { padding: var(--space-xl) var(--space-md); }
    .stat-num { font-size: 32px; }
  }

  @media (max-width: 480px) {
    .team-grid { grid-template-columns: 1fr; max-width: 320px; }
    .mission-badges { flex-direction: column; gap: var(--space-sm); }
    .pulse-img-sm { min-height: 160px; }
  }
`;

// ─── Image Data (5+ images per section) ────────────────────────────────────

const missionImages = [
  "https://picsum.photos/seed/vz-gaming-rig-1/800/600",
  "https://picsum.photos/seed/vz-gaming-rig-2/800/600",
  "https://picsum.photos/seed/vz-gaming-rig-3/800/600",
  "https://picsum.photos/seed/vz-gaming-rig-4/800/600",
  "https://picsum.photos/seed/vz-gaming-rig-5/800/600",
  "https://picsum.photos/seed/vz-gaming-rig-6/800/600",
];

const arenaImages = [
  "https://picsum.photos/seed/vz-esports-arena-1/700/500",
  "https://picsum.photos/seed/vz-esports-arena-2/700/500",
  "https://picsum.photos/seed/vz-esports-arena-3/700/500",
  "https://picsum.photos/seed/vz-esports-arena-4/700/500",
  "https://picsum.photos/seed/vz-esports-arena-5/700/500",
  "https://picsum.photos/seed/vz-esports-arena-6/700/500",
];

const loungeImages = [
  "https://picsum.photos/seed/vz-lounge-zone-1/500/400",
  "https://picsum.photos/seed/vz-lounge-zone-2/500/400",
  "https://picsum.photos/seed/vz-lounge-zone-3/500/400",
  "https://picsum.photos/seed/vz-lounge-zone-4/500/400",
  "https://picsum.photos/seed/vz-lounge-zone-5/500/400",
];

const audioImages = [
  "https://picsum.photos/seed/vz-audio-gear-1/500/400",
  "https://picsum.photos/seed/vz-audio-gear-2/500/400",
  "https://picsum.photos/seed/vz-audio-gear-3/500/400",
  "https://picsum.photos/seed/vz-audio-gear-4/500/400",
  "https://picsum.photos/seed/vz-audio-gear-5/500/400",
];

const teamImages = {
  alex: [
    "https://picsum.photos/seed/vz-alex-chen-1/400/400",
    "https://picsum.photos/seed/vz-alex-chen-2/400/400",
    "https://picsum.photos/seed/vz-alex-chen-3/400/400",
    "https://picsum.photos/seed/vz-alex-chen-4/400/400",
    "https://picsum.photos/seed/vz-alex-chen-5/400/400",
  ],
  sarah: [
    "https://picsum.photos/seed/vz-sarah-jax-1/400/400",
    "https://picsum.photos/seed/vz-sarah-jax-2/400/400",
    "https://picsum.photos/seed/vz-sarah-jax-3/400/400",
    "https://picsum.photos/seed/vz-sarah-jax-4/400/400",
    "https://picsum.photos/seed/vz-sarah-jax-5/400/400",
  ],
  mike: [
    "https://picsum.photos/seed/vz-mike-vance-1/400/400",
    "https://picsum.photos/seed/vz-mike-vance-2/400/400",
    "https://picsum.photos/seed/vz-mike-vance-3/400/400",
    "https://picsum.photos/seed/vz-mike-vance-4/400/400",
    "https://picsum.photos/seed/vz-mike-vance-5/400/400",
  ],
  elena: [
    "https://picsum.photos/seed/vz-elena-ross-1/400/400",
    "https://picsum.photos/seed/vz-elena-ross-2/400/400",
    "https://picsum.photos/seed/vz-elena-ross-3/400/400",
    "https://picsum.photos/seed/vz-elena-ross-4/400/400",
    "https://picsum.photos/seed/vz-elena-ross-5/400/400",
  ],
};

const teamMembers = [
  { id: "MARSHAL_1",  handle: 'ALEX "REBOOT" CHEN', role: "FOUNDER & HEAD MARSHAL", images: teamImages.alex },
  { id: "SYS_ADMIN",  handle: 'SARAH "KERNEL" JAX', role: "NETWORK ARCHITECT",       images: teamImages.sarah },
  { id: "MARSHAL_4L", handle: 'MIKE "PING" VANCE',  role: "OPERATIONS LEAD",         images: teamImages.mike },
  { id: "COMMUNITY",  handle: 'ELENA "LINK" ROSS',  role: "EVENT COORDINATOR",       images: teamImages.elena },
];

const specs = [
  { icon: "⊕", name: "RTX 4090 STATIONS", desc: "Uncompromised visual fidelity with top-tier GPUs capable of 4K Ultra gaming across our entire floor." },
  { icon: "◫", name: "360Hz REFRESH",      desc: "Every millisecond counts. Tournament-grade panels ensure zero ghosting and maximum clarity in motion." },
  { icon: "◈", name: "Z-FIBER NETWORK",    desc: "Dedicated fiber lines with triple redundancy mean single-digit pings to major global server clusters." },
];

const navItems = ["HOME", "ABOUT", "EVENTS", "BOOKING", "CONTACT"];

// ─── Reusable ImageSlider Component ─────────────────────────────────────────

function ImageSlider({
  images,
  autoPlay = true,
  interval = 3500,
  showDots = true,
  showArrows = true,
  showCounter = false,
  showProgress = false,
  label = null,
  variant = "default", // "default" | "sm" | "avatar"
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const progressRef = useRef(null);
  const startTimeRef = useRef(null);

  // Auto-play with progress bar
  useEffect(() => {
    if (!autoPlay || paused) return;

    startTimeRef.current = Date.now();
    setProgress(0);

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / interval) * 100, 100);
      setProgress(pct);
    }, 30);

    const slideTimer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, interval);

    return () => {
      clearTimeout(slideTimer);
      clearInterval(progressInterval);
    };
  }, [current, autoPlay, paused, interval, images.length]);

  // Reset progress when paused
  useEffect(() => {
    if (paused) setProgress(0);
  }, [paused]);

  const goPrev = useCallback(() => {
    setCurrent((c) => (c - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setCurrent((c) => (c + 1) % images.length);
  }, [images.length]);

  // Touch handlers for swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
    setPaused(true);
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    setPaused(false);
  };

  const variantClass = variant !== "default" ? ` vz-slider--${variant}` : "";

  return (
    <div
      className={`vz-slider${variantClass}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Image slider"
    >
      <div className="vz-slider__slides">
        {images.map((src, i) => (
          <img
            key={i}
            className={`vz-slider__img${i === current ? " active" : ""}`}
            src={src}
            alt={`Slide ${i + 1}`}
            loading={i < 2 ? "eager" : "lazy"}
            draggable={false}
          />
        ))}
      </div>

      {showArrows && (
        <>
          <button
            className="vz-slider__arrow vz-slider__arrow--left"
            onClick={goPrev}
            aria-label="Previous slide"
          >
            &#8249;
          </button>
          <button
            className="vz-slider__arrow vz-slider__arrow--right"
            onClick={goNext}
            aria-label="Next slide"
          >
            &#8250;
          </button>
        </>
      )}

      {showDots && (
        <div className="vz-slider__dots">
          {images.map((_, i) => (
            <button
              key={i}
              className={`vz-slider__dot${i === current ? " active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}

      {showCounter && (
        <div className="vz-slider__counter">
          {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </div>
      )}

      {label && <div className="vz-slider__label">{label}</div>}

      {showProgress && (
        <div
          className="vz-slider__progress"
          style={{ width: `${progress}%`, opacity: paused ? 0 : 1 }}
        />
      )}
    </div>
  );
}

// ─── Main Page Component ────────────────────────────────────────────────────

export default function AboutPage() {
  const [activeNav, setActiveNav] = useState("ABOUT");

  return (
    <>
      <style>{styles}</style>
      <div className="about-page">
        <div className="content-wrap">

          

          {/* HERO */}
          <section className="hero">
            <div className="hero-bg" />
            <div>
              <div className="hero-tag">[ ACCESSING ARCHIVES ]</div>
              <h1 className="hero-title">
                THE <br />
                <span className="v">V</span>{" "}
                <span className="zone glitch">ZONE</span>
                <br />
                STORY
              </h1>
              <p className="hero-sub">
                Beyond the glass and silicon lies a digital sanctuary designed for
                those who demand peak performance. We don't just host games; we
                power legends.
              </p>
            </div>
          </section>

          {/* MISSION */}
          <section>
            <div className="mission">
              <div className="mission-text">
                <div className="section-label">// WHO WE ARE</div>
                <h2 className="section-title">
                  EMPOWERING
                  <br />
                  <span>EVERY GAMER</span>
                </h2>
                <p className="mission-body">
                  At V ZONE, we believe the digital divide shouldn't dictate your
                  skill ceiling. Our mission is to democratize high-performance
                  gaming hardware, providing a professional-grade environment for
                  the casual explorer and the aspiring pro alike.
                </p>
                <p className="mission-body">
                  We are the kinetic center where community meets technology,
                  forging the future of competitive play in a space that feels
                  like home, but performs like a supercomputer.
                </p>
                <div className="mission-badges">
                  <div className="badge">ZERO LATENCY MINDSET</div>
                  <div className="badge">COMMUNITY DRIVEN</div>
                </div>
              </div>

              {/* Mission Image Slider */}
              <div className="mission-img-wrap">
                <div className="corner-tl" />
                <div className="corner-br" />
                <ImageSlider
                  images={missionImages}
                  autoPlay={true}
                  interval={4000}
                  showDots={true}
                  showArrows={true}
                  showCounter={true}
                  showProgress={true}
                />
              </div>
            </div>
          </section>

          {/* TECH SPECS */}
          <section className="tech-specs">
            <div className="tech-header">
              <div>
                <div className="section-label">// THE COMMAND CENTER</div>
                <h2 className="section-title">TECH SPECS</h2>
              </div>
              <div className="optimized-tag">[ OPTIMIZED FOR COMPETITION ]</div>
            </div>
            <div className="specs-grid">
              {specs.map((s, i) => (
                <div className="spec-card" key={i}>
                  <div className="spec-icon">{s.icon}</div>
                  <div className="spec-name">{s.name}</div>
                  <div className="spec-desc">{s.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* PULSE */}
          <section style={{ background: "var(--color-bg)" }}>
            <div className="pulse-section">
              <div className="pulse-text">
                <div className="section-label">// COMMUNITY HUB</div>
                <h2 className="section-title">
                  THE <span className="highlight">PULSE</span> OF THE CITY
                </h2>
                <p className="pulse-body">
                  V ZONE isn't just a place to play — it's the epicenter of
                  local esports. From weekly fighter nights to major circuit
                  qualifiers, we provide the stage for greatness.
                </p>
                <div className="stat-block">
                  <div className="stat-num">
                    5000<span>+</span>
                  </div>
                  <div className="stat-label">ACTIVE MEMBERS</div>
                </div>
              </div>

              <div className="pulse-images">
                {/* Arena Main Slider */}
                <div className="pulse-img-main">
                  <ImageSlider
                    images={arenaImages}
                    autoPlay={true}
                    interval={3500}
                    showDots={true}
                    showArrows={true}
                    showCounter={true}
                    showProgress={true}
                    label="// ARENA"
                  />
                </div>

                {/* Lounge Small Slider */}
                <div className="pulse-img-sm">
                  <ImageSlider
                    images={loungeImages}
                    autoPlay={true}
                    interval={3000}
                    showDots={true}
                    showArrows={true}
                    showCounter={false}
                    showProgress={true}
                    variant="sm"
                  />
                  <div className="lounge-tag">THE LOUNGE</div>
                </div>

                {/* Audio Small Slider */}
                <div className="pulse-img-sm">
                  <ImageSlider
                    images={audioImages}
                    autoPlay={true}
                    interval={3000}
                    showDots={true}
                    showArrows={true}
                    showCounter={false}
                    showProgress={true}
                    variant="sm"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* ARCHITECTS / TEAM */}
          <section className="architects">
            <div className="architects-header">
              <div
                className="section-label"
                style={{ color: "var(--color-cyan)", textAlign: "center" }}
              >
                // THE TEAM
              </div>
              <h2 className="section-title pulse-text-anim">THE ARCHITECTS</h2>
            </div>
            <div className="team-grid">
              {teamMembers.map((m, i) => (
                <div className="team-card" key={i}>
                  <div className="team-avatar">
                    <ImageSlider
                      images={m.images}
                      autoPlay={true}
                      interval={4000}
                      showDots={true}
                      showArrows={true}
                      showCounter={false}
                      showProgress={false}
                      variant="avatar"
                    />
                  </div>
                  <div className="team-info">
                    <div className="team-id">[ {m.id} ]</div>
                    <div className="team-name">{m.handle}</div>
                    <div className="team-role">{m.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}