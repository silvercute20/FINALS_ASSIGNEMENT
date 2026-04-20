
const ContactInfo = () => {
  return (
    <section className="contact-info">
      <div className="section-header">
        <h2>Get In <span className="gradient-text">Touch</span></h2>
        <p>I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
      </div>
      <div className="info-cards">
        <div className="info-card">
          <span className="icon">📧</span>
          <div>
            <h4>Email</h4>
            <p>hello@myportfolio.com</p>
          </div>
        </div>
        <div className="info-card">
          <span className="icon">📍</span>
          <div>
            <h4>Location</h4>
            <p>San Francisco, CA</p>
          </div>
        </div>
      </div>
      <style>{`
        .contact-info {
          padding: 4rem 2rem;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        .info-cards {
          display: flex;
          justify-content: center;
          gap: 3rem;
          margin-top: 3rem;
        }
        .info-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          text-align: left;
        }
        .info-card .icon { font-size: 2rem; }
        .info-card h4 { margin: 0; font-size: 1.1rem; }
        .info-card p { margin: 0; color: var(--secondary-color); }
      `}</style>
    </section>
  );
};

export default ContactInfo;
