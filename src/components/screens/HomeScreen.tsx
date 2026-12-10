import React from 'react';

interface HomeScreenProps {
  isActive: boolean;
  onNavigate: (screenId: string) => void;
  projectCount: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ isActive, onNavigate, projectCount }) => {
  return (
    <section
      className={`home section deck-screen ${isActive ? 'deck-screen-active' : ''}`}
      id="home"
      data-screen-index="0"
      data-screen-id="home"
      data-route="/"
      data-title="RAVANA TECH — Simple, Fast, Professional Websites"
    >
      <div className="home__container bd-grid">
        <div className="home__data">
          <h1 className="home__brand-title">
            RAVANA<br />
            <span className="gold-text">TECH</span>
          </h1>

          <div className="home__specialties">
            SIMPLE · FAST · PROFESSIONAL WEBSITES
          </div>

          <p className="home__description">
            Simple, fast, professional websites for small businesses — built from scratch in 7–10 days. Get our free website blueprint and a clear written estimate in USD on WhatsApp.
          </p>

          <div className="home__cta-group">
            <button
              type="button"
              onClick={() => onNavigate('systems')}
              className="button"
            >
              <i className="bx bx-layer" />
              EXPLORE SERVICES
            </button>
            <a
              href="https://wa.me/94788470610?text=Hello%20Ravana%20Tech%2C%20I%20would%20like%20to%20start%20a%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="button button-outline"
              id="home-cta-whatsapp"
              style={{ borderColor: '#25D366', color: '#25D366' }}
            >
              <i className="bx bxl-whatsapp" />
              START YOUR PROJECT
            </a>
          </div>

          <div className="home__social">
            <a
              href="https://www.facebook.com/RavanaTechOfficial"
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-icon"
              title="Facebook"
              aria-label="Facebook"
            >
              <i className="bx bxl-facebook" />
            </a>
            <a
              href="https://instagram.com/ravanatechofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-icon"
              title="Instagram"
              aria-label="Instagram"
            >
              <i className="bx bxl-instagram" />
            </a>
            <a
              href="https://x.com/ravanatec"
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-icon"
              title="X (@ravanatec)"
              aria-label="X (@ravanatec)"
            >
              <i className="bx bxl-twitter" />
            </a>
            <a
              href="https://github.com/ravanatech-official"
              target="_blank"
              rel="noopener noreferrer"
              className="home__social-icon"
              title="GitHub"
              aria-label="GitHub"
            >
              <i className="bx bxl-github" />
            </a>
          </div>

          {/* Quick Stats Badges */}
          <div className="home__stats-row" style={{ marginTop: '2rem', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <div className="hud-stat-chip">
              <span className="hud-stat-chip__val">7–10D</span>
              <span className="hud-stat-chip__lbl">DELIVERY WINDOW</span>
            </div>
            <div className="hud-stat-chip">
              <span className="hud-stat-chip__val">{projectCount > 0 ? `${projectCount}` : '50'}</span>
              <span className="hud-stat-chip__lbl">CONCEPTUAL DEMOS</span>
            </div>
            <div className="hud-stat-chip">
              <span className="hud-stat-chip__val">100%</span>
              <span className="hud-stat-chip__lbl">CODE &amp; IP OWNERSHIP</span>
            </div>
          </div>
        </div>

        {/* JARVIS HUD CIRCULAR PROFILE CORE */}
        <div className="home__hud-core">
          <div className="hud-radar-ring" />
          <div className="hud-radar-ring-2" />
          <div className="hud-radar-ring-3" />

          <div className="hud-circle-container">
            <div className="hud-circle-outer-glow" />
            <div className="hud-circle-ring-dashed" />

            <div className="hud-circle-image-wrap">
              <picture>
                <source srcSet="/assets/img/image_01_opt.webp" type="image/webp" />
                <img
                  src="/assets/img/image_01_1791448896391.jpg"
                  alt="Ravana Tech Founder Shanthapriya Silva"
                  className="hud-circle-img"
                  width={340}
                  height={340}
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.src.includes('Avatar1.jpg')) {
                      target.src = '/Avatar1.jpg';
                    }
                  }}
                />
              </picture>
              <div className="hud-circle-scan-beam" />
            </div>
          </div>

          <div className="hud-circle-footer-badge">
            <span>SHANTHAPRIYA SILVA</span>
            <span className="hud-badge-role">FOUNDER, RAVANA TECH</span>
          </div>
        </div>
      </div>
    </section>
  );
};
