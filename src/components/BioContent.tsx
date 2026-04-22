import mehh from "../assets/mehh.jpg";

const BioContent = () => {
  return (
    <section className="bio section-spacing">
      <div className="bio-container editorial-split">
        <div className="bio-text text-reveal">
          <h2 className="display-bold">
            Art <br />
            <span className="gradient-text">& Visuals</span>
          </h2>
          <p className="lead">
            A frontend developer born with a fondness for colors and beauty.
          </p>
          <div className="bio-editorial-body asymmetric-item">
            <p>
              Hi! I love to draw and paint, as well as visualize your website needs and scale designs at different levels.
            </p>
            <blockquote className="editorial-quote">
              "An artist doing great in the tech industry."
            </blockquote>
            <p>
              My journey started in 2018 when I decided to enter the tech world. Since then, I’ve worked with both startups and big companies to elevate my career and personality.
            </p>
          </div>
        </div>
        <div className="bio-visual staggered">
          <div className="bio-image-wrapper glass">
            <img src={mehh} alt="Profile" className="bio-img" />
          </div>
          <div className="decoration-badge glass">ARTIST</div>
        </div>
      </div>
      <style>{`
        .display-bold { font-size: clamp(3rem, 8vw, 6rem); margin-bottom: 2rem; }
        .lead { font-size: 1.8rem; font-weight: 700; margin-bottom: 4rem; line-height: 1.2; }
        .bio-editorial-body p { font-size: 1.1rem; color: var(--secondary-color); margin-bottom: 2rem; line-height: 1.8; }
        .editorial-quote {
          font-size: 2rem;
          font-family: serif;
          font-style: italic;
          color: var(--primary-color);
          margin: 3rem 0;
          padding-left: 2rem;
          border-left: 4px solid var(--primary-color);
        }
        .bio-image-wrapper {
          width: 85%;
          max-width: 400px;
          margin: 0 auto;
          border-radius: 40px;
          overflow: hidden;
          box-shadow: 0 40px 100px -20px rgba(0,0,0,0.4);
        }
        .bio-visual { position: relative; }
        .bio-img { width: 100%; height: auto; display: block; }
        .decoration-badge {
          position: absolute;
          bottom: 2rem;
          right: -1rem;
          padding: 1rem 2rem;
          border-radius: 99px;
          font-weight: 900;
          letter-spacing: 0.3em;
          font-size: 0.8rem;
          transform: rotate(90deg);
          transform-origin: bottom right;
        }
      `}</style>
    </section>
  );
};

export default BioContent;
