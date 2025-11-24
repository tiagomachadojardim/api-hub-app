import { useState, useEffect } from 'react';
import { pokemonService } from '@services/pokemonService';
import type { PokemonListItem } from '@models/index';

export const usePokemonList = (limit: number = 20) => {
  const [data, setData] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPokemons = async () => {
    setLoading(true);
    setError(null);
    try {
      const pokemons = await pokemonService.getPokemonList(limit);
      setData(pokemons);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar Pokémons');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemons();
  }, [limit]);

  return { data, loading, error, refetch: fetchPokemons };
};
