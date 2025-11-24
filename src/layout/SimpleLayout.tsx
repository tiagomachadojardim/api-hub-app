import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '@contexts/ThemeContext';
import { FiSun, FiMoon, FiArrowLeft } from 'react-icons/fi';
import './SimpleLayout.css';

export const SimpleLayout = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    const pageNames: { [key: string]: string } = {
      '/weather': '🌤️ Clima',
      '/crypto': '💰 Criptomoedas',
      '/pokemon': '🎮 Pokémon',
      '/shows': '📺 TV Shows',
      '/news': '📰 Notícias',
      '/currency': '💱 Câmbio',
      '/books': '📚 Livros',
      '/fun': '😄 Diversão'
    };
    return pageNames[path] || 'API Hub';
  };

  return (
    <div className="simple-layout">
      <header className="simple-header">
        <div className="header-left">
          <button onClick={() => navigate(-1)} className="back-button" title="Voltar">
            <FiArrowLeft size={20} />
          </button>
          <Link to="/" className="header-logo">
            API Hub
          </Link>
          {location.pathname !== '/' && (
            <>
              <span className="header-separator">•</span>
              <span className="header-page-title">{getPageTitle()}</span>
            </>
          )}
        </div>

        <div className="header-right">
          <button onClick={toggleTheme} className="theme-button" title="Alternar tema">
            {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
          </button>
        </div>
      </header>

      <main className="simple-main">
        <Outlet />
      </main>
    </div>
  );
};
