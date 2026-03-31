import { useState, useEffect, useRef, useCallback } from "react";

// ─── Styles ─────────────────────────────────────────────────────────────────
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
    --color-purple:       #b44fff;
    --color-purple-glow:  rgba(180, 79, 255, 0.15);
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

  .srv-page {
    background: var(--color-bg); color: var(--color-text-primary);
    font-family: var(--font-body); font-size: 16px; line-height: 1.6;
    min-height: 100vh; overflow-x: hidden; position: relative;
    -webkit-font-smoothing: antialiased;
  }
  .srv-page::before {
    content: ''; position: fixed; inset: 0;
    background-image:
      linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px);
    background-size: 60px 60px; pointer-events: none; z-index: 0;
  }
  .srv-page::after {
    content: ''; position: fixed; inset: 0;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.015) 2px, rgba(0,0,0,0.015) 4px);
    pointer-events: none; z-index: 1;
  }
  .wrap { position: relative; z-index: 2; }

 
  /* ─── HERO ─── */
  .hero {
    position: relative; min-height: 72vh;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; padding: var(--space-2xl) var(--space-md);
    overflow: hidden; margin-top: var(--space-sm);
  }
  .hero-glow {
    position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 70% 55% at 50% 0%, rgba(0,245,255,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 80% 90%, rgba(255,0,170,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 40% 50% at 10% 50%, rgba(180,79,255,0.04) 0%, transparent 60%);
  }
  .hero-emblem {
    width: 100px; height: 100px;
    background: linear-gradient(135deg, var(--color-surface), var(--color-surface-2));
    border: 1px solid rgba(0,245,255,0.25);
    display: flex; align-items: center; justify-content: center;
    font-size: 40px; margin-bottom: var(--space-lg);
    position: relative; transform: rotate(45deg);
    box-shadow: 0 0 40px var(--color-cyan-glow);
    animation: fade-in 0.8s ease both;
  }
  .hero-emblem span { transform: rotate(-45deg); display: block; }
  .hero-emblem::before { content: ''; position: absolute; inset: -4px; border: 1px solid rgba(0,245,255,0.1); }
  .hero-tag {
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.25em;
    color: var(--color-cyan); border: 1px solid rgba(0,245,255,0.3);
    padding: 6px 20px; display: inline-block; margin-bottom: var(--space-lg);
    animation: fade-up 0.8s ease both;
  }
  .hero-title {
    font-family: var(--font-display); font-size: clamp(38px, 7.5vw, 80px);
    font-weight: 900; line-height: 1.05; letter-spacing: -1px;
    margin-bottom: var(--space-md); animation: fade-up 0.8s ease 0.2s both;
  }
  .hero-title .pink { color: var(--color-pink); text-shadow: 0 0 40px var(--color-pink); }
  .hero-title .cyan { color: var(--color-cyan); text-shadow: 0 0 40px var(--color-cyan); }
  .hero-sub {
    max-width: 520px; margin: 0 auto var(--space-lg);
    font-family: var(--font-body); font-size: 17px;
    color: var(--color-text-secondary); line-height: 1.7;
    animation: fade-up 0.8s ease 0.4s both;
  }
  .hero-btns {
    display: flex; gap: var(--space-md); justify-content: center;
    animation: fade-up 0.8s ease 0.55s both;
  }
  .btn-primary {
    background: var(--color-pink); color: #fff; border: none;
    padding: 14px 36px; font-family: var(--font-display);
    font-size: 12px; font-weight: 700; letter-spacing: 0.12em; cursor: pointer;
    clip-path: polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%);
    transition: all var(--transition-normal);
  }
  .btn-primary:hover { background: #fff; color: var(--color-pink); box-shadow: 0 0 30px var(--color-pink-glow); }
  .btn-outline {
    background: transparent; color: var(--color-cyan);
    border: 1px solid rgba(0,245,255,0.4);
    padding: 14px 36px; font-family: var(--font-display);
    font-size: 12px; font-weight: 700; letter-spacing: 0.12em; cursor: pointer;
    clip-path: polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%);
    transition: all var(--transition-normal);
  }
  .btn-outline:hover { background: var(--color-cyan-glow); border-color: var(--color-cyan); box-shadow: 0 0 20px rgba(0,245,255,0.2); }
  .scroll-hint {
    position: absolute; bottom: -2px; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: var(--space-sm);
    font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.18em;
    color: var(--color-text-secondary); animation: fade-in 1s ease 1s both;
  }
  .scroll-hint::after {
    content: ''; width: 1px; height: 40px;
    background: linear-gradient(to bottom, rgba(0,245,255,0.4), transparent);
    animation: scroll-pulse 2s ease-in-out infinite;
  }

  /* ─── SLIDER ─── */
  .vz-slider {
    position: relative; overflow: hidden; width: 100%; height: 100%;
    user-select: none; -webkit-user-select: none;
  }
  .vz-slider__slides { position: relative; width: 100%; height: 100%; }
  .vz-slider__img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; opacity: 0; transition: opacity 0.7s ease; pointer-events: none;
  }
  .vz-slider__img.active { opacity: 1; }
  .vz-slider__arrow {
    position: absolute; top: 50%; transform: translateY(-50%); z-index: 5;
    width: 36px; height: 36px; border: 1px solid rgba(0,245,255,0.4);
    background: rgba(0,0,0,0.6); backdrop-filter: blur(6px);
    color: var(--color-cyan); font-size: 18px; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all var(--transition-normal); font-family: var(--font-mono); line-height: 1;
  }
  .vz-slider__arrow:hover { background: rgba(0,245,255,0.15); border-color: var(--color-cyan); box-shadow: 0 0 20px var(--color-cyan-glow); }
  .vz-slider__arrow--left  { left: 8px;  border-radius: 2px 0 0 2px; }
  .vz-slider__arrow--right { right: 8px; border-radius: 0 2px 2px 0; }
  .vz-slider__dots {
    position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
    z-index: 5; display: flex; gap: 6px; align-items: center;
  }
  .vz-slider__dot {
    width: 6px; height: 6px; border: none; background: rgba(255,255,255,0.3);
    cursor: pointer; transition: all var(--transition-normal); padding: 0; border-radius: 1px;
  }
  .vz-slider__dot.active { width: 22px; background: var(--color-cyan); box-shadow: 0 0 10px var(--color-cyan-glow); }
  .vz-slider__counter {
    position: absolute; top: 10px; right: 10px; z-index: 5;
    font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em;
    color: rgba(255,255,255,0.5); background: rgba(0,0,0,0.5);
    backdrop-filter: blur(4px); padding: 3px 8px;
  }
  .vz-slider__progress {
    position: absolute; bottom: 0; left: 0; height: 2px;
    background: var(--color-cyan); z-index: 5;
    transition: width linear; box-shadow: 0 0 8px var(--color-cyan-glow);
  }

  /* ─── FEATURED SECTION ─── */
  .featured-section {
    padding: var(--space-2xl) var(--space-lg);
    max-width: var(--max-width); margin: 0 auto;
    position: relative;
    /* Default accent = cyan */
    --feat-rgb: 0, 245, 255;
    --feat-color: var(--color-cyan);
    --feat-glow: var(--color-cyan-glow);
  }
  .featured-section[data-accent="pink"] {
    --feat-rgb: 255, 0, 170;
    --feat-color: var(--color-pink);
    --feat-glow: var(--color-pink-glow);
  }
  .featured-section[data-accent="purple"] {
    --feat-rgb: 180, 79, 255;
    --feat-color: var(--color-purple);
    --feat-glow: var(--color-purple-glow);
  }

  .featured-bg-glow {
    position: absolute; inset: -120px; pointer-events: none; z-index: -1;
    transition: background 0.8s ease;
    background: radial-gradient(ellipse 50% 50% at 30% 50%, rgba(var(--feat-rgb), 0.04) 0%, transparent 70%);
  }
  .featured-section[data-reversed="true"] .featured-bg-glow {
    background: radial-gradient(ellipse 50% 50% at 70% 50%, rgba(var(--feat-rgb), 0.04) 0%, transparent 70%);
  }
  .featured-section[data-view="grid"] .featured-bg-glow {
    background: radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,245,255,0.03) 0%, transparent 70%);
  }

  .featured-row {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: var(--space-2xl); align-items: center; min-height: 480px;
  }

  .featured-img-wrap {
    position: relative; border: 1px solid var(--color-border-glow);
    aspect-ratio: 4/3; overflow: hidden;
    transition: border-color var(--transition-normal);
  }
  .featured-img-wrap:hover { border-color: rgba(var(--feat-rgb), 0.35); }

  .corner-tl, .corner-br { position: absolute; width: 20px; height: 20px; z-index: 10; }
  .corner-tl { top:-1px; left:-1px; border-top:2px solid var(--color-cyan); border-left:2px solid var(--color-cyan); }
  .corner-br { bottom:-1px; right:-1px; border-bottom:2px solid var(--color-cyan); border-right:2px solid var(--color-cyan); }

  .featured-img-label {
    position: absolute; top: var(--space-md); left: var(--space-md); z-index: 10;
    font-family: var(--font-display); font-size: 11px; font-weight: 700;
    letter-spacing: 0.18em; color: var(--feat-color);
    background: rgba(0,0,0,0.7); backdrop-filter: blur(4px);
    padding: 5px 14px; text-transform: uppercase;
  }

  .featured-content { display: flex; flex-direction: column; }

  .featured-seg-label {
    font-family: var(--font-mono); font-size: 0.6rem;
    letter-spacing: 0.25em; color: var(--color-text-muted);
    margin-bottom: var(--space-md); text-transform: uppercase;
  }

  .featured-icon {
    width: 64px; height: 64px;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; margin-bottom: var(--space-lg);
    border: 1px solid rgba(var(--feat-rgb), 0.3);
    background: rgba(var(--feat-rgb), 0.05);
    transition: all var(--transition-normal);
  }

  .featured-name {
    font-family: var(--font-display);
    font-size: clamp(22px, 3.5vw, 38px); font-weight: 900;
    line-height: 1.1; margin-bottom: var(--space-md);
    letter-spacing: -0.3px; color: var(--color-text-primary);
  }

  .featured-desc {
    font-family: var(--font-body); font-size: 16px;
    color: var(--color-text-secondary); line-height: 1.8;
    margin-bottom: var(--space-lg);
  }

  .featured-tags { display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-bottom: var(--space-lg); }
  .featured-tag {
    font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.12em;
    padding: 5px 14px; border: 1px solid var(--color-border);
    color: var(--color-text-secondary); text-transform: uppercase;
    transition: all var(--transition-fast);
  }
  .featured-tag:hover { border-color: rgba(var(--feat-rgb), 0.3); color: var(--feat-color); }

  .featured-link {
    display: inline-flex; align-items: center; gap: var(--space-sm);
    font-family: var(--font-display); font-size: 12px; font-weight: 700;
    letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none;
    padding: 14px 32px; cursor: pointer; border: none;
    background: var(--feat-color); color: var(--color-bg);
    clip-path: polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);
    transition: all var(--transition-normal); align-self: flex-start;
  }
  .featured-link:hover { background: #fff; box-shadow: 0 0 30px var(--feat-glow); }

  /* Featured nav */
  .featured-nav {
    display: flex; justify-content: center; gap: 2px;
    margin-top: var(--space-xl); flex-wrap: wrap;
  }
  .featured-nav-btn {
    font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em;
    padding: 10px 20px; background: var(--color-surface-2);
    border: 1px solid var(--color-border); color: var(--color-text-muted);
    cursor: pointer; transition: all var(--transition-normal); text-transform: uppercase;
  }
  .featured-nav-btn:hover { color: var(--color-text-secondary); border-color: var(--color-border-glow); }
  .featured-nav-btn.active {
    color: var(--feat-color); border-color: rgba(var(--feat-rgb), 0.3);
    background: rgba(var(--feat-rgb), 0.05);
  }

  /* Progress bar */
  .featured-progress {
    width: 100%; height: 2px; background: var(--color-border);
    margin-top: var(--space-lg); overflow: hidden;
  }
  .featured-progress-bar {
    height: 100%; background: var(--feat-color);
    box-shadow: 0 0 10px var(--feat-glow);
    transition: width 0.08s linear;
  }

  /* Grid view */
  .featured-grid {
    display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px;
  }
  .featured-grid .srv-card {
    background: var(--color-surface-2); border: 1px solid var(--color-border);
    padding: var(--space-xl) var(--space-lg);
    transition: border-color var(--transition-normal), background var(--transition-normal);
    cursor: default; position: relative; overflow: hidden;
  }
  .featured-grid .srv-card::before {
    content: ''; position: absolute; top: 0; left: 0; width: 3px; height: 0;
    transition: height 0.4s ease;
  }
  .featured-grid .srv-card:hover::before { height: 100%; }
  .featured-grid .srv-card:nth-child(1)::before { background: var(--color-cyan); }
  .featured-grid .srv-card:nth-child(2)::before { background: var(--color-pink); }
  .featured-grid .srv-card:nth-child(3)::before { background: var(--color-purple); }
  .featured-grid .srv-card:nth-child(4)::before { background: var(--color-cyan); }
  .featured-grid .srv-card:nth-child(1):hover { border-color: rgba(0,245,255,0.18); background: rgba(0,245,255,0.015); }
  .featured-grid .srv-card:nth-child(2):hover { border-color: rgba(255,0,170,0.18); background: rgba(255,0,170,0.015); }
  .featured-grid .srv-card:nth-child(3):hover { border-color: rgba(180,79,255,0.18); background: rgba(180,79,255,0.015); }
  .featured-grid .srv-card:nth-child(4):hover { border-color: rgba(0,245,255,0.18); background: rgba(0,245,255,0.015); }
  .featured-grid .srv-icon {
    font-size: 28px; margin-bottom: var(--space-md);
    width: 56px; height: 56px; display: flex; align-items: center; justify-content: center;
  }
  .featured-grid .srv-card:nth-child(1) .srv-icon { background: rgba(0,245,255,0.05); border: 1px solid rgba(0,245,255,0.1); }
  .featured-grid .srv-card:nth-child(2) .srv-icon { background: rgba(255,0,170,0.05); border: 1px solid rgba(255,0,170,0.1); }
  .featured-grid .srv-card:nth-child(3) .srv-icon { background: rgba(180,79,255,0.05); border: 1px solid rgba(180,79,255,0.1); }
  .featured-grid .srv-card:nth-child(4) .srv-icon { background: rgba(0,245,255,0.05); border: 1px solid rgba(0,245,255,0.1); }
  .featured-grid .srv-name {
    font-family: var(--font-display); font-size: 17px; font-weight: 700;
    letter-spacing: 0.05em; margin-bottom: var(--space-sm); color: var(--color-text-primary);
  }
  .featured-grid .srv-desc {
    font-family: var(--font-body); font-size: 15px;
    color: var(--color-text-secondary); line-height: 1.75; margin-bottom: var(--space-md);
  }
  .featured-grid .srv-tags { display: flex; flex-wrap: wrap; gap: var(--space-sm); }
  .featured-grid .srv-tag {
    font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.12em;
    color: var(--color-text-secondary); border: 1px solid var(--color-border);
    padding: 4px 12px; text-transform: uppercase; transition: all var(--transition-fast);
  }
  .featured-grid .srv-card:nth-child(1):hover .srv-tag { border-color: rgba(0,245,255,0.2); color: var(--color-cyan); }
  .featured-grid .srv-card:nth-child(2):hover .srv-tag { border-color: rgba(255,0,170,0.2); color: var(--color-pink); }
  .featured-grid .srv-card:nth-child(3):hover .srv-tag { border-color: rgba(180,79,255,0.2); color: var(--color-purple); }
  .featured-grid .srv-card:nth-child(4):hover .srv-tag { border-color: rgba(0,245,255,0.2); color: var(--color-cyan); }
  .featured-grid .srv-link {
    display: inline-flex; align-items: center; gap: var(--space-sm); margin-top: var(--space-md);
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.12em;
    text-decoration: none; text-transform: uppercase;
    opacity: 0; transition: opacity var(--transition-normal);
  }
  .featured-grid .srv-card:nth-child(1) .srv-link { color: var(--color-cyan); }
  .featured-grid .srv-card:nth-child(2) .srv-link { color: var(--color-pink); }
  .featured-grid .srv-card:nth-child(3) .srv-link { color: var(--color-purple); }
  .featured-grid .srv-card:nth-child(4) .srv-link { color: var(--color-cyan); }
  .featured-grid .srv-card:hover .srv-link { opacity: 1; }
  .featured-grid .srv-link::after { content: '→'; }

  /* ─── ZONE FEED ─── */
  .zone-feed { padding: var(--space-2xl) var(--space-lg); max-width: var(--max-width); margin: 0 auto; }
  .feed-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: var(--space-lg); }
  .feed-header .section-title { margin-top: var(--space-sm); }
  .feed-tag {
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em;
    color: var(--color-text-secondary); border: 1px solid var(--color-border); padding: 6px 16px;
  }
  .feed-grid { display: grid; grid-template-columns: repeat(3,1fr); grid-template-rows: auto auto; gap: var(--space-xs); }
  .feed-item {
    background: var(--color-surface-2); border: 1px solid var(--color-border);
    overflow: hidden; position: relative; cursor: pointer;
    transition: border-color var(--transition-normal);
  }
  .feed-item:hover { border-color: rgba(0,245,255,0.2); }
  .feed-item-inner {
    aspect-ratio: 3/4; display: flex; align-items: center; justify-content: center;
    font-size: 72px; position: relative; overflow: hidden;
    background: linear-gradient(135deg, var(--color-surface), var(--color-surface-2));
  }
  .feed-item:nth-child(4) .feed-item-inner,
  .feed-item:nth-child(5) .feed-item-inner { aspect-ratio: 3/2; }
  .feed-item-inner::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7));
  }
  .feed-item-overlay {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 14px 16px; transform: translateY(8px); opacity: 0;
    transition: all var(--transition-normal); z-index: 2;
  }
  .feed-item:hover .feed-item-overlay { transform: translateY(0); opacity: 1; }
  .feed-item-id {
    font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.18em;
    color: var(--color-cyan); background: rgba(0,0,0,0.8); padding: 3px 10px; display: inline-block;
  }

  /* ─── CONTACT ─── */
  .contact {
    padding: var(--space-2xl) var(--space-lg);
    background: var(--color-surface); position: relative;
  }
  .contact::before {
    content: ''; position: absolute; top:0; left:0; right:0; height:1px;
    background: linear-gradient(90deg, transparent, var(--color-pink), transparent);
  }
  .contact-inner {
    display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-2xl);
    align-items: start; max-width: var(--max-width); margin: 0 auto;
  }
  .contact-text .section-title { margin-bottom: var(--space-md); }
  .contact-body {
    color: var(--color-text-secondary); font-family: var(--font-body);
    font-size: 16px; line-height: 1.8; margin-bottom: var(--space-xl);
  }
  .contact-info { display: flex; flex-direction: column; gap: var(--space-md); }
  .contact-row { display: flex; align-items: flex-start; gap: var(--space-md); }
  .contact-icon {
    width: 44px; height: 44px; flex-shrink: 0;
    background: var(--color-cyan-glow); border: 1px solid rgba(0,245,255,0.15);
    display: flex; align-items: center; justify-content: center; font-size: 18px;
  }
  .contact-detail { display: flex; flex-direction: column; gap: var(--space-xs); }
  .contact-label {
    font-family: var(--font-mono); font-size: 9px;
    letter-spacing: 0.18em; color: var(--color-text-secondary); text-transform: uppercase;
  }
  .contact-value { font-family: var(--font-body); font-size: 15px; color: var(--color-text-primary); font-weight: 600; }
  .contact-form { display: flex; flex-direction: column; gap: var(--space-md); }
  .form-field { display: flex; flex-direction: column; gap: var(--space-xs); }
  .form-label {
    font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.18em;
    color: var(--color-text-secondary); text-transform: uppercase;
  }
  .form-input, .form-textarea {
    background: rgba(255,255,255,0.03); border: 1px solid var(--color-border);
    color: var(--color-text-primary); padding: 12px var(--space-md);
    font-family: var(--font-body); font-size: 15px; font-weight: 500;
    outline: none; transition: border-color var(--transition-fast); width: 100%;
  }
  .form-input::placeholder, .form-textarea::placeholder { color: rgba(255,255,255,0.2); }
  .form-input:focus, .form-textarea:focus { border-color: rgba(0,245,255,0.3); }
  .form-textarea { resize: vertical; min-height: 100px; }
  .form-submit {
    background: var(--color-cyan); color: var(--color-bg); border: none;
    padding: var(--space-md); font-family: var(--font-display);
    font-size: 12px; font-weight: 900; letter-spacing: 0.18em; cursor: pointer;
    transition: all var(--transition-normal); text-transform: uppercase; margin-top: var(--space-sm);
    clip-path: polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%);
  }
  .form-submit:hover { background: #fff; box-shadow: 0 0 30px var(--color-cyan-glow); }

  /* ─── ANIMATIONS ─── */
  @keyframes fade-in { from{opacity:0} to{opacity:1} }
  @keyframes fade-up { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes scroll-pulse { 0%,100%{opacity:.3} 50%{opacity:1} }
  @keyframes glitch {
    0%,94%,100%{transform:translateX(0);clip-path:none}
    95%{transform:translateX(-4px);clip-path:inset(20% 0 50% 0)}
    97%{transform:translateX(4px);clip-path:inset(60% 0 10% 0)}
  }
  .glitch { animation: glitch 6s infinite; }
  @keyframes pulse-cyan {
    0%,100%{text-shadow:0 0 20px var(--color-cyan)}
    50%{text-shadow:0 0 50px var(--color-cyan),0 0 100px var(--color-cyan-glow)}
  }
  .pulse-cyan { animation: pulse-cyan 3s ease-in-out infinite; }

  @keyframes feat-in {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .feat-anim-in { animation: feat-in 0.55s ease both; }
  .feat-anim-in-delay { animation: feat-in 0.55s ease 0.12s both; }

  @keyframes grid-card-in {
    from { opacity: 0; transform: scale(0.93) translateY(18px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  .feat-grid-anim > * { opacity: 0; animation: grid-card-in 0.45s ease both; }
  .feat-grid-anim > *:nth-child(1) { animation-delay: 0s; }
  .feat-grid-anim > *:nth-child(2) { animation-delay: 0.08s; }
  .feat-grid-anim > *:nth-child(3) { animation-delay: 0.16s; }
  .feat-grid-anim > *:nth-child(4) { animation-delay: 0.24s; }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 1024px) {
    .feed-grid { grid-template-columns: repeat(2,1fr); }
  }
  @media (max-width: 768px) {
    nav { padding: 0 var(--space-md); }
    .nav-links { display: none; }
    .featured-section { padding: var(--space-xl) var(--space-md); }
    .featured-row { grid-template-columns: 1fr; gap: var(--space-xl); min-height: auto; }
    .featured-img-wrap { order: -1; }
    .featured-grid { grid-template-columns: 1fr; }
    .featured-nav-btn { font-size: 8px; padding: 8px 12px; }
    .zone-feed, .contact { padding: var(--space-xl) var(--space-md); }
    .contact-inner { grid-template-columns: 1fr; gap: var(--space-xl); }
    .feed-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 480px) {
    .feed-grid { grid-template-columns: 1fr; }
    .hero-btns { flex-direction: column; align-items: center; }
  }
`;

// ─── Service Data ───────────────────────────────────────────────────────────

const serviceData = [
  {
    icon: "🖥️",
    name: "ELITE PC STATIONS",
    desc: "Equipped with ultra-fast refresh rates and the latest NVIDIA hardware for competitive edge. Every station built to tournament spec.",
    tags: ["RTX 4090", "360Hz MONITORS", "PRO PERIPHERALS"],
    link: "EXPLORE STATIONS",
    accent: "cyan",
    label: "// SEG_01 — PC STATIONS",
    images: [
      "https://picsum.photos/seed/vz-pc-rig-01/800/600",
      "https://picsum.photos/seed/vz-pc-rig-02/800/600",
      "https://picsum.photos/seed/vz-pc-rig-03/800/600",
      "https://picsum.photos/seed/vz-pc-rig-04/800/600",
      "https://picsum.photos/seed/vz-pc-rig-05/800/600",
      "https://picsum.photos/seed/vz-pc-rig-06/800/600",
    ],
  },
  {
    icon: "🥽",
    name: "VR ARENA",
    desc: "Step into another dimension with full-room scale motion tracking and 4K wireless headsets. The most advanced VR floor in the city.",
    tags: ["FULL-ROOM SCALE", "4K WIRELESS", "HAPTIC FEEDBACK"],
    link: "ENTER VR",
    accent: "pink",
    label: "// SEG_02 — VR ARENA",
    images: [
      "https://picsum.photos/seed/vz-vr-arena-01/800/600",
      "https://picsum.photos/seed/vz-vr-arena-02/800/600",
      "https://picsum.photos/seed/vz-vr-arena-03/800/600",
      "https://picsum.photos/seed/vz-vr-arena-04/800/600",
      "https://picsum.photos/seed/vz-vr-arena-05/800/600",
      "https://picsum.photos/seed/vz-vr-arena-06/800/600",
    ],
  },
  {
    icon: "🏆",
    name: "ESPORTS TOURNAMENTS",
    desc: "Weekly leagues and monthly grand slams with massive prize pools and live streaming integration. Make your name on the leaderboard.",
    tags: ["PRIZE POOLS", "LIVE STREAM", "RANKED LADDERS"],
    link: "VIEW SCHEDULE",
    accent: "purple",
    label: "// SEG_03 — ESPORTS",
    images: [
      "https://picsum.photos/seed/vz-esports-01/800/600",
      "https://picsum.photos/seed/vz-esports-02/800/600",
      "https://picsum.photos/seed/vz-esports-03/800/600",
      "https://picsum.photos/seed/vz-esports-04/800/600",
      "https://picsum.photos/seed/vz-esports-05/800/600",
      "https://picsum.photos/seed/vz-esports-06/800/600",
    ],
  },
  {
    icon: "💎",
    name: "VIP LOUNGE",
    desc: "Private booths for teams, dedicated servers, and concierge service for the ultimate session. Reserved for those who play at the top.",
    tags: ["PRIVATE BOOTH", "CONCIERGE", "DEDICATED SERVER"],
    link: "BOOK LOUNGE",
    accent: "cyan",
    label: "// SEG_04 — VIP LOUNGE",
    images: [
      "https://picsum.photos/seed/vz-vip-lounge-01/800/600",
      "https://picsum.photos/seed/vz-vip-lounge-02/800/600",
      "https://picsum.photos/seed/vz-vip-lounge-03/800/600",
      "https://picsum.photos/seed/vz-vip-lounge-04/800/600",
      "https://picsum.photos/seed/vz-vip-lounge-05/800/600",
      "https://picsum.photos/seed/vz-vip-lounge-06/800/600",
    ],
  },
];

const feedItems = [
  { emoji: "👾", id: "BROADCAST_1" },
  { emoji: "🎮", id: "BROADCAST_2" },
  { emoji: "🕹️", id: "BROADCAST_3" },
  { emoji: "🤺", id: "BROADCAST_4" },
  { emoji: "🧠", id: "BROADCAST_5" },
];

const navItems = ["HOME", "ABOUT", "SERVICES", "EVENTS", "CONTACT"];

// ─── ImageSlider Component ──────────────────────────────────────────────────

function ImageSlider({
  images,
  autoPlay = true,
  interval = 3000,
  showDots = true,
  showArrows = true,
  showCounter = false,
  showProgress = false,
  label = null,
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    if (!autoPlay || paused) return;
    const start = Date.now();
    setProgress(0);
    const pInterval = setInterval(() => {
      setProgress(Math.min(((Date.now() - start) / interval) * 100, 100));
    }, 30);
    const timer = setTimeout(() => {
      setCurrent((p) => (p + 1) % images.length);
    }, interval);
    return () => { clearTimeout(timer); clearInterval(pInterval); };
  }, [current, autoPlay, paused, interval, images.length]);

  useEffect(() => { if (paused) setProgress(0); }, [paused]);

  const goPrev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);
  const goNext = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);

  const handleTouchStart = (e) => { touchStartX.current = e.changedTouches[0].screenX; setPaused(true); };
  const handleTouchMove = (e) => { touchEndX.current = e.changedTouches[0].screenX; };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) { diff > 0 ? goNext() : goPrev(); }
    setPaused(false);
  };

  return (
    <div
      className="vz-slider"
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
          <img key={i} className={`vz-slider__img${i === current ? " active" : ""}`}
            src={src} alt={`Slide ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} draggable={false}
          />
        ))}
      </div>
      {showArrows && (
        <>
          <button className="vz-slider__arrow vz-slider__arrow--left" onClick={goPrev} aria-label="Previous">&#8249;</button>
          <button className="vz-slider__arrow vz-slider__arrow--right" onClick={goNext} aria-label="Next">&#8250;</button>
        </>
      )}
      {showDots && (
        <div className="vz-slider__dots">
          {images.map((_, i) => (
            <button key={i} className={`vz-slider__dot${i === current ? " active" : ""}`}
              onClick={() => setCurrent(i)} aria-label={`Slide ${i + 1}`}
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
        <div className="vz-slider__progress" style={{ width: `${progress}%`, opacity: paused ? 0 : 1 }} />
      )}
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function ServicesPage() {
  const [activeNav, setActiveNav] = useState("SERVICES");
  const [activeService, setActiveService] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [form, setForm] = useState({ identity: "", username: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert("Broadcast sent!"); };

  // Auto-cycle: 0→1→2→3→grid→0→1→...
  useEffect(() => {
    if (isPaused) return;
    setProgress(0);
    const start = Date.now();
    const pInterval = setInterval(() => {
      setProgress(Math.min(((Date.now() - start) / 5000) * 100, 100));
    }, 30);
    const timer = setTimeout(() => {
      setAnimKey((k) => k + 1);
      if (!showGrid) {
        if (activeService < 3) {
          setActiveService((p) => p + 1);
        } else {
          setShowGrid(true);
        }
      } else {
        setShowGrid(false);
        setActiveService(0);
      }
    }, 5000);
    return () => { clearTimeout(timer); clearInterval(pInterval); };
  }, [activeService, showGrid, isPaused]);

  const handleNavClick = (index) => {
    setAnimKey((k) => k + 1);
    setProgress(0);
    if (index === 4) {
      setShowGrid(true);
    } else {
      setShowGrid(false);
      setActiveService(index);
    }
  };

  const currentService = serviceData[activeService];
  const isReversed = activeService % 2 === 1;

  return (
    <>
      <style>{styles}</style>
      <div className="srv-page">
        <div className="wrap">

          {/* HERO */}
          <section className="hero">
            <div className="hero-glow" />
            <div className="hero-emblem"><span>⚡</span></div>
            <div className="hero-tag">[ INITIALIZE SYSTEM ]</div>
            <h1 className="hero-title">
              LEVEL UP YOUR<br />
              <span className="pink glitch">GAMING</span> <span className="cyan">EXPERIENCE</span>
            </h1>
            <p className="hero-sub">
              The ultimate destination for high-performance esports, immersive VR, and competitive tournaments.
            </p>
            <div className="hero-btns">
              <button className="btn-primary">BOOK NOW</button>
              <button className="btn-outline">EXPLORE SERVICES</button>
            </div>
            <div className="scroll-hint">INITIALIZE SCROLL</div>
          </section>

          {/* ─── FEATURED SERVICES (alternating + converge) ─── */}
          <section
            className="featured-section"
            data-accent={showGrid ? "cyan" : currentService.accent}
            data-reversed={isReversed ? "true" : "false"}
            data-view={showGrid ? "grid" : "single"}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="featured-bg-glow" />

            {!showGrid ? (
              /* ── Single service view (alternating layout) ── */
              <div className="featured-row" key={`row-${animKey}`}>
                {isReversed ? (
                  <>
                    {/* Content LEFT */}
                    <div className="featured-content feat-anim-in">
                      <div className="featured-seg-label">{currentService.label}</div>
                      <div className="featured-icon">{currentService.icon}</div>
                      <h2 className="featured-name">{currentService.name}</h2>
                      <p className="featured-desc">{currentService.desc}</p>
                      <div className="featured-tags">
                        {currentService.tags.map((t) => (
                          <span className="featured-tag" key={t}>{t}</span>
                        ))}
                      </div>
                      <button className="featured-link">{currentService.link}</button>
                    </div>
                    {/* Image RIGHT */}
                    <div className="featured-img-wrap feat-anim-in-delay">
                      <div className="corner-tl" />
                      <div className="corner-br" />
                      <div className="featured-img-label">{currentService.name}</div>
                      <ImageSlider
                        key={`slider-${activeService}-${animKey}`}
                        images={currentService.images}
                        autoPlay={true}
                        interval={3000}
                        showDots={true}
                        showArrows={true}
                        showCounter={true}
                        showProgress={true}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Image LEFT */}
                    <div className="featured-img-wrap feat-anim-in">
                      <div className="corner-tl" />
                      <div className="corner-br" />
                      <div className="featured-img-label">{currentService.name}</div>
                      <ImageSlider
                        key={`slider-${activeService}-${animKey}`}
                        images={currentService.images}
                        autoPlay={true}
                        interval={3000}
                        showDots={true}
                        showArrows={true}
                        showCounter={true}
                        showProgress={true}
                      />
                    </div>
                    {/* Content RIGHT */}
                    <div className="featured-content feat-anim-in-delay">
                      <div className="featured-seg-label">{currentService.label}</div>
                      <div className="featured-icon">{currentService.icon}</div>
                      <h2 className="featured-name">{currentService.name}</h2>
                      <p className="featured-desc">{currentService.desc}</p>
                      <div className="featured-tags">
                        {currentService.tags.map((t) => (
                          <span className="featured-tag" key={t}>{t}</span>
                        ))}
                      </div>
                      <button className="featured-link">{currentService.link}</button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* ── Grid view (all 4 converged) ── */
              <div className="featured-grid feat-grid-anim" key={`grid-${animKey}`}>
                {serviceData.map((s, i) => (
                  <div className="srv-card" key={i}>
                    <div className="srv-icon">{s.icon}</div>
                    <div className="srv-name">{s.name}</div>
                    <div className="srv-desc">{s.desc}</div>
                    <div className="srv-tags">
                      {s.tags.map((t) => <span className="srv-tag" key={t}>{t}</span>)}
                    </div>
                    <a href="#" className="srv-link">{s.link}</a>
                  </div>
                ))}
              </div>
            )}

            {/* Navigation tabs */}
            <div className="featured-nav">
              {serviceData.map((s, i) => (
                <button
                  key={i}
                  className={`featured-nav-btn${!showGrid && activeService === i ? " active" : ""}`}
                  onClick={() => handleNavClick(i)}
                >
                  {s.label}
                </button>
              ))}
              <button
                className={`featured-nav-btn${showGrid ? " active" : ""}`}
                onClick={() => handleNavClick(4)}
              >
                // ALL SERVICES
              </button>
            </div>

            {/* Progress bar */}
            <div className="featured-progress">
              <div
                className="featured-progress-bar"
                style={{ width: `${progress}%`, opacity: isPaused ? 0.2 : 1 }}
              />
            </div>
          </section>

          {/* ZONE FEED */}
          <section className="zone-feed">
            <div className="feed-header">
              <div>
                <div className="section-label">// VISUAL ARCHIVE</div>
                <h2 className="section-title pulse-cyan">THE <span className="pink">ZONE</span> FEED</h2>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.65rem",
                  letterSpacing: "0.18em", color: "var(--color-text-secondary)", marginTop: "var(--space-sm)",
                }}>
                  CAPTURED IN REAL-TIME
                </div>
              </div>
              <div className="feed-tag">[ VISIT OUR INSTAGRAM ]</div>
            </div>
            <div className="feed-grid">
              {feedItems.map((f, i) => (
                <div className="feed-item" key={i}>
                  <div className="feed-item-inner">{f.emoji}</div>
                  <div className="feed-item-overlay">
                    <span className="feed-item-id">{f.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CONTACT */}
          <section className="contact">
            <div className="contact-inner">
              <div className="contact-text">
                <div className="section-label">// INITIALIZE</div>
                <h2 className="section-title">JOIN THE<br /><span className="pink">NETWORK</span></h2>
                <p className="contact-body">
                  Have questions about our tournament schedules, private bookings, or membership tiers? Reach out to our command center.
                </p>
                <div className="contact-info">
                  <div className="contact-row">
                    <div className="contact-icon">📍</div>
                    <div className="contact-detail">
                      <div className="contact-label">COMMAND CENTER</div>
                      <div className="contact-value">123 NEON BOULEVARD, V-CITY</div>
                    </div>
                  </div>
                  <div className="contact-row">
                    <div className="contact-icon">📞</div>
                    <div className="contact-detail">
                      <div className="contact-label">FREQUENCY / LINE</div>
                      <div className="contact-value">+1-800-V-ZONE-HQ</div>
                    </div>
                  </div>
                </div>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.18em", color: "var(--color-text-secondary)" }}>
                  [ USERNAME ]
                </div>
                <div className="form-field">
                  <input className="form-input" name="identity" placeholder="Enter identity..." value={form.identity} onChange={handleChange} />
                </div>
                <div className="form-field">
                  <div className="form-label">[ FREQUENCY / TAG ]</div>
                  <input className="form-input" name="username" placeholder="User/Real name" value={form.username} onChange={handleChange} />
                </div>
                <div className="form-field">
                  <div className="form-label">[ INFO / ADDRESS ]</div>
                  <textarea className="form-textarea" name="message" placeholder="Broadcast your message..." value={form.message} onChange={handleChange} />
                </div>
                <button type="submit" className="form-submit">SEND BROADCAST</button>
              </form>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}