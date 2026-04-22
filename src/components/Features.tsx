
const Features = () => {
  const features = [
    { title: "Performance", desc: "Fast, smooth, and effortlessly responsive.", icon: "💗" },
    { title: "Design", desc: "Soft, aesthetic, and beautifully crafted layouts.", icon: "🌸" },
    { title: "Experience", desc: "Fun, interactive, and made to feel delightful.", icon: "🎀" }
  ];

  return (
    <section className="features section-spacing">
      <div className="section-header asymmetric-item">
        <h2 className="display-medium">Expertise</h2>
        <p>Elevating ideas through simplicity and visual appeal.</p>
      </div>
      <div className="features-grid staggered-grid">
        {features.map((f, i) => (
          <div key={i} className="feature-card glass">
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
      <style>{`
        .features { padding: 8rem 2rem; }
        .display-medium { font-size: 3.5rem; margin-bottom: 1.5rem; }
        .section-header p { font-size: 1.25rem; color: var(--secondary-color); margin-bottom: 4rem; }
        .feature-card {
          padding: 3rem;
          border-radius: 32px;
          transition: transform 0.3s;
        }
        .feature-card:hover { transform: translateY(-10px); }
        .feature-icon { font-size: 3rem; margin-bottom: 2rem; }
        .feature-card h3 { font-size: 1.5rem; margin-bottom: 1rem; }
        .feature-card p { color: var(--secondary-color); line-height: 1.6; }
      `}</style>
    </section>
  );
};

export default Features;
