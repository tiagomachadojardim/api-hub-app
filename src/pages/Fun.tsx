import { useState } from 'react';
import { funService } from '@services/funService';
import type { Joke } from '@models/index';
import { Card } from '@components/common/Card';
import './Fun.css';

export const Fun = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    try {
      const data = await funService.getRandomJoke();
      setJoke(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fun-page">
      <h1 className="page-heading">😄 Piadas Aleatórias</h1>
      <p className="page-subtitle">Divirta-se com piadas geradas pela JokeAPI</p>

      <div className="fun-container">
        <Card className="joke-card">
          <div className="joke-header">
            <span className="joke-icon">🎭</span>
            <h2>Piada do Momento</h2>
          </div>

          <button onClick={fetchJoke} disabled={loading} className="joke-button">
            {loading ? '🔄 Carregando...' : '🎲 Nova Piada'}
          </button>

          {joke && (
            <div className="joke-content">
              {joke.type === 'twopart' ? (
                <>
                  <p className="joke-setup">
                    <span className="quote-mark">"</span>
                    {joke.setup}
                  </p>
                  <p className="joke-delivery">
                    {joke.delivery}
                    <span className="quote-mark">"</span>
                  </p>
                </>
              ) : (
                <p className="joke-single">
                  <span className="quote-mark">"</span>
                  {joke.joke}
                  <span className="quote-mark">"</span>
                </p>
              )}
              {joke.category && (
                <div className="joke-category">
                  <span>Categoria: {joke.category}</span>
                </div>
              )}
            </div>
          )}

          {!joke && !loading && (
            <div className="joke-placeholder">
              <p>👆 Clique no botão acima para gerar uma piada!</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
