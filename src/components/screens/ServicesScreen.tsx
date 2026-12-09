import React from 'react';

interface ServicesScreenProps {
  isActive: boolean;
  onNavigate: (screenId: string) => void;
  onSelectService: (serviceName: string) => void;
}

export const ServicesScreen: React.FC<ServicesScreenProps> = ({
  isActive,
}) => {
  const services = [
    {
      id: 'business',
      title: 'Business Website',
      icon: 'bx-globe',
      badge: 'BUSINESS',
      tag: 'From $590 USD · 7–10 days',
      description: 'A fast, professional website for a business — home, about, services, photos and WhatsApp enquiries in one place.',
      bestFor: 'Salons, cafes, clinics, shops, service businesses',
      whatsappUrl: 'https://wa.me/94788470610?text=Hello%20Ravana%20Tech%2C%20I%20want%20a%20Business%20Website.',
    },
    {
      id: 'landing',
      title: 'Landing Page',
      icon: 'bx-rocket',
      badge: 'CAMPAIGN',
      tag: 'From $390 USD · 5–7 days',
      description: 'A single fast page for one offer, one campaign or one service — built to turn visitors into WhatsApp enquiries.',
      bestFor: 'Ads, promotions, one service, one offer',
      whatsappUrl: 'https://wa.me/94788470610?text=Hello%20Ravana%20Tech%2C%20I%20want%20a%20Landing%20Page.',
    },
    {
      id: 'portfolio',
      title: 'Portfolio Website',
      icon: 'bx-id-card',
      badge: 'PERSONAL',
      tag: 'Ask us for a quote',
      description: 'A clean personal portfolio website — work, photos and contact in one place.',
      bestFor: 'Freelancers, photographers, designers, trainers',
      whatsappUrl: 'https://wa.me/94788470610?text=Hello%20Ravana%20Tech%2C%20I%20want%20a%20Portfolio%20Website.',
    },
    {
      id: 'redesign',
      title: 'Website Redesign',
      icon: 'bx-refresh',
      badge: 'UPGRADE',
      tag: 'From $490 USD · 5–10 days',
      description: 'Turn an old, slow website into a fast, modern one — same business, better look, better speed, no content lost.',
      bestFor: 'Businesses with an old or slow website',
      whatsappUrl: 'https://wa.me/94788470610?text=Hello%20Ravana%20Tech%2C%20I%20want%20a%20Website%20Redesign.',
    },
    {
      id: 'care',
      title: 'Website Care & Updates',
      icon: 'bx-shield-quarter',
      badge: 'MONTHLY',
      tag: 'From $49 USD / month · Monthly',
      description: 'Monthly updates, small changes, backups and support for a website we built.',
      bestFor: 'Any business that wants its site kept up to date',
      whatsappUrl: 'https://wa.me/94788470610?text=Hello%20Ravana%20Tech%2C%20I%20want%20Website%20Care%20%26%20Updates.',
    },
    {
      id: 'catalogue',
      title: 'Menu / Catalogue Website',
      icon: 'bx-book-open',
      badge: 'CATALOGUE',
      tag: 'Ask us for a quote',
      description: 'A simple menu or catalogue website — menu / services list, photos and WhatsApp orders. No payment checkout, no booking system.',
      bestFor: 'Cafes, bakeries, salons, small shops',
      whatsappUrl: 'https://wa.me/94788470610?text=Hello%20Ravana%20Tech%2C%20I%20want%20a%20Menu%20%2F%20Catalogue%20Website.',
    },
  ];

  return (
    <section
      className={`systems section deck-screen ${isActive ? 'deck-screen-active' : ''}`}
      id="systems"
      data-screen-index="2"
      data-screen-id="systems"
      data-route="/systems"
      data-title="SERVICES // RAVANA TECH | Web Development Studio"
    >
      <div className="systems__container bd-grid">
        <div className="section-header">
          <h2 className="section-title">WEB DEVELOPMENT SERVICES</h2>
        </div>

        <div className="systems__grid">
          {services.map((svc) => (
            <div key={svc.id} className="system-card hud-panel">
              <span className="hud-corner hud-corner-tl" />
              <span className="hud-corner hud-corner-tr" />
              <span className="hud-corner hud-corner-bl" />
              <span className="hud-corner hud-corner-br" />

              <div className="system-card__header">
                <div className="system-card__icon-wrap">
                  <i className={`bx ${svc.icon}`} />
                </div>
                <div className="system-card__meta">
                  <span className="system-card__badge">{svc.badge}</span>
                  <span className="system-card__tag">{svc.tag}</span>
                </div>
              </div>

              <h3 className="system-card__title">{svc.title}</h3>
              <p className="system-card__description">{svc.description}</p>
              <p className="system__best-for">Best for: {svc.bestFor}</p>

              <div className="system-card__footer">
                <a
                  href={svc.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button--whatsapp-primary system-card__btn"
                >
                  <i className="bx bxl-whatsapp" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="services-price-note">
          Final price is a written estimate after we check your requirement on WhatsApp — number of pages, photos / content ready or not, and deadline.
        </p>
      </div>
    </section>
  );
};
