import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} My Portfolio. Built with React & Vite.</p>
        <div className="social-links">
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="#">Twitter</a>
        </div>
      </div>
      <style>{`
        .footer {
          padding: 4rem 2rem;
          text-align: center;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          margin-top: 6rem;
          color: var(--secondary-color);
          font-size: 0.9rem;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .social-links {
          margin-top: 1.5rem;
          display: flex;
          justify-content: center;
          gap: 2.5rem;
        }
        .social-links a {
          transition: color 0.2s;
        }
        .social-links a:hover {
          color: var(--primary-color);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
