import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --color-bg:          #0a0a0a;
    --color-bg-2:        #0d0d0d;
    --color-surface:     #111111;
    --color-surface-2:   #161616;
    --color-border:      #1e1e1e;
    --color-border-glow: #2a2a2a;
    --color-cyan:        #00f5ff;
    --color-cyan-dim:    #00c4cc;
    --color-cyan-glow:   rgba(0,245,255,0.15);
    --color-pink:        #ff00aa;
    --color-pink-dim:    #cc0088;
    --color-pink-glow:   rgba(255,0,170,0.15);
    --color-text-primary:   #ffffff;
    --color-text-secondary: #888888;
    --color-text-muted:     #444444;
    --font-display: 'Orbitron', monospace;
    --font-body:    'Rajdhani', sans-serif;
    --font-mono:    'Share Tech Mono', monospace;
    --transition-fast:   0.15s ease;
    --transition-normal: 0.3s ease;
    --transition-slow:   0.6s ease;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--color-bg); }
  ::-webkit-scrollbar-thumb { background: var(--color-cyan-dim); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--color-cyan); }
  ::selection { background: var(--color-cyan-glow); color: var(--color-cyan); }

  @keyframes fade-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
  @keyframes marquee-ltr {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes lbIn {
    from { opacity: 0; transform: scale(0.97); }
    to   { opacity: 1; transform: scale(1); }
  }

  .gallery-root {
    background: var(--color-bg);
    color: var(--color-text-primary);
    font-family: var(--font-body);
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  .gallery-root::before {
    content: '';
    position: fixed; inset: 0; z-index: 9999;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.015) 2px, rgba(0,0,0,0.015) 4px);
    pointer-events: none;
  }
  .gallery-root::after {
    content: '';
    position: fixed; inset: 0; z-index: 9998; pointer-events: none;
    opacity: 0.025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px 200px;
  }

  @media (prefers-reduced-motion: reduce) {
    .g-marquee-track { animation: none !important; }
    .g-card:hover .g-card-img { transform: none !important; }
    .g-hero-grid { transform: none !important; }
    .g-marquee-card:hover .g-marquee-card-img { transform: none !important; }
    .g-marquee-card:hover { transform: none !important; }
    .g-card:hover { transform: none !important; }
  }

  /* ═══ HERO ═══ */
  .g-hero {
    position: relative; overflow: hidden;
    height: clamp(180px, 34vw, 360px);
    border-bottom: 1px solid var(--color-border);
  }
  .g-hero-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, var(--color-bg) 0%, var(--color-bg-2) 50%, var(--color-bg) 100%);
  }
  .g-hero-grid {
    position: absolute; inset: 0; opacity: 0.12;
    background-image:
      linear-gradient(var(--color-cyan) 1px, transparent 1px),
      linear-gradient(90deg, var(--color-cyan) 1px, transparent 1px);
    background-size: 40px 40px;
    transform: perspective(600px) rotateX(25deg) translateY(-20%);
  }
  .g-hero-glow {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 30% 60%, var(--color-pink-glow) 0%, transparent 70%),
      radial-gradient(ellipse 40% 40% at 75% 30%, var(--color-cyan-glow) 0%, transparent 70%);
  }
  .g-hero-content {
    position: relative; z-index: 2;
    display: flex; flex-direction: column; justify-content: flex-end;
    height: 100%; padding: 2rem 2.5rem;
  }
  .g-hero-label {
    font-family: var(--font-mono); font-size: 0.68rem; color: var(--color-cyan);
    letter-spacing: 0.2em; margin-bottom: 0.5rem; opacity: 0.8;
    animation: fade-up 0.6s ease both;
  }
  .g-hero-title {
    font-family: var(--font-display);
    font-size: clamp(1.7rem, 5.5vw, 4rem);
    font-weight: 900; line-height: 0.9;
    text-transform: uppercase; letter-spacing: -0.02em;
    animation: fade-up 0.6s 0.1s ease both;
  }
  .g-hero-title .line1 { color: var(--color-text-primary); display: block; }
  .g-hero-title .line2 {
    color: transparent;
    -webkit-text-stroke: 1.5px var(--color-cyan);
    display: block; opacity: 0.6;
  }

  /* ═══ FILTER BAR ═══ */
  .g-filter-bar {
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 0.75rem;
    padding: 1.2rem 2rem;
    border-bottom: 1px solid var(--color-border);
    background: var(--color-bg-2);
  }
  .g-filters { display: flex; gap: 0.4rem; flex-wrap: wrap; }
  .g-filter-btn {
    font-family: var(--font-mono); font-size: 0.63rem; letter-spacing: 0.12em;
    text-transform: uppercase; padding: 0.32rem 0.8rem;
    border: 1px solid var(--color-border); background: transparent; cursor: pointer;
    color: var(--color-text-secondary); transition: all var(--transition-fast);
    clip-path: polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);
  }
  .g-filter-btn:hover { border-color: var(--color-cyan); color: var(--color-cyan); }
  .g-filter-btn.active {
    background: var(--color-cyan); color: #000; border-color: var(--color-cyan);
    box-shadow: 0 0 14px var(--color-cyan-glow);
  }
  .g-count { font-family: var(--font-mono); font-size: 0.68rem; text-align: right; }
  .g-count .label { color: var(--color-text-muted); letter-spacing: 0.1em; display: block; font-size: 0.56rem; }
  .g-count .num { color: var(--color-cyan); font-size: 1.05rem; font-weight: 700; text-shadow: 0 0 10px var(--color-cyan-glow); }

  /* ═══ MASONRY GRID ═══ */
  .g-grid-wrap { padding: 1.5rem 2rem; background: var(--color-bg); }
  .g-grid {
    display: grid; gap: 1px;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-rows: 160px;
  }
  .g-card.span-tall { grid-row: span 2; }
  .g-card.span-wide { grid-column: span 2; }

  /* ═══ MASONRY CARD ═══ */
  .g-card {
    position: relative; overflow: hidden; cursor: pointer;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    transition: transform var(--transition-normal), box-shadow var(--transition-normal), border-color var(--transition-normal);
    clip-path: polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));
  }
  .g-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 0 24px var(--color-cyan-glow), 0 0 60px rgba(0,245,255,0.05);
    border-color: var(--color-border-glow); z-index: 2;
  }
  .g-card:hover .g-card-overlay { opacity: 1; }
  .g-card:hover .g-card-img { transform: scale(1.05); filter: brightness(0.55) saturate(1.3); }
  .g-card:hover .g-card-info { transform: translateY(0); opacity: 1; }
  .g-card-img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.4s, filter var(--transition-normal); display: block;
    background: var(--color-surface);
  }
  .g-card-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(180deg, transparent 20%, rgba(10,10,10,0.92) 100%);
    opacity: 0.5; transition: opacity var(--transition-normal);
  }
  .g-card-tag {
    position: absolute; top: 0.75rem; right: 0.75rem;
    font-family: var(--font-mono); font-size: 0.56rem; letter-spacing: 0.12em;
    padding: 0.18rem 0.48rem; text-transform: uppercase;
    clip-path: polygon(4px 0%,100% 0%,calc(100% - 4px) 100%,0% 100%); z-index: 1;
  }
  .tag-pink { background: var(--color-pink); color: #000; box-shadow: 0 0 10px var(--color-pink-glow); }
  .tag-cyan { background: var(--color-cyan); color: #000; box-shadow: 0 0 10px var(--color-cyan-glow); }
  .tag-purple { background: #7700cc; color: #fff; box-shadow: 0 0 10px rgba(119,0,204,0.4); }
  .g-card-label {
    position: absolute; top: 0.75rem; left: 0.75rem;
    font-family: var(--font-mono); font-size: 0.52rem; letter-spacing: 0.1em;
    color: var(--color-cyan); opacity: 0.6; text-transform: uppercase; z-index: 1;
  }
  .g-card-info {
    position: absolute; bottom: 0; left: 0; right: 0; padding: 1rem;
    transform: translateY(8px); opacity: 0; transition: all var(--transition-normal); z-index: 1;
  }
  .g-card-title {
    font-family: var(--font-display); font-size: 0.72rem;
    font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--color-text-primary); text-shadow: 0 0 8px var(--color-cyan-glow);
    margin-bottom: 0.12rem;
  }
  .g-card-sub {
    font-family: var(--font-mono); font-size: 0.56rem;
    color: var(--color-cyan); letter-spacing: 0.1em; opacity: 0.8;
  }
  .g-card::after {
    content: ''; position: absolute; top: 0; right: 0;
    border-style: solid; border-width: 0 16px 16px 0;
    border-color: transparent var(--color-border-glow) transparent transparent;
    opacity: 0.8; z-index: 1;
  }
  .g-card:hover::after { border-color: transparent var(--color-cyan) transparent transparent; opacity: 0.5; }

  /* ═══════════════════════════════════════════════════
     MARQUEE SPOTLIGHT — 350px × 250px HORIZONTAL CARDS
     ═══════════════════════════════════════════════════ */
  .g-spotlight {
    padding: 2.5rem 0 3rem;
    border-top: 1px solid var(--color-border);
    background: var(--color-bg-2);
    overflow: hidden;
  }
  .g-spotlight-header {
    padding: 0 2rem;
    margin-bottom: 1.75rem;
  }
  .g-section-label {
    font-family: var(--font-mono); font-size: 0.6rem; color: var(--color-cyan);
    letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 0.35rem;
    display: flex; align-items: center; gap: 0.5rem;
  }
  .g-section-label::before {
    content: ''; display: inline-block; width: 3px; height: 12px;
    background: var(--color-cyan); box-shadow: 0 0 8px var(--color-cyan-glow);
  }
  .g-section-title {
    font-family: var(--font-display); font-size: clamp(1.15rem, 3vw, 1.9rem);
    font-weight: 900; letter-spacing: 0.04em; text-transform: uppercase;
    color: var(--color-text-primary);
  }

  .g-marquee-outer {
    overflow: hidden;
    width: 100%;
    -webkit-mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
    mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
  }

  .g-marquee-track {
    display: flex;
    flex-direction: row;
    gap: 1rem;
    width: max-content;
    animation: marquee-ltr 55s linear infinite;
    will-change: transform;
  }
  .g-marquee-track:hover {
    animation-play-state: paused;
  }

  .g-marquee-card {
    flex: 0 0 auto;
    width: 350px;
    height: 250px;
    display: flex;
    flex-direction: row;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    overflow: hidden;
    cursor: pointer;
    position: relative;
    transition: border-color var(--transition-normal), box-shadow var(--transition-normal), transform var(--transition-normal);
    clip-path: polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));
  }
  .g-marquee-card:hover {
    border-color: var(--color-pink-dim);
    box-shadow: 0 0 32px var(--color-pink-glow), 0 10px 48px rgba(0,0,0,0.5);
    transform: translateY(-5px) scale(1.015);
  }

  .g-marquee-card-img-wrap {
    width: 170px;
    min-width: 170px;
    height: 100%;
    overflow: hidden;
    position: relative;
    background: var(--color-bg);
  }
  .g-marquee-card-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    filter: saturate(0.5) brightness(0.8);
    transition: filter 0.4s ease, transform 0.4s ease;
  }
  .g-marquee-card:hover .g-marquee-card-img {
    filter: saturate(1.2) brightness(0.7);
    transform: scale(1.08);
  }
  .g-marquee-card-img-wrap::after {
    content: '';
    position: absolute;
    right: 0; top: 0; bottom: 0;
    width: 30px;
    background: linear-gradient(to right, transparent, var(--color-surface));
    pointer-events: none;
    z-index: 1;
  }

  .g-marquee-card-body {
    flex: 1;
    min-width: 0;
    padding: 1.1rem 1.15rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .g-marquee-card-name {
    font-family: var(--font-display); font-size: 0.78rem;
    font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
    color: var(--color-text-primary); margin-bottom: 0.4rem;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .g-marquee-card-status {
    font-family: var(--font-mono); font-size: 0.54rem;
    letter-spacing: 0.14em; text-transform: uppercase;
    padding: 0.12rem 0.45rem; display: inline-block;
    margin-bottom: 0.5rem; width: fit-content;
    clip-path: polygon(3px 0,100% 0,calc(100% - 3px) 100%,0 100%);
  }
  .status-ready    { background: var(--color-cyan-glow); color: var(--color-cyan); border: 1px solid rgba(0,245,255,0.3); }
  .status-elite    { background: var(--color-pink-glow); color: var(--color-pink); border: 1px solid rgba(255,0,170,0.3); }
  .status-deployed { background: rgba(119,0,204,0.12); color: #aa55ff; border: 1px solid rgba(119,0,204,0.3); }

  .g-marquee-card-desc {
    font-size: 0.72rem; color: var(--color-text-secondary); line-height: 1.45;
    margin-bottom: 0.65rem;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
  }
  .g-marquee-card-link {
    display: inline-flex; align-items: center; gap: 0.3rem;
    font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--color-pink); text-decoration: none;
    transition: gap var(--transition-fast), color var(--transition-fast);
    width: fit-content;
  }
  .g-marquee-card-link:hover { gap: 0.6rem; color: var(--color-text-primary); }
  .g-marquee-card-link::after { content: '\\2192'; }

  .g-marquee-card::before {
    content: '';
    position: absolute; left: 0; top: 0; bottom: 0; width: 2px;
    background: linear-gradient(to bottom, var(--color-cyan), var(--color-pink));
    opacity: 0; transition: opacity var(--transition-normal); z-index: 2;
  }
  .g-marquee-card:hover::before { opacity: 1; }

  /* ═══ LIGHTBOX ═══ */
  .g-lightbox {
    position: fixed; inset: 0; z-index: 1000;
    background: rgba(10,10,10,0.97);
    display: flex; align-items: center; justify-content: center; padding: 1.5rem;
    animation: lbIn 0.2s ease;
  }
  .g-lightbox-inner {
    max-width: 680px; width: 100%;
    border: 1px solid var(--color-border-glow);
    box-shadow: 0 0 60px var(--color-cyan-glow);
    clip-path: polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px));
    background: var(--color-surface); overflow: hidden; position: relative;
  }
  .g-lightbox-img {
    width: 100%; height: 300px; object-fit: cover; display: block;
    background: var(--color-bg);
  }
  .g-lightbox-body { padding: 1.25rem 1.75rem; }
  .g-lightbox-title {
    font-family: var(--font-display); font-size: 1.15rem; font-weight: 900;
    text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text-primary); margin-bottom: 0.2rem;
  }
  .g-lightbox-sub { font-family: var(--font-mono); font-size: 0.65rem; color: var(--color-cyan); }
  .g-lightbox-close {
    position: absolute; top: 0.75rem; right: 0.75rem;
    background: rgba(10,10,10,0.75); border: 1px solid var(--color-pink);
    color: var(--color-pink); cursor: pointer; padding: 0.28rem 0.6rem;
    font-family: var(--font-mono); font-size: 0.68rem;
    transition: background var(--transition-fast); z-index: 2;
    backdrop-filter: blur(8px);
  }
  .g-lightbox-close:hover { background: var(--color-pink); color: #000; }

  /* ═══ FOOTER ═══ */
  .g-footer {
    display: flex; flex-wrap: wrap; gap: 1.5rem;
    align-items: flex-start; justify-content: space-between;
    padding: 1.75rem 2rem; border-top: 1px solid var(--color-border);
    background: var(--color-bg);
  }
  .g-footer-brand {
    font-family: var(--font-display); font-size: 0.7rem; font-weight: 700;
    color: var(--color-cyan); letter-spacing: 0.1em;
  }
  .g-footer-brand span { color: var(--color-pink); }
  .g-footer-copy {
    font-family: var(--font-mono); font-size: 0.56rem; color: var(--color-text-muted);
    margin-top: 0.35rem; line-height: 1.6; max-width: 240px;
  }
  .g-footer-links { display: flex; gap: 1.5rem; flex-wrap: wrap; }
  .g-footer-links a {
    font-family: var(--font-mono); font-size: 0.58rem; letter-spacing: 0.12em;
    text-transform: uppercase; color: var(--color-text-muted); text-decoration: none;
    transition: color var(--transition-fast);
  }
  .g-footer-links a:hover { color: var(--color-cyan); }
  .g-footer-status {
    display: flex; align-items: center; gap: 0.5rem;
    font-family: var(--font-mono); font-size: 0.58rem; color: var(--color-cyan); letter-spacing: 0.1em;
  }
  .g-footer-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: #00ff88; box-shadow: 0 0 8px #00ff88;
    animation: pulse 2s infinite;
  }

  /* ═══════════════════════════════════
     RESPONSIVE BREAKPOINTS
     ═══════════════════════════════════ */

  @media (max-width: 1100px) {
    .g-marquee-card { width: 310px; height: 230px; }
    .g-marquee-card-img-wrap { width: 150px; min-width: 150px; }
    .g-marquee-track { animation-duration: 50s; }
  }

  @media (max-width: 900px) {
    .g-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 150px; }
    .g-marquee-card { width: 280px; height: 210px; }
    .g-marquee-card-img-wrap { width: 135px; min-width: 135px; }
    .g-marquee-card-body { padding: 0.9rem 1rem; }
    .g-marquee-card-name { font-size: 0.72rem; }
    .g-marquee-card-desc { font-size: 0.66rem; -webkit-line-clamp: 2; }
    .g-marquee-track { animation-duration: 45s; }
  }

  @media (max-width: 768px) {
    .g-grid-wrap { padding: 1rem; }
    .g-filter-bar { padding: 1rem; }
    .g-hero-content { padding: 1.5rem; }
    .g-spotlight-header { padding: 0 1.25rem; margin-bottom: 1.25rem; }
    .g-footer { padding: 1.25rem; }
    .g-footer-links { gap: 1rem; }
    .g-marquee-card { width: 260px; height: 200px; }
    .g-marquee-card-img-wrap { width: 120px; min-width: 120px; }
    .g-marquee-card-body { padding: 0.75rem 0.85rem; }
    .g-marquee-card-name { font-size: 0.68rem; }
    .g-marquee-card-desc { font-size: 0.62rem; -webkit-line-clamp: 2; }
    .g-marquee-card-link { font-size: 0.54rem; }
    .g-marquee-card-status { font-size: 0.48rem; }
    .g-marquee-track { animation-duration: 42s; }
  }

  @media (max-width: 540px) {
    .g-grid {
      grid-template-columns: 1fr;
      grid-auto-rows: 200px; gap: 1px;
    }
    .g-card.span-wide { grid-column: span 1; }
    .g-card.span-tall { grid-row: span 1; }
    .g-grid-wrap { padding: 0.75rem; }
    .g-filter-bar { padding: 0.75rem; }
    .g-hero-content { padding: 1.25rem; }
    .g-hero-title { font-size: 1.5rem; }
    .g-filter-btn { font-size: 0.56rem; padding: 0.28rem 0.6rem; }
    .g-spotlight-header { padding: 0 1rem; margin-bottom: 1rem; }
    .g-spotlight { padding: 1.75rem 0 2rem; }

    .g-marquee-card {
      width: 220px;
      height: auto;
      flex-direction: column;
    }
    .g-marquee-card-img-wrap {
      width: 100%; min-width: unset; height: 110px;
    }
    .g-marquee-card-img-wrap::after {
      right: 0; top: auto; bottom: 0; left: 0;
      width: 100%; height: 24px;
      background: linear-gradient(to top, var(--color-surface), transparent);
    }
    .g-marquee-card-body { padding: 0.65rem 0.75rem 0.75rem; }
    .g-marquee-card-name { font-size: 0.62rem; }
    .g-marquee-card-desc { font-size: 0.58rem; -webkit-line-clamp: 2; }
    .g-marquee-card-link { font-size: 0.5rem; }
    .g-marquee-card-status { font-size: 0.44rem; }
    .g-marquee-track { gap: 0.75rem; animation-duration: 38s; }

    .g-footer { padding: 1rem; gap: 1rem; }
    .g-footer-copy { max-width: 180px; font-size: 0.52rem; }
    .g-footer-links { gap: 0.75rem; }
    .g-footer-links a { font-size: 0.52rem; }
    .g-lightbox-img { height: 200px; }
    .g-lightbox-body { padding: 1rem 1.25rem; }
    .g-lightbox-title { font-size: 0.95rem; }
    .g-lightbox-sub { font-size: 0.58rem; }
    .g-card-tag { font-size: 0.48rem; padding: 0.14rem 0.36rem; }
    .g-card-label { font-size: 0.48rem; }
    .g-card-title { font-size: 0.65rem; }
    .g-card-sub { font-size: 0.5rem; }
  }

  @media (max-width: 380px) {
    .g-marquee-card { width: 190px; }
    .g-marquee-card-img-wrap { height: 95px; }
    .g-marquee-track { gap: 0.6rem; animation-duration: 32s; }
    .g-marquee-card-body { padding: 0.5rem 0.6rem 0.6rem; }
    .g-marquee-card-name { font-size: 0.56rem; }
    .g-marquee-card-desc { font-size: 0.53rem; -webkit-line-clamp: 1; }
    .g-hero-title { font-size: 1.3rem; }
    .g-filter-btn { font-size: 0.52rem; padding: 0.24rem 0.5rem; }
  }
