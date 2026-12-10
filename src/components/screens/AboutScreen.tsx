import React from 'react';

interface AboutScreenProps {
  isActive: boolean;
  onNavigate: (screenId: string) => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ isActive, onNavigate }) => {
  return (
    <section
      className={`about section deck-screen ${isActive ? 'deck-screen-active' : ''}`}
      id="about"
      data-screen-index="1"
      data-screen-id="about"
      data-route="/about"
      data-title="ABOUT // RAVANA TECH | Simple, Fast, Professional Websites"
    >
      <div className="about__container bd-grid">
        <div className="about__img-wrap">
          <picture>
            <source srcSet="/assets/img/image_01_opt.webp" type="image/webp" />
            <img
              src="/assets/img/image_01_1791448896391.jpg"
              alt="Shanthapriya Silva - Founder, Ravana Tech"
              className="about__img"
              width={420}
              height={420}
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes('Avatar1.jpg')) {
                  target.src = '/Avatar1.jpg';
                }
              }}
            />
          </picture>
          <div className="about__img-overlay-hud">
            <span className="hud-tag">FOUNDER, RAVANA TECH</span>
            <span className="hud-code">SHANTHAPRIYA SILVA</span>
          </div>
        </div>

        <div className="about__data">
          <span className="section-subtitle">FOUNDER // SHANTHAPRIYA SILVA (2025–PRESENT)</span>
          <h2 className="section-title">SIMPLE, FAST, PROFESSIONAL WEBSITES FOR SMALL BUSINESSES</h2>

          <p className="about__description">
            Led by Founder Shanthapriya Silva, Ravana Tech combines ~20 years of hands-on operations and document-control discipline with 10+ years of Microsoft Office experience to build clean, fast, dependable websites for small businesses — typically delivered in 7–10 days with full ownership and direct WhatsApp communication.
          </p>

          {/* Core Pillars Grid */}
          <div className="about__pillars-grid">
            <div className="pillar-card hud-panel">
              <span className="pillar-num">7–10D</span>
              <h4>DELIVERY WINDOW</h4>
              <p>Standard websites designed, structured, and launched in 7–10 days with a clear written estimate first.</p>
            </div>

            <div className="pillar-card hud-panel">
              <span className="pillar-num">~20 YRS</span>
              <h4>OPERATIONS &amp; DOC CONTROL</h4>
              <p>Organized workflows, clean file structure, and careful attention to detail carried into every build.</p>
            </div>

            <div className="pillar-card hud-panel">
              <span className="pillar-num">10+ YRS</span>
              <h4>MICROSOFT OFFICE</h4>
              <p>Practical experience turning spreadsheets, text, and business records into clear, customer-friendly pages.</p>
            </div>

            <div className="pillar-card hud-panel">
              <span className="pillar-num">100%</span>
              <h4>SOURCE CODE &amp; IP OWNERSHIP</h4>
              <p>You keep full ownership of your website files, domain setup, and WhatsApp lead flow with zero lock-in.</p>
            </div>
          </div>

          <div className="about__cta-row" style={{ marginTop: '1.75rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="button"
            >
              <i className="bx bx-conversation" />
              START YOUR PROJECT
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="button button-outline"
            >
              <i className="bx bx-grid-alt" />
              VIEW CONCEPTUAL DEMOS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
