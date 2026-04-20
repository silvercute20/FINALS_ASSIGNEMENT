import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
      <Link to="/" className="back-home">Back to Home</Link>
      <style>{`
        .not-found {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 60vh;
          text-align: center;
        }
        .not-found h1 {
          font-size: 8rem;
          margin: 0;
          background: linear-gradient(to right, var(--primary-color), var(--accent-color));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .back-home {
          margin-top: 2rem;
          padding: 0.75rem 1.5rem;
          background: var(--primary-color);
          color: white;
          border-radius: 8px;
          font-weight: 600;
          transition: transform 0.2s;
        }
        .back-home:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

export default NotFound;
