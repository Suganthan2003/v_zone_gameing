import React, { useState } from "react";

const Contact = () => {
  const [submitState, setSubmitState] = useState("idle"); // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitState("sending");
    setTimeout(() => {
      setSubmitState("sent");
    }, 1500);
  };

  return (
    <>
      {/* ===== INLINE STYLES ===== */}
      <style>{`
        :root {
          --bg: #060810;
          --bg2: #0a0d18;
          --cyan: #00f5ff;
          --pink: #ff00aa;
          --yellow: #ffe600;
          --text: #e8eaf6;
          --text-dim: #6b7280;
          --border: rgba(0,245,255,0.15);
          --card-bg: rgba(10,13,24,0.85);
          --font-display: 'Orbitron', monospace;
          --font-body: 'Rajdhani', sans-serif;
          --font-mono: 'Share Tech Mono', monospace;
        }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .contact-page-wrap {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.6;
          overflow-x: hidden;
          position: relative;
        }

        /* NOISE OVERLAY */
        .contact-page-wrap::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 9999;
          opacity: 0.4;
        }

        .contact-page-wrap::-webkit-scrollbar { width: 4px; }
        .contact-page-wrap::-webkit-scrollbar-track { background: var(--bg); }
        .contact-page-wrap::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; }

        .section-tag {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          letter-spacing: 0.3em;
          color: var(--cyan);
          border: 1px solid var(--border);
          display: inline-block;
          padding: 5px 14px;
          margin-bottom: 18px;
          background: rgba(0,245,255,0.04);
        }

        .section-title {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 900;
          letter-spacing: 0.04em;
          line-height: 1.1;
          text-transform: uppercase;
          margin-bottom: 48px;
          color: var(--text);
        }
        .section-title .accent { color: var(--cyan); }

        /* HERO */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 100px 20px 60px;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 70% 60% at 50% 0%, rgba(0,245,255,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 80%, rgba(255,45,120,0.1) 0%, transparent 50%),
            var(--bg);
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%);
          -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%);
        }

        .hero-badge {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.3em;
          color: var(--cyan);
          border: 1px solid var(--border);
          padding: 6px 16px;
          margin-bottom: 32px;
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .badge-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--cyan);
          box-shadow: 0 0 10px var(--cyan);
          animation: blink 1.4s infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }

        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(2.6rem, 7vw, 5.5rem);
          font-weight: 900;
          letter-spacing: 0.05em;
          line-height: 1.05;
          text-transform: uppercase;
          margin-bottom: 24px;
          position: relative;
          z-index: 1;
          color: var(--text);
        }
        .hero-title .accent-cyan {
          color: var(--cyan);
          text-shadow: 0 0 40px rgba(0,245,255,0.5);
        }
        .hero-title .accent-pink {
          color: var(--pink);
          text-shadow: 0 0 40px rgba(255,45,120,0.5);
        }

        .hero-sub {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          letter-spacing: 0.18em;
          color: var(--text-dim);
          max-width: 560px;
          line-height: 1.9;
          margin-bottom: 36px;
          position: relative;
          z-index: 1;
        }

        .hero-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 56px;
          position: relative;
          z-index: 1;
        }

        .btn-primary {
          font-family: var(--font-display);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          padding: 14px 32px;
          background: var(--cyan);
          color: var(--bg);
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
        }
        .btn-primary:hover { box-shadow: 0 0 30px rgba(0,245,255,0.5); transform: translateY(-2px); }

        .btn-outline {
          font-family: var(--font-display);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          padding: 13px 32px;
          background: transparent;
          color: var(--cyan);
          border: 1px solid var(--cyan);
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-outline:hover { background: rgba(0,245,255,0.08); transform: translateY(-2px); }

        .hero-stats {
          display: flex;
          align-items: center;
          gap: 0;
          flex-wrap: wrap;
          justify-content: center;
          border: 1px solid var(--border);
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(10px);
          position: relative;
          z-index: 1;
        }
        .stat { padding: 20px 32px; text-align: center; }
        .stat-num {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 900;
          color: var(--cyan);
          letter-spacing: 0.05em;
          line-height: 1;
          margin-bottom: 4px;
        }
        .stat-label {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          color: var(--text-dim);
          text-transform: uppercase;
        }
        .stat-divider { width: 1px; height: 48px; background: var(--border); }

        /* CONTACT SECTION */
        .section { padding: 100px 20px; }
        .section-inner { max-width: 1200px; margin: 0 auto; }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 32px;
          align-items: start;
        }
        @media(max-width:900px) { .contact-grid { grid-template-columns: 1fr; } }

        /* INFO CARD */
        .info-card {
          border: 1px solid var(--border);
          background: var(--card-bg);
          padding: 36px;
          position: relative;
        }
        .info-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--cyan), var(--pink));
        }

        .info-label {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.3em;
          color: var(--cyan);
          margin-bottom: 6px;
          margin-top: 20px;
        }
        .info-label:first-child { margin-top: 0; }

        .info-value {
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: var(--text);
          line-height: 1.4;
        }
        .info-value.large {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--cyan);
          letter-spacing: 0.06em;
        }

        .info-values{
        font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--cyan);
          letter-spacing: 0.06em;
          margin:15px;
        }

        .divider-line {
          height: 1px;
          background: var(--border);
          margin: 24px 0;
        }

        .hours-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 16px;
          margin-bottom: 4px;
        }
        .hours-day {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          color: var(--text-dim);
        }
        .hours-time {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          color: var(--text);
        }
        .hours-time.live { color: var(--cyan); }

        .social-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 24px;
        }
        .social-btn {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          color: var(--text-dim);
          border: 1px solid var(--border);
          padding: 7px 14px;
          text-decoration: none;
          transition: all 0.2s;
          display: inline-block;
        }
        .social-btn:hover { color: var(--cyan); border-color: var(--cyan); background: rgba(0,245,255,0.05); }

        /* FORM CARD */
        .form-card {
          border: 1px solid var(--border);
          background: var(--card-bg);
          padding: 36px;
          position: relative;
        }
        .form-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--pink), var(--cyan));
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        @media(max-width:600px) { .form-row { grid-template-columns: 1fr; } }

        .form-group { margin-bottom: 20px; }
        .form-row .form-group { margin-bottom: 0; }

        .form-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.63rem;
          letter-spacing: 0.28em;
          color: var(--cyan);
          margin-bottom: 8px;
        }

        .form-input, .form-select, .form-textarea {
          width: 100%;
          background: rgba(0,0,0,0.5);
          border: 1px solid rgba(0,245,255,0.15);
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.95rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          padding: 12px 16px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          -webkit-appearance: none;
          appearance: none;
        }
        .form-input::placeholder { color: var(--text-dim); font-size: 0.85rem; letter-spacing: 0.1em; }
        .form-textarea { min-height: 130px; resize: vertical; }
        .form-input:focus, .form-select:focus, .form-textarea:focus {
          border-color: var(--cyan);
          box-shadow: 0 0 0 1px rgba(0,245,255,0.15), inset 0 0 12px rgba(0,245,255,0.04);
        }
        .form-select {
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2300f5ff' stroke-width='1.5'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 40px;
        }
        .form-select option { background: #0a0d18; }

        .file-upload {
          border: 1px dashed rgba(0,245,255,0.2);
          padding: 18px;
          text-align: center;
          margin-bottom: 20px;
          cursor: pointer;
          transition: border-color 0.2s;
        }
        .file-upload:hover { border-color: var(--cyan); }
        .file-upload-label {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          color: var(--text-dim);
        }
        .file-upload-label span { color: var(--cyan); }

        .submit-btn {
          width: 100%;
          font-family: var(--font-display);
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          padding: 16px;
          background: var(--cyan);
          color: var(--bg);
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
        }
        .submit-btn:hover:not(:disabled) { box-shadow: 0 0 40px rgba(0,245,255,0.4); }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        .success-msg {
          margin-top: 16px;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.18em;
          color: var(--cyan);
          border: 1px solid rgba(0,245,255,0.2);
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(0,245,255,0.04);
        }

        /* MAP SECTION */
        .map-section { padding: 0 20px 100px; }
        .map-wrapper { max-width: 1200px; margin: 0 auto; }
        .map-header { margin-bottom: 32px; }

        .map-container {
          position: relative;
          border: 1px solid var(--border);
          overflow: hidden;
          height: 480px;
        }
        .map-container::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--cyan), var(--pink));
          z-index: 2;
        }

        .map-overlay {
          position: absolute;
          top: 20px; left: 20px;
          z-index: 3;
          background: rgba(6,8,16,0.9);
          border: 1px solid var(--border);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 18px 22px;
          min-width: 220px;
        }
        .map-overlay-title {
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--cyan);
          margin-bottom: 8px;
        }
        .map-overlay-addr {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.12em;
          color: var(--text-dim);
          line-height: 1.8;
        }
        .map-overlay-addr strong {
          display: block;
          color: var(--text);
          font-size: 0.7rem;
          margin-top: 8px;
          letter-spacing: 0.08em;
          font-weight: 600;
        }

        .map-container iframe {
          width: 100%;
          height: 100%;
          border: none;
          filter: invert(92%) hue-rotate(180deg) saturate(0.6) brightness(0.9);
        }
      `}</style>

      {/* ===== HERO ===== */}
      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-badge">
          <span className="badge-dot" />
          [ SYSTEM STATUS: ONLINE ]
        </div>
        <h1 className="hero-title">
          CONNECT WITH
          <br />
          <span className="accent-pink">V_ZONE GAMING</span>
        </h1>
        <p className="hero-sub">
          DIRECT LINK TO THE CORE. REACH OUT FOR TECHNICAL SUPPORT,
          PARTNERSHIP INQUIRIES, OR ARENA BOOKINGS.
        </p>
        <div className="hero-cta">
          <button
            className="btn-primary"
            onClick={() =>
              document
                .getElementById("contact-form")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            INITIALIZE CONTACT
          </button>
          <button
            className="btn-outline"
            onClick={() =>
              document
                .getElementById("map")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            LOCATE HQ
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">24/7</div>
            <div className="stat-label">Arena Access</div>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <div className="stat-num">50K+</div>
            <div className="stat-label">Active Players</div>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <div className="stat-num">&lt;2H</div>
            <div className="stat-label">Response Time</div>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <div className="stat-num">99.9%</div>
            <div className="stat-label">Uptime SLA</div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="section" id="contact-form">
        <div className="section-inner">
          <div className="section-tag">DATA TERMINAL</div>
          <h2 className="section-title">
            TRANSMIT YOUR <span className="accent">MESSAGE</span>
          </h2>
          <div className="contact-grid">
            {/* INFO CARD */}
            <div className="info-card">
              <div className="info-label">[ LOCATION_ID ]</div>
              <div className="info-value large">
                SIVANANDA COLONY, TATABAD
              </div>
              <div className="info-label">[ FULL ADDRESS ]</div>
              <div
                className="info-value"
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: "#a0a8c0",
                  lineHeight: 1.8,
                }}
              >
                Near Ananda Medicals
                <br />
                Sivananda Colony, Tatabad
                <br />
                Coimbatore, Tamil Nadu – 641012
              </div>
              <div className="info-label">[ ENCRYPTED_COMM ]</div>
              <div className="info-value">SUPPORT@VZONE.GAMING</div>
              <div className="info-label">[ FREQUENCY ]</div>
              <div className="info-value">6383766817</div>
              <div className="divider-line" />
              <div className="info-label" style={{ marginBottom: 14 }}>
                OPERATIONAL WINDOW
              </div>
              <div className="hours-grid">
                <span className="hours-day">MON – FRI</span>
                <span className="hours-time">10:00 AM – 10:00 PM</span>
                <span className="hours-day">SAT – SUN</span>
                <span className="hours-time live">09:00 AM – 10:30 PM</span>
              </div>
              <div className="divider-line" />
               </div>

            {/* FORM CARD */}
            <div className="form-card">
               <div className="info-values">
                CONTACT
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      [ USER IDENTIFICATION ]
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="ENTER NAME..."
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      [ RETURN SIGNAL (EMAIL) ]
                    </label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="USER@PROVIDER.COM"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">[ TRANSMISSION SUBJECT ]</label>
                  <select className="form-select" defaultValue="Technical Support">
                    <option>Technical Support</option>
                    <option>Partnership Inquiry</option>
                    <option>Arena Booking</option>
                    <option>Tournament Registration</option>
                    <option>Gear &amp; Sponsorship</option>
                    <option>Media &amp; Press</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">[ ENCRYPTED MESSAGE ]</label>
                  <textarea
                    className="form-textarea"
                    placeholder="TYPE YOUR MESSAGE HERE..."
                  />
                </div>
                <button
                  className="submit-btn"
                  type="submit"
                  disabled={submitState !== "idle"}
                >
                  {submitState === "idle" && "► INITIALIZE UPLOAD"}
                  {submitState === "sending" && "TRANSMITTING..."}
                  {submitState === "sent" && "✓ TRANSMITTED"}
                </button>
              </form>
              {submitState === "sent" && (
                <div className="success-msg">
                  <span style={{ color: "var(--cyan)", fontSize: "1.1rem" }}>
                    ✓
                  </span>
                  TRANSMISSION RECEIVED — WE'LL RESPOND WITHIN 2 HOURS.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section className="map-section" id="map">
        <div className="map-wrapper">
          <div className="map-header">
            <div className="section-tag">CORE HQ COORDINATES</div>
            <h2 className="section-title">
              LOCATE THE <span className="accent">ZONE</span>
            </h2>
          </div>
          <div className="map-container">
            <div className="map-overlay">
              <div className="map-overlay-title">V-ZONE GAMING</div>
              <div className="map-overlay-addr">
                Near Ananda Medicals
                <br />
                Sivananda Colony, Tatabad
                <br />
                Coimbatore – 641012
                <strong>
                  🕚 MON–FRI: 10AM–10PM
                  <br />
                  SAT–SUN: 9AM–10:30PM
                </strong>
              </div>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15134.789540324813!2d76.9444113459919!3d11.017623276337053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8590034155055%3A0x1b5d2c0e1eeb292!2svzone%20gaming!5e1!3m2!1sen!2sin!4v1774950822864!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="V-Zone Gaming HQ Location"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;