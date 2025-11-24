import { Link } from 'react-router-dom';
import './Home.css';

export const Home = () => {

  const features = [
    {
      icon: '☁️',
      title: 'Clima',
      description: 'Consulte condições climáticas em tempo real',
      path: '/weather',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '💰',
      title: 'Criptomoedas',
      description: 'Acompanhe preços e variações do mercado cripto',
      path: '/crypto',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: '🎮',
      title: 'Pokémon',
      description: 'Descubra informações sobre Pokémons',
      path: '/pokemon',
      gradient: 'from-red-500 to-pink-500',
    },
    {
      icon: '📺',
      title: 'TV Shows',
      description: 'Descubra séries e programas de TV',
      path: '/shows',
      gradient: 'from-purple-500 to-indigo-500',
    },
    {
      icon: '📰',
      title: 'Notícias',
      description: 'Últimas notícias do mundo todo',
      path: '/news',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: '💱',
      title: 'Conversor',
      description: 'Converta valores entre moedas',
      path: '/currency',
      gradient: 'from-emerald-500 to-lime-500',
    },
    {
      icon: '📚',
      title: 'Livros',
      description: 'Pesquise livros e autores',
      path: '/books',
      gradient: 'from-amber-500 to-yellow-500',
    },
    {
      icon: '😄',
      title: 'Piadas',
      description: 'Divirta-se com piadas aleatórias',
      path: '/fun',
      gradient: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="home-hero">
        <div className="hero-content">
          <div className="app-logo">
            <span className="logo-text">API Hub</span>
          </div>
          
          <h1 className="home-title">
            <span className="wave-emoji">🚀</span>
            Bem-vindo ao API Hub App
          </h1>
          
          <p className="home-subtitle">
            Explore <strong>8 APIs públicas</strong> em um único lugar
            <br />
            Dados em tempo real, interface moderna e totalmente gratuito!
          </p>

          <div className="home-badges">
            <span className="home-badge">✨ Gratuito</span>
            <span className="home-badge">⚡ Rápido</span>
            <span className="home-badge">🎨 Moderno</span>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="home-features">
        <h2 className="features-title">Escolha uma funcionalidade</h2>
        
        <div className="home-grid">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.path}
              className="home-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`card-icon gradient-${index}`}>
                {feature.icon}
              </div>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-description">{feature.description}</p>
              <div className="card-arrow">→</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="home-footer">
        <span className="footer-logo-text">API Hub</span>
        <span className="footer-separator">•</span>
        <span className="footer-text">Explore APIs públicas de forma simples e gratuita</span>
        <span className="footer-separator">•</span>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">
          GitHub
        </a>
        <span className="footer-separator">•</span>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-link">
          LinkedIn
        </a>
        <span className="footer-separator">•</span>
        <span className="footer-copyright">© 2025 API Hub</span>
      </footer>
    </div>
  );
};
