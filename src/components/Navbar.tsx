import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="navbar glass">
      <div className="nav-logo">
        <span className="logo-accent">My</span>Portfolio
      </div>
      
      <div className="nav-actions">
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>About Me</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>Contact</NavLink>
        </div>

        <select 
          value={theme} 
          onChange={(e) => setTheme(e.target.value as any)}
          className="theme-selector"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="ocean">Ocean</option>
          <option value="forest">Forest</option>
        </select>
      </div>

      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 3rem;
          position: sticky;
          top: 0;
          z-index: 100;
          background: transparent;
        }
        .nav-logo {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.05em;
        }
        .logo-accent {
          color: var(--primary-color);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 3rem;
        }
        .nav-links {
          display: flex;
          gap: 2.5rem;
          font-weight: 500;
          font-size: 0.95rem;
        }
        .theme-selector {
          padding: 0.4rem 0.8rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: var(--card-bg);
          color: var(--text-color);
          font-size: 0.85rem;
          cursor: pointer;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
