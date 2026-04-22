
import ThemeGraphic from './ThemeGraphic';

const Hero = () => {
  return (
    <section className="hero section-spacing">
      <ThemeGraphic />
      <div className="hero-grid editorial-split">
        <div className="hero-text text-reveal">
          <h1 className="display-bold">
            <span className="text-line">Where Ideas</span>
            <span className="text-line gradient-text">Turn Into</span>
            <span className="text-line">Digital Beauty</span>
          </h1>
          <p className="hero-subtitle">
            I’m a frontend developer dedicated to crafting beautiful and high-performance web experiences.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">View Projects</button>
            <button className="btn-secondary">Let's Talk</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-box glass asymmetric-item">
            <div className="visual-accent"></div>
          </div>
        </div>
      </div>
      <style>{`
        .hero { position: relative; }
        .display-bold {
          font-size: clamp(4rem, 10vw, 7rem);
          display: flex;
          flex-direction: column;
          margin-bottom: 2rem;
        }
        .text-line { display: block; }
        .text-line:nth-child(2) { padding-left: 20%; }
        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--secondary-color);
          margin-bottom: 4rem;
          max-width: 500px;
          line-height: 1.4;
        }
        .hero-actions { display: flex; gap: 2rem; }
        .visual-box {
          aspect-ratio: 1;
          background: rgba(255,255,255,0.03);
          border-radius: 50% 50% 50% 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .visual-accent {
          width: 60%;
          height: 60%;
          background: var(--primary-color);
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.6;
          animation: pulse 8s infinite alternate;
        }
        @keyframes pulse {
          from { transform: scale(1); opacity: 0.4; }
          to { transform: scale(1.2); opacity: 0.8; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
