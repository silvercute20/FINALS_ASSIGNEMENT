
const Experience = () => {
  const history = [
    { role: "Senior Developer", company: "Figma", period: "2022 - Present" },
    { role: "Frontend Developer", company: "Figma", period: "2020 - 2022" },
    { role: "Junior Graphic Designer", company: "Canva", period: "2018 - 2020" }
  ];

  return (
    <section className="experience section-spacing">
      <div className="section-header asymmetric-item">
        <h2 className="display-medium">Journey</h2>
        <p className="subtitle">Defining careers through creativity and precision.</p>
      </div>
      <div className="timeline-container">
        {history.map((h, i) => (
          <div key={i} className="timeline-row">
            <div className="time-period">{h.period}</div>
            <div className="timeline-marker">
              <div className="marker-dot"></div>
              <div className="marker-line"></div>
            </div>
            <div className="job-details glass">
              <h3>{h.role}</h3>
              <p className="company">{h.company}</p>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .experience { max-width: 1200px; margin: 0 auto; }
        .subtitle { font-size: 1.25rem; color: var(--secondary-color); margin-bottom: 5rem; }
        .timeline-container { display: flex; flex-direction: column; gap: 0; }
        .timeline-row { display: grid; grid-template-columns: 150px 80px 1fr; align-items: start; }
        .time-period { padding-top: 2rem; font-weight: 600; color: var(--secondary-color); text-align: right; font-size: 0.9rem; }
        .timeline-marker { display: flex; flex-direction: column; align-items: center; height: 100%; position: relative; }
        .marker-dot { width: 12px; height: 12px; background: var(--primary-color); border-radius: 50%; margin-top: 2.25rem; z-index: 2; }
        .marker-line { width: 2px; flex-grow: 1; background: rgba(255, 255, 255, 0.1); margin: 0.5rem 0; }
        .timeline-row:last-child .marker-line { display: none; }
        .job-details { padding: 2rem 3rem; border-radius: 20px; margin-bottom: 3rem; transition: transform 0.3s; }
        .job-details:hover { transform: translateX(10px); }
        .job-details h3 { margin: 0 0 0.5rem; font-size: 1.5rem; }
        .company { color: var(--primary-color); font-weight: 600; }
        @media (max-width: 768px) {
          .timeline-row { grid-template-columns: 1fr; }
          .time-period { text-align: left; padding: 0; margin-bottom: 0.5rem; }
          .timeline-marker { display: none; }
          .job-details { margin-left: 0; }
        }
      `}</style>
    </section>
  );
};

export default Experience;
