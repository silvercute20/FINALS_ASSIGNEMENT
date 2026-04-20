import React from 'react';

const MapSection = () => {
  return (
    <section className="map-placeholder glass">
      <div className="map-content">
        <p>Dynamic Map Integration Placeholder</p>
        <span>Locate my studio in Downtown San Francisco</span>
      </div>
      <style>{`
        .map-placeholder {
          height: 100%;
          min-height: 400px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--bg-color), var(--primary-color));
          opacity: 0.8;
          text-align: center;
          padding: 2rem;
        }
        .map-content p { font-weight: 700; font-size: 1.5rem; margin-bottom: 0.5rem; }
        .map-content span { color: var(--secondary-color); }
      `}</style>
    </section>
  );
};

export default MapSection;
