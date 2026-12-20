
import React from "react";
import { smecHistory, currentSmecEdition } from "./smecHistoryData";

export default function History() {
  return (
    <main className="smec-history">
      <style>{`
        @font-face {
          font-family: "jerseyStyle";
          src: url("../assets/jersey_93/jersey 93.ttf") format("truetype");
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }

        @font-face {
          font-family: "sacrificeStyle";
          src: url("../assets/sacrifice-font/SacrificeDemo-8Ox1B.ttf") format("truetype");
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }

        .smec-history {
          --history-bg: #06172b;
          --history-panel: #0b213b;
          --history-panel-light: #102c4b;
          --history-line: rgba(132, 166, 194, .2);
          --history-text: #f5f8fc;
          --history-muted: #9eb1c5;
          --history-cyan: #12c7d9;
          --history-gold: #e8b84c;

          min-height: 100vh;
          overflow: hidden;
          color: var(--history-text);
          background:
            radial-gradient(ellipse at 50% 0%, rgba(21, 91, 139, .2), transparent 42%),
            var(--history-bg);
          font-family: inherit;
        }

        .smec-history * {
          box-sizing: border-box;
        }

        .history-shell {
          width: min(1180px, calc(100% - 48px));
          margin: 0 auto;
          text-align: center;
          align-items: center;
          justify-content: center;
          justify-items: center;
        }

        /* Hero */

        .history-hero {
          position: relative;
          isolation: isolate;
          padding: clamp(76px, 10vw, 132px) 0 76px;
          border-bottom: 1px solid var(--history-line);
        }

        .history-hero::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: .24;
          background-image:
            linear-gradient(rgba(112, 163, 196, .12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(112, 163, 196, .12) 1px, transparent 1px);
          background-size: 54px 54px;
          mask-image: linear-gradient(to bottom, black, transparent 92%);
        }

        .history-kicker {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 22px;
          color: #20b8d2;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .28em;
          text-transform: uppercase;
        }

        .history-kicker::before {
          content: "";
          width: 25px;
          text-align: center;
          align-items: center;
          height: 2px;
          // background: var(--history-cyan);
        }

        .history-title {
          margin: 0;
          font-size: clamp(42px, 7vw, 86px);
          line-height: .98;
          letter-spacing: -.055em;
          font-weight: 900;
          font-family: "ghostStyle", sans-serif;
        }

        .history-title span {
          display: block;
          margin-top: 9px;
          color: var(--history-gold);
        }

        .history-intro {
          max-width: 590px;
          self-align: center;
          text-align: center;
          margin: 25px 0 0;
          color: #b8c8d8;
          font-size: clamp(14px, 1.5vw, 17px);
          line-height: 1.8;
        }

        /* Current edition */

        .history-current {
          position: relative;
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: center;
          gap: 30px;
          margin-top: 54px;
          padding: 48px;
          overflow: hidden;
          isolation: isolate;
          border: 1px solid rgba(232, 184, 76, .35);
          border-radius: 24px;
          background:
            radial-gradient(circle at 85% 35%, rgba(18, 199, 217, .16), transparent 35%),
            linear-gradient(125deg, #102b49, #071a30 75%);
          box-shadow: 0 24px 70px rgba(0, 0, 0, .24);
        }

        .history-current::after {
          content: "27";
          position: absolute;
          right: 5%;
          top: 0;
          z-index: -1;
          color: rgba(255,255,255,.025);
          font-size: 280px;
          font-weight: 950;
          line-height: 1;
          pointer-events: none;
        }

        .history-current-copy {
          position: relative;
          z-index: 2;
        }

        .history-current-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 22px;
          color: var(--history-cyan);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .2em;
        }

        .current-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--history-gold);
          box-shadow: 0 0 12px rgba(232,184,76,.7);
        }

        .history-current h2 {
          margin: 0;
          font-size: clamp(34px, 5vw, 58px);
          font-weight: 900;
          letter-spacing: -.045em;
          font-family: "jerseyStyle", sans-serif;
        }

        .history-current h2 span {
          color: var(--history-gold);
        }

        .history-current-tagline {
          margin: 18px 0 12px;
          color: var(--history-cyan);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: .2em;
          text-transform: uppercase;
        }

        .history-current-description {
          max-width: 440px;
          margin: 0;
          color: #b8c8d8;
          font-size: 14px;
          line-height: 1.9;
        }

        .history-current-meta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          margin-top: 25px;
          color: var(--history-muted);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .08em;
        }

        .meta-divider {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--history-gold);
        }

        /* Current edition logo */

        .history-current-logo {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 190px;
          padding: 20px;
        }

        .history-logo-glow {
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: rgba(18, 199, 217, .12);
          filter: blur(55px);
        }

        .history-current-logo img {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          max-width: 250px;
          height: 190px;
          object-fit: contain;
          object-position: center;
          filter: drop-shadow(0 15px 25px rgba(0,0,0,.3));
        }

        .history-logo-caption {
          position: relative;
          z-index: 1;
          margin-top: 12px;
          color: var(--history-muted);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .25em;
        }

        .history-logo-fallback {
          display: grid;
          place-items: center;
          width: 170px;
          aspect-ratio: 1;
          border: 1px solid rgba(232,184,76,.55);
          border-radius: 50%;
          color: var(--history-gold);
          font-size: 28px;
          font-family: "jerseyStyle", sans-serif;
          font-weight: 900;
          background: rgba(5, 20, 37, .45);
        }

        /* Statistics */

        .history-current-stats {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          margin-top: 15px;
          padding-top: 28px;
          border-top: 1px solid rgba(158,177,197,.18);
        }

        .history-stat {
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding: 5px 24px;
        }

        .history-stat + .history-stat {
          border-left: 1px solid rgba(158,177,197,.18);
        }

        .history-stat-number {
          color: white;
          font-size: clamp(30px, 4vw, 42px);
          font-weight: 900;
          letter-spacing: -.05em;
          line-height: 1;
          font-family: "sacrificeStyle", sans-serif;
        }

        .history-stat-plus {
          color: var(--history-gold);
        }

        .history-stat-label {
          color: var(--history-muted);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
          font-family: "sacrificeStyle", sans-serif;
        }

        /* Timeline section */

        .history-timeline-section {
          padding: 76px 0 100px;
        }

        .history-section-head {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          margin-bottom: 30px;
        }

        .history-section-head p {
          margin: 0 0 9px;
          color: var(--history-gold);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .24em;
          text-transform: uppercase;
        }

        .history-section-head h2 {
          margin: 0;
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 850;
          letter-spacing: -.04em;
        }

        .history-range {
          color: var(--history-muted);
          font-size: 12px;
          letter-spacing: .12em;
          white-space: nowrap;
        }

        /* Timeline track - fixed */

        .history-track-wrap {
          position: relative;
          width: 100%;
          min-width: 0;
        }

        .history-track-wrap::before {
          content: "";
          position: absolute;
          top: 26px;
          left: 8px;
          right: 8px;
          height: 1px;
          background: linear-gradient(
            90deg,
            var(--history-cyan),
            rgba(232,184,76,.55)
          );
          pointer-events: none;
        }

        .history-track {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 28px;
          width: 100%;
          min-width: 0;
          overflow-x: auto;
          overflow-y: hidden;
          padding: 0 2px 18px;
          margin: 0;
          scroll-snap-type: x mandatory;
          scroll-padding-left: 2px;
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: #31516d transparent;
          -webkit-overflow-scrolling: touch;
        }

        .history-year {
          position: relative;
          display: flex;
          flex: 0 0 190px;
          min-width: 190px;
          flex-direction: column;
          align-items: center;
          min-height: 218px;
          padding: 0 10px 18px;
          text-align: center;
          scroll-snap-align: start;
        }

        .history-node {
          position: relative;
          z-index: 1;
          width: 13px;
          height: 13px;
          flex: 0 0 13px;
          margin: 20px 0 30px;
          border: 3px solid var(--history-bg);
          border-radius: 50%;
          background: var(--history-cyan);
          box-shadow:
            0 0 0 1px rgba(18,199,217,.65),
            0 0 17px rgba(18,199,217,.25);
        }

        .history-year-logo {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 168px;
          height: 150px;
          flex: 0 0 150px;
          padding: 12px;
          margin-bottom: 12px;
          overflow: hidden;
          border: 1px solid rgba(133, 166, 193, .2);
          border-radius: 20px;
          background: linear-gradient(
            145deg,
            rgba(18, 48, 77, .95),
            rgba(8, 27, 47, .95)
          );
          transition: transform .35s ease, border-color .35s ease, background .35s ease;
        }

        .history-year-logo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          flex-shrink: 0;
        }

        .history-year:hover .history-year-logo {
          transform: translateY(-5px);
          border-color: rgba(18,199,217,.65);
          background: #102d4a;
        }

        .history-year-name {
          margin: 0;
          color: var(--history-text);
          font-size: 15px;
          font-weight: 850;
          letter-spacing: .02em;
        }

        .history-year.current .history-node {
          background: var(--history-gold);
          box-shadow:
            0 0 0 1px rgba(232,184,76,.8),
            0 0 18px rgba(232,184,76,.35);
        }

        .history-year.current .history-year-logo {
          border-color: rgba(232,184,76,.65);
          box-shadow: 0 10px 28px rgba(0,0,0,.18);
        }

        .history-year.current .history-year-name {
          color: var(--history-gold);
        }

        .history-endnote {
          margin: 16px 0 0;
          color: var(--history-muted);
          font-size: 12px;
          line-height: 1.7;
        }

        /* Mobile responsive */

        @media (max-width: 700px) {
          .history-shell {
            width: min(100% - 32px, 1180px);
          }

          .history-hero {
            padding: 68px 0 54px;
          }

          .history-current {
            grid-template-columns: 1fr;
            gap: 12px;
            padding: 28px 22px;
          }

          .history-current-logo {
            min-height: 155px;
          }

          .history-current-logo img {
            height: 130px;
            max-width: 220px;
          }

          .history-current-stats {
            margin-top: 10px;
            padding-top: 22px;
          }

          .history-stat {
            padding: 5px 10px;
          }

          .history-stat-number {
            font-size: 29px;
          }

          .history-stat-label {
            font-size: 9px;
            letter-spacing: .05em;
          }

          .history-current::after {
            font-size: 180px;
          }

          .history-section-head {
            align-items: start;
            flex-direction: column;
          }

          .history-timeline-section {
            padding: 56px 0 72px;
          }

          .history-track {
            gap: 18px;
          }

          .history-year {
            flex: 0 0 165px;
            min-width: 165px;
          }

          .history-year-logo {
            width: 150px;
            height: 140px;
            flex-basis: 140px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .history-year-logo {
            transition: none;
          }

          .history-track {
            scroll-behavior: auto;
          }
        }
      `}</style>

      {/* Hero Section */}

      <section className="history-hero">
        <div className="history-shell">
          <p className="history-kicker">
            SSUET · A legacy in motion
          </p>

          <h1 className="history-title">
            THE JOURNEY
            <span>OF SMEC.</span>
          </h1>

          <p className="history-intro">
            From 2016 to 2027, a journey shaped by ideas, teamwork,
            innovation and the spirit of competition.
          </p>

          {/* Current Edition */}

          <div className="history-current">
            <div className="history-current-copy">
              <span className="history-current-label">
                <span className="current-dot"></span>
                THE LATEST CHAPTER · 2027
              </span>

              <h2>
                SMEC <span>'27</span>
              </h2>

              <p className="history-current-tagline">
                Speed. Mind. Execution.
              </p>

              <p className="history-current-description">
                A legacy of innovation, competition and collaboration.
                A new chapter bringing together bright minds to create,
                compete and push boundaries.
              </p>

              <div className="history-current-meta">
                <span>Since 2016</span>
                <span className="meta-divider"></span>
                <span>SSUET · Karachi</span>
              </div>
            </div>

            <div className="history-current-logo">
              <div className="history-logo-glow"></div>

              <img
                src={currentSmecEdition.logo}
                alt={`${currentSmecEdition.name} logo`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.nextElementSibling.style.display = "grid";
                }}
              />

              <div
                className="history-logo-fallback"
                style={{ display: "none" }}
              >
                SMEC '27
              </div>

              <span className="history-logo-caption">
                SPEED · MIND · EXECUTION
              </span>
            </div>

            {/* Statistics */}

            <div className="history-current-stats">
              <div className="history-stat">
                <span className="history-stat-number">40</span>
                <span className="history-stat-label">Competitions</span>
              </div>

              <div className="history-stat">
                <span className="history-stat-number">
                  330 <span className="history-stat-plus">+</span>
                </span>
                <span className="history-stat-label">Team Members</span>
              </div>

              <div className="history-stat">
                <span className="history-stat-number">
                  34 <span className="history-stat-plus">+</span>
                </span>
                <span className="history-stat-label">Sponsors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}

      <section className="history-timeline-section">
        <div className="history-shell">
          <div className="history-section-head">
            <div>
              <p>One journey · Many editions</p>
              <h2>Through the years</h2>
            </div>

            <span className="history-range">
              2016 — 2027
            </span>
          </div>

          <div className="history-track-wrap">
            <div className="history-track">
              {smecHistory.map((edition) => (
                <article
                  className={`history-year ${edition.current ? "current" : ""}`}
                  key={edition.year}
                >
                  <span
                    className="history-node"
                    aria-hidden="true"
                  />

                  <div className="history-year-logo">
                    <img
                      src={edition.logo}
                      alt={`${edition.name} logo`}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.parentElement.textContent = edition.name;
                        event.currentTarget.parentElement.style.color = "#e8b84c";
                        event.currentTarget.parentElement.style.fontWeight = "900";
                      }}
                    />
                  </div>

                  <h3 className="history-year-name">
                    {edition.name}
                  </h3>
                </article>
              ))}
            </div>
          </div>

          <p className="history-endnote">
            Scroll horizontally to explore every edition from SMEC '16 to SMEC '27.
          </p>
        </div>
      </section>
    </main>
  );
}
