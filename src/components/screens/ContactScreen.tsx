import React, { useState } from 'react';
import { postInquiry } from '../../lib/inquiry.ts';

interface ContactScreenProps {
  isActive: boolean;
  selectedService: string;
  onNavigate: (screenId: string) => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({
  isActive,
  selectedService,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(selectedService || 'Business Website');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | '';
    msg: string;
    leadId?: string;
  }>({ type: '', msg: '' });

  React.useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback({
        type: 'error',
        msg: 'Please fill out all required fields (Name, Email, and Message).',
      });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: '', msg: '' });

    try {
      const leadId = await postInquiry({
        name: name.trim(),
        email: email.trim(),
        service: service.trim(),
        message: message.trim(),
      });

      setFeedback({
        type: 'success',
        msg: `Thank you, ${name.trim()}! Your inquiry for ${service} has been received. We will review your requirements and reply with a written estimate on WhatsApp.`,
        leadId,
      });

      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setFeedback({
        type: 'error',
        msg: 'We could not confirm delivery right now. Your message is still here — please try again or chat directly on WhatsApp (+94 78 847 0610).',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const waText = encodeURIComponent(
    `Hello Ravana Tech! I would like to discuss a website project.\n\nService: ${service}\nMessage: ${message || 'I would like to request a written estimate in USD.'}`
  );
  const waUrl = `https://wa.me/94788470610?text=${waText}`;

  return (
    <section
      className={`contact section deck-screen ${isActive ? 'deck-screen-active' : ''}`}
      id="contact"
      data-screen-index="4"
      data-screen-id="contact"
      data-route="/contact"
      data-title="START YOUR PROJECT // RAVANA TECH"
    >
      <div className="contact__container bd-grid">
        <div className="contact__info">
          <span className="section-subtitle">READY TO GROW YOUR BUSINESS?</span>
          <h2 className="section-title">START YOUR PROJECT</h2>

          <p className="contact__text">
            Chat with Shanthapriya directly on WhatsApp, send an email, or submit the form here and receive a clear written estimate in USD based on your requirements.
          </p>

          <div className="contact__items-list">
            <div className="contact__item hud-panel">
              <i className="bx bxl-whatsapp contact__icon" style={{ color: '#25D366' }} />
              <div>
                <h4>WHATSAPP DIRECT CHAT</h4>
                <p>+94 78 847 0610 (Chat with Shanthapriya directly)</p>
                <a
                  href="https://wa.me/94788470610"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>
            </div>

            <div className="contact__item hud-panel">
              <i className="bx bx-envelope contact__icon" />
              <div>
                <h4>DIRECT EMAIL INQUIRIES</h4>
                <p>info.ravanatech@gmail.com</p>
                <a href="mailto:info.ravanatech@gmail.com" className="contact__link">
                  Send Email &rarr;
                </a>
              </div>
            </div>

            <div className="contact__item hud-panel">
              <i className="bx bx-map contact__icon" />
              <div>
                <h4>JA-ELA, COLOMBO, SRI LANKA</h4>
                <p>6A, U.L.L. Perera Mawatha, Ja-Ela, Sri Lanka 11350</p>
                <span className="hud-code" style={{ fontSize: '0.75rem', color: 'var(--rt-gold)' }}>
                  DELIVERY WINDOW: 7–10 DAYS (WRITTEN USD ESTIMATE)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact__form-wrap hud-panel">
          <span className="hud-corner hud-corner-tl" />
          <span className="hud-corner hud-corner-tr" />
          <span className="hud-corner hud-corner-bl" />
          <span className="hud-corner hud-corner-br" />

          <h3 className="contact__form-title">PROJECT INQUIRY FORM</h3>
          <p className="contact__form-sub">Share your requirements for a written estimate on WhatsApp.</p>

          <form onSubmit={handleSubmit} className="contact__form" id="contact-form">
            <div className="form__group">
              <label htmlFor="sender-name">YOUR FULL NAME *</label>
              <input
                type="text"
                id="sender-name"
                name="name"
                required
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form__group">
              <label htmlFor="sender-email">WORK OR PERSONAL EMAIL *</label>
              <input
                type="email"
                id="sender-email"
                name="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form__group">
              <label htmlFor="sender-system">WHAT DO YOU WANT TO BUILD?</label>
              <select
                id="sender-system"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="Business Website">Business Website</option>
                <option value="Landing Page">Landing Page</option>
                <option value="Portfolio Website">Portfolio Website</option>
                <option value="Website Redesign">Website Redesign</option>
                <option value="Website Care & Updates">Website Care &amp; Updates</option>
                <option value="Menu / Catalogue Website">Menu / Catalogue Website</option>
                <option value="General Web Consultation">General Web Consultation</option>
              </select>
            </div>

            <div className="form__group">
              <label htmlFor="sender-message">PROJECT GOALS &amp; REQUIREMENTS *</label>
              <textarea
                id="sender-message"
                name="message"
                rows={4}
                required
                placeholder="Share your pages, whether photos/text are ready, or your current website link..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" disabled={submitting} className="button form__submit-btn">
              {submitting ? (
                <>
                  <i className="bx bx-loader-alt bx-spin" /> SENDING INQUIRY...
                </>
              ) : (
                <>
                  <i className="bx bx-send" /> REQUEST WRITTEN ESTIMATE
                </>
              )}
            </button>
          </form>

          {feedback.msg && (
            <div className={`form__status-msg ${feedback.type}`} style={{ marginTop: '1.25rem' }}>
              <div>{feedback.msg}</div>
              {feedback.leadId && (
                <div style={{ marginTop: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  REFERENCE: <span className="gold-text">#{feedback.leadId}</span>
                </div>
              )}
              <div style={{ marginTop: '0.75rem' }}>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.45rem 0.85rem',
                    background: '#25D366',
                    borderRadius: '4px',
                    color: '#000',
                    fontWeight: 600,
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-hud)',
                    textDecoration: 'none',
                  }}
                >
                  <i className="bx bxl-whatsapp" style={{ fontSize: '1rem' }} /> CHAT WITH US ON WHATSAPP
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
