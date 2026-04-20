
const RecentWork = () => {
  const projects = [
    { name: "FinTech Dashboard", category: "React / Node.js" },
    { name: "E-Commerce App", category: "Next.js / Shopify" },
    { name: "SaaS Platform", category: "TypeScript / TRPC" }
  ];

  return (
    <section className="recent-work">
      <div className="section-header">
        <h2>Recent Work</h2>
        <p>A selection of recent projects I've built.</p>
      </div>
      <div className="work-grid">
        {projects.map((p, i) => (
          <div key={i} className="work-item">
            <div className="work-image glass"></div>
            <div className="work-info">
              <h3>{p.name}</h3>
              <span>{p.category}</span>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .recent-work {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .work-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 3rem;
        }
        .work-image {
          height: 300px;
          border-radius: 20px;
          margin-bottom: 1.5rem;
        }
        .work-info h3 { font-size: 1.25rem; margin-bottom: 0.25rem; }
        .work-info span { color: var(--primary-color); font-size: 0.9rem; font-weight: 500; }
      `}</style>
    </section>
  );
};

export default RecentWork;
