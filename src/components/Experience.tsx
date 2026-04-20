
const Experience = () => {
  const history = [
    { role: "Senior Developer", company: "TechCorp", period: "2022 - Present" },
    { role: "Full Stack Engineer", company: "StartUp Inc", period: "2020 - 2022" },
    { role: "Junior Developer", company: "WebStudio", period: "2018 - 2020" }
  ];

  return (
    <section className="experience glass">
      <div className="section-header">
        <h2>Professional Journey</h2>
      </div>
      <div className="timeline">
        {history.map((h, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>{h.role}</h3>
              <p className="company">{h.company}</p>
              <span className="period">{h.period}</span>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .experience {
          padding: 4rem;
          max-width: 1000px;
          margin: 4rem auto;
          border-radius: 32px;
        }
        .timeline {
          border-left: 2px solid var(--primary-color);
          margin-left: 20px;
          padding-left: 40px;
        }
        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
        }
        .timeline-dot {
          position: absolute;
          left: -49px;
          top: 0;
          width: 16px;
          height: 16px;
          background: var(--primary-color);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--primary-color);
        }
        .timeline-content h3 { margin: 0 0 0.25rem; font-size: 1.25rem; }
        .timeline-content .company { font-weight: 500; color: var(--primary-color); margin-bottom: 0.25rem; }
        .timeline-content .period { font-size: 0.85rem; color: var(--secondary-color); }
      `}</style>
    </section>
  );
};

export default Experience;
