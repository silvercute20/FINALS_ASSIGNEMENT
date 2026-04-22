import kss from "../assets/kss.jpg";
import one from "../assets/1.png";
import three from "../assets/3.png";

const RecentWork = () => {
  const projects = [
    { name: "Kicks on the South", category: "React / Node.js", image: kss },
    { name: "E-Commerce App", category: "Next.js / Shopify", image: one },
    { name: "Whispeed", category: "TypeScript / TRPC", image: three }
  ];

  return (
    <section className="recent-work section-spacing">
      <div className="section-header asymmetric-item">
        <h2 className="display-bold">Selected <span className="gradient-text">Works</span></h2>
        <p className="subtitle">Merging technical logic with visual storytelling.</p>
      </div>

      <div className="work-grid staggered-grid">
        {projects.map((p, i) => (
          <div key={i} className="work-item-premium text-reveal">
            <div className="work-image-container glass">
              <img src={p.image} alt={p.name} />
              <div className="work-overlay">
                <span className="view-project">VIEW PROJECT</span>
              </div>
            </div>
            <div className="work-metadata">
              <h3>{p.name}</h3>
              <span className="work-category">{p.category}</span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .recent-work { max-width: 1400px; margin: 0 auto; }
        .subtitle { font-size: 1.25rem; color: var(--secondary-color); margin-bottom: 6rem; }
        .work-item-premium { display: flex; flex-direction: column; gap: 2rem; cursor: pointer; }
        .work-image-container {
          aspect-ratio: 16/10;
          border-radius: 40px;
          overflow: hidden;
          position: relative;
        }
        .work-image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .work-item-premium:hover img { transform: scale(1.1); }
        .work-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s;
        }
        .work-item-premium:hover .work-overlay { opacity: 1; }
        .view-project {
          color: white;
          font-weight: 900;
          letter-spacing: 0.2em;
          font-size: 0.8rem;
          padding: 1rem 2rem;
          border: 1px solid white;
          border-radius: 99px;
          backdrop-filter: blur(5px);
        }
        .work-metadata h3 { font-size: 2rem; font-weight: 900; letter-spacing: -0.02em; margin-bottom: 0.5rem; }
        .work-category { color: var(--primary-color); font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; font-size: 0.8rem; }
      `}</style>
    </section>
  );
};

export default RecentWork;