
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Building Digital <span className="gradient-text">Experiences</span></h1>
        <p>I'm a full-stack developer dedicated to crafting beautiful, high-performance web applications.</p>
        <div className="hero-btns">
          <button className="btn-primary">View Projects</button>
          <button className="btn-secondary">Let's Talk</button>
        </div>
      </div>
      <style>{`
        .hero {
          height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 1rem;
        }
        .hero-content h1 {
          font-size: 5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          max-width: 800px;
        }
        .gradient-text {
          background: linear-gradient(to right, var(--primary-color), var(--accent-color));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-content p {
          font-size: 1.25rem;
          color: var(--secondary-color);
          max-width: 600px;
          margin: 0 auto 2.5rem;
        }
        .hero-btns {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
        }
        .btn-primary {
          padding: 0.8rem 2rem;
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .btn-secondary {
          padding: 0.8rem 2rem;
          background: transparent;
          border: 1px solid var(--primary-color);
          color: var(--primary-color);
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .hero-content h1 { font-size: 3rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
