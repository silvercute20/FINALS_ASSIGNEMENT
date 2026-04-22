import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="navbar glass">
      <div className="nav-logo">
        <span className="logo-sparkle">✨</span>Biankey
      </div>

      <div className="nav-actions">
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>Contact</NavLink>
        </div>

        <div className="theme-wrapper glass">
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as any)}
            className="theme-selector"
          >
            <option value="midnight">Midnight - Cinderella's Night</option>
            <option value="emerald">Emerald - Ariel's Tail</option>
            <option value="solarized">Solarized - Belle's Dance</option>
            <option value="light">Light - Peach Blossom</option>
            <option value="dark">Dark - Night Rose</option>
          </select>
        </div>
      </div>

      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 4rem;
          position: sticky;
          top: 1.5rem;
          z-index: 1000;
          margin: 0 auto;
          width: 90%;
          border-radius: 99px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .nav-logo {
          font-size: 1.25rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          text-transform: uppercase;
        }
        .logo-sparkle {
          margin-right: 0.5rem;
          color: var(--primary-color);
          text-shadow: 0 0 10px var(--primary-color);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 4rem;
        }
        .nav-links {
          display: flex;
          gap: 3rem;
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .theme-wrapper {
          padding: 0.25rem 0.5rem;
          border-radius: 99px;
        }
        .theme-selector {
          background: transparent;
          border: none;
          color: var(--text-color);
          font-size: 0.8rem;
          font-weight: 800;
          text-transform: uppercase;
          padding: 0.5rem;
          cursor: pointer;
          outline: none;
        }
        .theme-selector option {
          background: var(--bg-color);
          color: var(--text-color);
        }
        @media (max-width: 968px) {
          .navbar { padding: 1rem 2rem; width: 95%; top: 1rem; }
          .nav-links { display: none; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
