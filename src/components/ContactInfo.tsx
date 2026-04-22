const ContactInfo = () => {
  return (
    <section className="contact-info-refined">
      <div className="section-header">
        <h2 className="display-medium">Get In <span className="gradient-text">Touch</span></h2>
        <p className="subtitle">I’m open to collaborating on projects, ideas, and creative opportunities.</p>
      </div>
      <div className="info-cards-staggered">
        <div className="info-card-premium glass">
          <span className="info-icon">📧</span>
          <div className="info-content">
            <h4>Email</h4>
            <p>hello@biankey.studio</p>
          </div>
        </div>
        <div className="info-card-premium glass staggered">
          <span className="info-icon">📍</span>
          <div className="info-content">
            <h4>Location</h4>
            <p>Here at South</p>
          </div>
        </div>
      </div>
      <style>{`
        .contact-info-refined { text-align: left; }
        .display-medium { font-size: 3.5rem; margin-bottom: 1.5rem; }
        .subtitle { font-size: 1.2rem; color: var(--secondary-color); margin-bottom: 4rem; max-width: 450px; }
        .info-cards-staggered { display: flex; flex-direction: column; gap: 2rem; }
        .info-card-premium {
          padding: 2.5rem;
          border-radius: 32px;
          display: flex;
          align-items: center;
          gap: 2rem;
          transition: transform 0.3s;
          max-width: 400px;
        }
        .info-card-premium.staggered { margin-left: 3rem; }
        .info-icon { font-size: 2.5rem; }
        .info-content h4 { font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--secondary-color); margin-bottom: 0.5rem; }
        .info-content p { font-size: 1.25rem; font-weight: 600; }
        @media (max-width: 768px) {
          .info-card-premium.staggered { margin-left: 0; }
        }
      `}</style>
    </section>
  );
};

export default ContactInfo;
