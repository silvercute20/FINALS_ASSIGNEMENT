
const Features = () => {
  const features = [
    { title: "Performance", desc: "Optimized for speed and SEO from day one.", icon: "⚡" },
    { title: "Design", desc: "Pixel perfect layouts tailored to your brand.", icon: "🎨" },
    { title: "Security", desc: "Built with the latest security standards in mind.", icon: "🔒" }
  ];

  return (
    <section className="features">
      <div className="section-header">
        <h2>Expertise</h2>
        <p>Turning complex problems into elegant solutions.</p>
      </div>
      <div className="features-grid">
        {features.map((f, i) => (
          <div key={i} className="feature-card glass">
            <span className="icon">{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
      <style>{`
        .features {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .section-header h2 { font-size: 3rem; margin-bottom: 1rem; }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .feature-card {
          padding: 2.5rem;
          border-radius: 16px;
          transition: transform 0.3s;
        }
        .feature-card:hover { transform: translateY(-10px); }
        .feature-card .icon { font-size: 2.5rem; margin-bottom: 1.5rem; display: block; }
        .feature-card h3 { font-size: 1.5rem; margin-bottom: 1rem; }
        .feature-card p { color: var(--secondary-color); line-height: 1.6; }
      `}</style>
    </section>
  );
};

export default Features;
