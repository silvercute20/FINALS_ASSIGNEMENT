import { useTheme } from '../context/ThemeContext';

const ThemeGraphic = () => {
  const { theme } = useTheme();

  const getThemeText = () => {
    switch (theme) {
      case 'midnight': return "You're at Cinderella's Night";
      case 'emerald': return "You're at Ariel's";
      case 'solarized': return "You're at Belle's Dance";
      case 'light': return "Daylight Dreaming";
      case 'dark': return "Midnight Whispers";
      default: return "";
    }
  };

  const activeText = getThemeText();

  if (!activeText) return null;

  return (
    <div className={`theme-atmospheric-text theme-${theme}`}>
      <span>{activeText}</span>
      <style>{`
        .theme-atmospheric-text {
          position: fixed;
          bottom: 4rem;
          left: 4rem;
          z-index: -1;
          pointer-events: none;
          opacity: 0.15;
          font-weight: 900;
          font-size: 0.8rem;
          letter-spacing: 0.5em;
          text-transform: uppercase;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          animation: fadeSlide 2s ease-out;
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: rotate(180deg) translateY(20px); }
          to { opacity: 0.15; transform: rotate(180deg) translateY(0); }
        }
        @media (max-width: 968px) {
          .theme-atmospheric-text {
            bottom: 2rem;
            left: 2rem;
            font-size: 0.7rem;
            opacity: 0.1;
          }
        }
      `}</style>
    </div>
  );
};

export default ThemeGraphic;
