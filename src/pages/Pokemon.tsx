import { useState, useEffect } from 'react';
import { pokemonService } from '@services/pokemonService';
import type { Pokemon, PokemonListItem } from '@models/index';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { ErrorMessage } from '@components/common/ErrorMessage';
import './Pokemon.css';

export const PokemonPage = () => {
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [pokemonSpecies, setPokemonSpecies] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 20;

  useEffect(() => {
    loadPokemonList();
  }, [currentPage]);

  useEffect(() => {
    if (selectedPokemon) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedPokemon]);

  const loadPokemonList = async () => {
    setLoading(true);
    setError(null);
    try {
      const offset = (currentPage - 1) * itemsPerPage;
      const data = await pokemonService.getPokemonList(itemsPerPage, offset);
      setPokemonList(data.results);
      setTotalCount(data.count);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar pokémons');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPokemon = async (name: string) => {
    setLoadingDetails(true);
    try {
      const pokemon = await pokemonService.getPokemonByName(name);
      setSelectedPokemon(pokemon);
      
      // Buscar informações adicionais da espécie
      const species = await pokemonService.getPokemonSpecies(pokemon.id);
      setPokemonSpecies(species);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoadingDetails(true);
    try {
      const pokemon = await pokemonService.searchPokemon(searchTerm);
      if (pokemon) {
        setSelectedPokemon(pokemon);
        const species = await pokemonService.getPokemonSpecies(pokemon.id);
        setPokemonSpecies(species);
      } else {
        alert('Pokémon não encontrado!');
      }
    } catch (err) {
      alert('Erro ao buscar pokémon');
    } finally {
      setLoadingDetails(false);
    }
  };

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const getDescription = () => {
    if (!pokemonSpecies) return '';
    const entry = pokemonSpecies.flavor_text_entries?.find(
      (entry: any) => entry.language.name === 'en'
    );
    return entry?.flavor_text.replace(/\f/g, ' ') || '';
  };

  if (loading && !pokemonList.length) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={loadPokemonList} />;

  return (
    <div className="pokemon-page">
      <div className="pokemon-search">
        <form onSubmit={handleSearch} className="pokemon-search-form">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome ou ID..."
            className="pokemon-search-input"
          />
          <button type="submit" className="pokemon-search-button">
            🔍 Buscar
          </button>
        </form>
      </div>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="pagination-button"
        >
          ← Anterior
        </button>
        <span className="pagination-info">
          Página {currentPage} de {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="pagination-button"
        >
          Próxima →
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pokemon-grid">
          {pokemonList.map((pokemon, index) => {
            const pokemonId = (currentPage - 1) * itemsPerPage + index + 1;
            return (
              <div
                key={pokemon.name}
                onClick={() => handleSelectPokemon(pokemon.name)}
                className="pokemon-card"
              >
                <div className="pokemon-card-id">#{pokemonId}</div>
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`}
                  alt={pokemon.name}
                  className="pokemon-card-image"
                />
                <div className="pokemon-card-name">{pokemon.name}</div>
              </div>
            );
          })}
        </div>
      )}

      {selectedPokemon && (
        <div className="pokemon-modal-overlay" onClick={() => setSelectedPokemon(null)}>
          <div className="pokemon-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="pokemon-modal-close" 
              onClick={() => setSelectedPokemon(null)}
            >
              ×
            </button>
            
            {loadingDetails ? (
              <LoadingSpinner />
            ) : (
              <div className="pokemon-details">
                <div className="pokemon-header">
                  <img
                    src={selectedPokemon.sprites.other['official-artwork'].front_default}
                    alt={selectedPokemon.name}
                    className="pokemon-image-large"
                  />
                  
                  <div className="pokemon-info">
                    <h2 className="pokemon-name">
                      {selectedPokemon.name}
                      <span className="pokemon-id">#{selectedPokemon.id}</span>
                    </h2>

                    {pokemonSpecies && (
                      <p className="pokemon-description">{getDescription()}</p>
                    )}

                    <div className="pokemon-types">
                      {selectedPokemon.types.map((t) => (
                        <span key={t.type.name} className={`pokemon-type type-${t.type.name}`}>
                          {t.type.name}
                        </span>
                      ))}
                    </div>

                    <div className="pokemon-physical">
                      <div className="physical-item">
                        <span className="physical-label">Altura:</span>
                        <span className="physical-value">{selectedPokemon.height / 10}m</span>
                      </div>
                      <div className="physical-item">
                        <span className="physical-label">Peso:</span>
                        <span className="physical-value">{selectedPokemon.weight / 10}kg</span>
                      </div>
                      <div className="physical-item">
                        <span className="physical-label">Exp. Base:</span>
                        <span className="physical-value">{selectedPokemon.base_experience}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pokemon-abilities">
                  <h3>Habilidades</h3>
                  <div className="abilities-list">
                    {selectedPokemon.abilities?.map((ability) => (
                      <span key={ability.ability.name} className="ability-tag">
                        {ability.ability.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pokemon-stats">
                  <h3>Estatísticas Base</h3>
                  {selectedPokemon.stats.map((stat) => (
                    <div key={stat.stat.name} className="stat-row">
                      <span className="stat-name">{stat.stat.name}</span>
                      <span className="stat-value">{stat.base_stat}</span>
                      <div className="stat-bar-container">
                        <div
                          className="stat-bar"
                          style={{ 
                            width: `${(stat.base_stat / 255) * 100}%`,
                            backgroundColor: stat.base_stat > 100 ? '#10b981' : stat.base_stat > 50 ? '#f59e0b' : '#ef4444'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pokemon-sprites">
                  <h3>Sprites</h3>
                  <div className="sprites-grid">
                    <img src={selectedPokemon.sprites.front_default} alt="Front" />
                    <img src={selectedPokemon.sprites.back_default} alt="Back" />
                    {selectedPokemon.sprites.front_shiny && (
                      <>
                        <img src={selectedPokemon.sprites.front_shiny} alt="Shiny Front" />
                        <img src={selectedPokemon.sprites.back_shiny} alt="Shiny Back" />
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
