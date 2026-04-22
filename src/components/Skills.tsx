const Skills = () => {
  const skills = [
    "JavaScript", "TypeScript", "React", "Node.js", 
    "Python", "SQL", "Tailwind CSS", "Framer Motion"
  ];

  return (
    <section className="skills section-spacing">
      <div className="section-header asymmetric-item" style={{ textAlign: 'center' }}>
        <h2 className="display-medium">Technical Arsenal</h2>
        <p className="subtitle">A specialized set of tools for high-end digital products.</p>
      </div>
      <div className="skills-grid staggered-grid">
        {skills.map((s, i) => (
          <div key={i} className="skill-card glass">
            <span className="skill-name">{s}</span>
          </div>
        ))}
      </div>
      <style>{`
        .skills { max-width: 1000px; margin: 0 auto; }
        .subtitle { font-size: 1.1rem; color: var(--secondary-color); margin-bottom: 5rem; }
        .skill-card {
          padding: 2.5rem;
          border-radius: 24px;
          text-align: center;
          transition: border-color 0.3s;
        }
        .skill-card:hover { border-color: var(--primary-color); }
        .skill-name { font-size: 1.5rem; font-weight: 700; color: var(--text-color); }
      `}</style>
    </section>
  );
};

export default Skills;
