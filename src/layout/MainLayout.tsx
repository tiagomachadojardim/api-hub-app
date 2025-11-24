import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '@contexts/ThemeContext';
import {
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiCloud,
  FiDollarSign,
  FiFilm,
  FiBook,
  FiSmile,
  FiTrendingUp,
  FiHome,
} from 'react-icons/fi';
import { SiPokemon } from 'react-icons/si';
import './MainLayout.css';

interface MenuItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const menuItems: MenuItem[] = [
  { path: '/', label: 'Início', icon: <FiHome /> },
  { path: '/weather', label: 'Clima', icon: <FiCloud /> },
  { path: '/crypto', label: 'Criptomoedas', icon: <FiTrendingUp /> },
  { path: '/pokemon', label: 'Pokémon', icon: <SiPokemon /> },
  { path: '/movies', label: 'Filmes', icon: <FiFilm /> },
  { path: '/news', label: 'Notícias', icon: <FiBook /> },
  { path: '/currency', label: 'Conversor Moedas', icon: <FiDollarSign /> },
  { path: '/books', label: 'Livros', icon: <FiBook /> },
  { path: '/fun', label: 'Diversão', icon: <FiSmile /> },
];

export const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">API Hub</h2>
          <button className="close-sidebar-btn" onClick={toggleSidebar}>
            <FiX />
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive(item.path) ? 'nav-item-active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? <FiMoon /> : <FiSun />}
            <span>{theme === 'light' ? 'Modo Escuro' : 'Modo Claro'}</span>
          </button>
        </div>
      </aside>

      {/* Overlay para mobile */}
      {sidebarOpen && <div className="overlay" onClick={toggleSidebar}></div>}

      {/* Main Content */}
      <div className="main-content">
        {/* Top Bar */}
        <header className="topbar">
          <button className="menu-btn" onClick={toggleSidebar}>
            <FiMenu />
          </button>
          <h1 className="page-title">API Hub App</h1>
          <button onClick={toggleTheme} className="theme-toggle-mobile">
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </button>
        </header>

        {/* Page Content */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
