
const BioContent = () => {
  return (
    <section className="bio">
      <div className="bio-container">
        <div className="bio-image glass">
          {/* Placeholder for Profile Image */}
        </div>
        <div className="bio-text">
          <h2>Passionate about <span className="gradient-text">Design & Code</span></h2>
          <p>
            Hello! I'm a software engineer with a deep love for building products that matter. 
            With over 5 years of experience in the tech industry, I specialize in creating 
            responsive, user-centric web applications.
          </p>
          <p>
            My journey began in 2018 when I decided to shift my career towards technology. 
            Since then, I've worked with startups and large corporations, helping them 
            scale their digital presence.
          </p>
        </div>
      </div>
      <style>{`
        .bio {
          padding: 8rem 2rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        .bio-container {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 4rem;
          align-items: center;
        }
        .bio-image {
          aspect-ratio: 1;
          border-radius: 24px;
        }
        .bio-text h2 { font-size: 3rem; margin-bottom: 2rem; line-height: 1.2; }
        .bio-text p { font-size: 1.1rem; color: var(--secondary-color); margin-bottom: 1.5rem; line-height: 1.7; }
        @media (max-width: 768px) {
          .bio-container { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default BioContent;
