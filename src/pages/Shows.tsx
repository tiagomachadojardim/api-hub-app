import { useState, useEffect } from 'react';
import { showService } from '@services/movieService';
import type { Show, ShowDetails } from '@models/index';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { ErrorMessage } from '@components/common/ErrorMessage';
import { Card } from '@components/common/Card';
import './Shows.css';

export const ShowsPage = () => {
  const [shows, setShows] = useState<Show[]>([]);
  const [selectedShow, setSelectedShow] = useState<ShowDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [genreFilter, setGenreFilter] = useState<string>('');

  useEffect(() => {
    loadShows();
  }, [currentPage]);

  useEffect(() => {
    if (selectedShow) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedShow]);

  const loadShows = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await showService.getAllShows(currentPage);
      setShows(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar shows');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      loadShows();
      return;
    }

    setLoading(true);
    try {
      const results = await showService.searchShows(searchTerm);
      setShows(results);
      setSelectedShow(null);
    } catch (err) {
      setError('Erro ao buscar shows');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectShow = async (id: number) => {
    setLoadingDetails(true);
    try {
      const details = await showService.getShowDetails(id);
      setSelectedShow(details);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetails(false);
    }
  };

  const stripHtml = (html: string) => {
    return html?.replace(/<[^>]*>/g, '') || '';
  };

  const allGenres = Array.from(new Set(shows.flatMap(show => show.genres))).sort();
  const filteredShows = genreFilter
    ? shows.filter(show => show.genres.includes(genreFilter))
    : shows;

  if (loading && !shows.length) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={loadShows} />;

  return (
    <div className="shows-page">
      <div className="shows-search">
        <form onSubmit={handleSearch} className="shows-search-form">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar shows..."
            className="shows-search-input"
          />
          <button type="submit" className="shows-search-button">
            🔍 Buscar
          </button>
        </form>
      </div>

      {allGenres.length > 0 && (
        <div className="genre-filter">
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            className="genre-select"
          >
            <option value="">Todos os gêneros</option>
            {allGenres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>
      )}

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
          disabled={currentPage === 0}
          className="pagination-button"
        >
          ← Anterior
        </button>
        <span className="pagination-info">Página {currentPage + 1}</span>
        <button
          onClick={() => setCurrentPage(p => p + 1)}
          className="pagination-button"
        >
          Próxima →
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="shows-grid">
          {filteredShows.map((show) => (
            <div
              key={show.id}
              onClick={() => handleSelectShow(show.id)}
              className="show-card"
            >
              <div className="show-image-container">
                {show.image ? (
                  <img
                    src={show.image.medium}
                    alt={show.name}
                    className="show-image"
                  />
                ) : (
                  <div className="show-no-image">📺</div>
                )}
                {show.rating.average && (
                  <div className="show-rating">⭐ {show.rating.average}</div>
                )}
              </div>
              <div className="show-content">
                <h3 className="show-title">{show.name}</h3>
                <div className="show-genres">
                  {show.genres.slice(0, 3).map(genre => (
                    <span key={genre} className="genre-tag">{genre}</span>
                  ))}
                </div>
                {show.summary && (
                  <p className="show-summary">{stripHtml(show.summary)}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedShow && (
        <div className="show-modal-overlay" onClick={() => setSelectedShow(null)}>
          <div className="show-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="show-modal-close" 
              onClick={() => setSelectedShow(null)}
            >
              ×
            </button>
            
            {loadingDetails ? (
              <LoadingSpinner />
            ) : (
              <div className="show-details">
                <div className="show-header">
                  {selectedShow.image && (
                    <img
                      src={selectedShow.image.original}
                      alt={selectedShow.name}
                      className="show-poster-large"
                    />
                  )}
                  
                  <div className="show-info">
                    <h2 className="show-title-large">{selectedShow.name}</h2>
                    
                    <div className="show-meta">
                      {selectedShow.rating.average && (
                        <div className="meta-item">
                          <span className="show-detail-name">Avaliação:</span>
                          ⭐ {selectedShow.rating.average}
                        </div>
                      )}
                      <div className="meta-item">
                        <span className="show-detail-name">Status:</span>
                        {selectedShow.status}
                      </div>
                      {selectedShow.network && (
                        <div className="meta-item">
                          <span className="show-detail-name">Rede:</span>
                          {selectedShow.network.name}
                        </div>
                      )}
                      {selectedShow.webChannel && (
                        <div className="meta-item">
                          <span className="show-detail-name">Streaming:</span>
                          {selectedShow.webChannel.name}
                        </div>
                      )}
                      {selectedShow.premiered && (
                        <div className="meta-item">
                          <span className="show-detail-name">Estreia:</span>
                          {new Date(selectedShow.premiered).toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    <div className="show-genres">
                      {selectedShow.genres.map(genre => (
                        <span key={genre} className="genre-tag">{genre}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {selectedShow.summary && (
                  <div className="show-description">
                    <h3>Sinopse</h3>
                    <p>{stripHtml(selectedShow.summary)}</p>
                  </div>
                )}

                {selectedShow.episodes && selectedShow.episodes.length > 0 && (
                  <div className="show-seasons">
                    <h3>Temporadas e Episódios</h3>
                    <div className="seasons-summary">
                      {(() => {
                        const seasonMap = new Map<number, number>();
                        selectedShow.episodes.forEach(ep => {
                          if (ep.season) {
                            seasonMap.set(ep.season, (seasonMap.get(ep.season) || 0) + 1);
                          }
                        });
                        return Array.from(seasonMap.entries()).sort((a, b) => a[0] - b[0]).map(([season, count]) => (
                          <div key={season} className="season-card">
                            <div className="season-number">Temporada {season}</div>
                            <div className="season-episodes">{count} episódio{count !== 1 ? 's' : ''}</div>
                          </div>
                        ));
                      })()}
                    </div>
                    <div className="total-episodes">
                      Total: {selectedShow.episodes.length} episódio{selectedShow.episodes.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                )}

                {selectedShow.cast && selectedShow.cast.length > 0 && (
                  <div className="show-cast">
                    <h3>Elenco Principal</h3>
                    <div className="cast-grid">
                      {selectedShow.cast.slice(0, 12).map((member, index) => (
                        <div key={index} className="cast-member">
                          {member.person.image ? (
                            <img
                              src={member.person.image.medium}
                              alt={member.person.name}
                              className="cast-image"
                            />
                          ) : (
                            <div className="cast-no-image">👤</div>
                          )}
                          <div className="cast-name">{member.person.name}</div>
                          <div className="cast-character">{member.character.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