`;

/* ═══ MASONRY GRID DATA ═══ */
const GALLERY_ITEMS = [
  { id: 1, category: "stations", title: "VR_SYNC_STATION_04", sub: "[ NEURAL_LINK_ACTIVE ]", tag: "ACTIVE", tagStyle: "tag-cyan", label: "STATION_04", span: "span-tall", img: "https://picsum.photos/seed/vrgaming99/600/800.jpg" },
  { id: 2, category: "gear", title: "LIQUID_CORE_V2", sub: "RTX 4090 // 64GB", tag: "READY", tagStyle: "tag-cyan", label: "HARDWARE", span: "", img: "https://picsum.photos/seed/rtxgaming42/600/400.jpg" },
  { id: 3, category: "gear", title: "TACTILE_INPUT_2", sub: "MECH_SWITCH_PRO", tag: "ELITE", tagStyle: "tag-pink", label: "PERIPHERAL", span: "", img: "https://picsum.photos/seed/mechrgb77/600/400.jpg" },
  { id: 4, category: "tournaments", title: "TOURNAMENT_FLOOR_A", sub: "ARENA_MODE", tag: "LIVE", tagStyle: "tag-pink", label: "TOURNAMENT", span: "", img: "https://picsum.photos/seed/esportarena8/600/400.jpg" },
  { id: 5, category: "lounge", title: "PREMIUM_PODS", sub: "LEVEL_03 ACCESS", tag: "VIP", tagStyle: "tag-purple", label: "LOUNGE", span: "", img: "https://picsum.photos/seed/gaminglounge5/600/400.jpg" },
  { id: 6, category: "stations", title: "ZERO_LATENCY_NET", sub: "PING_01 // 2MS", tag: "01", tagStyle: "tag-cyan", label: "NETWORK", span: "", img: "https://picsum.photos/seed/serversetup33/600/400.jpg" },
  { id: 7, category: "tournaments", title: "ARENA_STAGE_B", sub: "CAPACITY // 500", tag: "OPEN", tagStyle: "tag-cyan", label: "STAGE", span: "span-wide", img: "https://picsum.photos/seed/esportstage6/1200/400.jpg" },
  { id: 8, category: "gear", title: "HOLO_DISPLAY_X1", sub: "240HZ // 1MS", tag: "NEW", tagStyle: "tag-pink", label: "DISPLAY", span: "", img: "https://picsum.photos/seed/gamingmonitor21/600/400.jpg" },
  { id: 9, category: "lounge", title: "HYDRO_BAR_ZONE", sub: "RECOVERY_MODE", tag: "OPEN", tagStyle: "tag-purple", label: "AMENITY", span: "", img: "https://picsum.photos/seed/gamerbar14/600/400.jpg" },
];

/* ═══ 8 MARQUEE CARDS — GAMING HARDWARE ═══ */
const SPOTLIGHT_ITEMS = [
  { id: 1, name: "TITAN_CORE_4090", status: "READY", statusStyle: "status-ready", desc: "Unmatched GPU power for 8K rendering and ultra-low frame latency across all competitive titles.", link: "AVAILABLE_NOW", img: "https://picsum.photos/seed/gaminggpu4090/500/350.jpg" },
  { id: 2, name: "KINETIC_STRIKE_X7", status: "ELITE", statusStyle: "status-elite", desc: "Zero-drag mechanical switches with 8000Hz polling rate. Built for FPS precision at the highest level.", link: "LMT_STOCK", img: "https://picsum.photos/seed/gamingkeyboard7/500/350.jpg" },
  { id: 3, name: "SONIC_VOID_H1", status: "DEPLOYED", statusStyle: "status-deployed", desc: "Spatial awareness audio with active noise cancellation. Pinpoint every footstep and callout.", link: "TEST_READY", img: "https://picsum.photos/seed/gamingheadset3/500/350.jpg" },
  { id: 4, name: "HOLO_PANEL_X2", status: "READY", statusStyle: "status-ready", desc: "240Hz OLED panel with 0.03ms response time. True black with zero ghosting for tournament play.", link: "PRE_ORDER", img: "https://picsum.photos/seed/gamingmonitorx2/500/350.jpg" },
  { id: 5, name: "PHANTOM_CHAIR_V3", status: "ELITE", statusStyle: "status-elite", desc: "Ergonomic zero-gravity support engineered for 48-hour marathon sessions without fatigue.", link: "IN_STOCK", img: "https://picsum.photos/seed/gamingchair93/500/350.jpg" },
  { id: 6, name: "NEURAL_PAD_PRO", status: "DEPLOYED", statusStyle: "status-deployed", desc: "Haptic feedback mousepad with zone calibration and synchronized RGB matrix lighting system.", link: "TEST_READY", img: "https://picsum.photos/seed/gamingmousepad/500/350.jpg" },
  { id: 7, name: "FROST_FLOW_360", status: "READY", statusStyle: "status-ready", desc: "Liquid cooling with sub-ambient temperature control for sustained peak loads during extended sessions.", link: "AVAILABLE", img: "https://picsum.photos/seed/gamingcooler55/500/350.jpg" },
  { id: 8, name: "STRIDE_STATION_DESK", status: "ELITE", statusStyle: "status-elite", desc: "Motorized battle desk with cable management, ambient lighting, and gesture control integration.", link: "LMT_EDITION", img: "https://picsum.photos/seed/gamingdesk88/500/350.jpg" },
];

const FILTERS = ["ALL", "STATIONS", "LOUNGE", "TOURNAMENTS", "GEAR"];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [lightbox, setLightbox] = useState(null);
  const rootRef = useRef(null);

  const filtered = activeFilter === "ALL"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category.toUpperCase() === activeFilter);

  useEffect(() => {
    if (!document.getElementById("gallery-styles")) {
      const tag = document.createElement("style");
      tag.id = "gallery-styles";
      tag.textContent = styles;
      document.head.appendChild(tag);
    }
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setLightbox(null); };
    if (lightbox) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const openLightbox = (item) => setLightbox(item);
  const closeLightbox = () => setLightbox(null);

  const marqueeSet = [...SPOTLIGHT_ITEMS, ...SPOTLIGHT_ITEMS];

  return (
    <div className="gallery-root" ref={rootRef}>

      {/* HERO */}
      <section className="g-hero">
        <div className="g-hero-bg" />
        <div className="g-hero-grid" />
        <div className="g-hero-glow" />
        <div className="g-hero-content">
          <div className="g-hero-label">TERMINAL // GALLERY_ACCESS</div>
          <h1 className="g-hero-title">
            <span className="line1">VISUAL</span>
            <span className="line2">THE ARENA</span>
          </h1>
        </div>
      </section>

      {/* FILTER BAR */}
      <div className="g-filter-bar">
        <div className="g-filters">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`g-filter-btn${activeFilter === f ? " active" : ""}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="g-count">
          <span className="label">DATASET_INDEX</span>
          <span className="num">{filtered.length.toString().padStart(3, "0")}_ELEMENTS</span>
        </div>
      </div>

      {/* MASONRY GRID */}
      <div className="g-grid-wrap">
        <div className="g-grid">
          {filtered.map(item => (
            <div
              key={item.id}
              className={`g-card ${item.span || ""}`}
              onClick={() => openLightbox(item)}
            >
              <img className="g-card-img" src={item.img} alt={item.title} loading="lazy" />
              <div className="g-card-overlay" />
              <div className="g-card-label">{item.label}</div>
              <div className={`g-card-tag ${item.tagStyle}`}>{item.tag}</div>
              <div className="g-card-info">
                <div className="g-card-title">{item.title}</div>
                <div className="g-card-sub">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GEAR SPOTLIGHT MARQUEE */}
      <section className="g-spotlight">
        <div className="g-spotlight-header">
          <div className="g-section-label">HARDWARE_SPECS</div>
          <div className="g-section-title">GEAR_SPOTLIGHT</div>
        </div>
        <div className="g-marquee-outer">
          <div className="g-marquee-track">
            {marqueeSet.map((item, i) => (
              <div key={`s-${item.id}-${i}`} className="g-marquee-card">
                <div className="g-marquee-card-img-wrap">
                  <img
                    className="g-marquee-card-img"
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                  />
                </div>
                <div className="g-marquee-card-body">
                  <div className="g-marquee-card-name">{item.name}</div>
                  <span className={`g-marquee-card-status ${item.statusStyle}`}>
                    [ {item.status} ]
                  </span>
                  <div className="g-marquee-card-desc">{item.desc}</div>
                  <a href="#" className="g-marquee-card-link" onClick={e => e.preventDefault()}>
                    {item.link}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="g-footer">
        <div>
          <div className="g-footer-brand">NEON_<span>ARENA</span></div>
          <div className="g-footer-copy">
            NEON_ARENA KINETIC SYSTEMS PROVIDES HIGH-PERFORMANCE COMPUTING ENVIRONMENTS FOR THE NEXT GENERATION OF COMPETITIVE GAMING.
          </div>
        </div>
        <div className="g-footer-links">
          {["SYSTEM_STATUS", "PRIVACY_PROTOCOL", "HARDWARE_SPECS", "SUPPORT_HUB"].map(l => (
            <a key={l} href="#">{l}</a>
          ))}
        </div>
        <div className="g-footer-status">
          <span className="g-footer-dot" />
          SYSTEM_READY
        </div>
      </footer>

      {/* LIGHTBOX */}
      {lightbox && (
        <div className="g-lightbox" onClick={closeLightbox}>
          <div className="g-lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="g-lightbox-close" onClick={closeLightbox}>[ CLOSE_X ]</button>
            <img className="g-lightbox-img" src={lightbox.img} alt={lightbox.title} />
            <div className="g-lightbox-body">
              <div className="g-lightbox-title">{lightbox.title}</div>
              <div className="g-lightbox-sub">{lightbox.sub} // {lightbox.label}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}