
const Skills = () => {
  const skills = [
    "JavaScript", "TypeScript", "React", "Node.js", 
    "Python", "SQL", "Tailwind CSS", "Framer Motion"
  ];

  return (
    <section className="skills">
      <div className="section-header">
        <h2>Technical Arsenal</h2>
      </div>
      <div className="skills-cloud">
        {skills.map((s, i) => (
          <div key={i} className="skill-tag glass">
            {s}
          </div>
        ))}
      </div>
      <style>{`
        .skills {
          padding: 6rem 2rem;
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        }
        .skills-cloud {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .skill-tag {
          padding: 1rem 2rem;
          border-radius: 99px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s;
          cursor: default;
        }
        .skill-tag:hover {
          background: var(--primary-color);
          color: white;
          transform: scale(1.1);
        }
      `}</style>
    </section>
  );
};

export default Skills;
