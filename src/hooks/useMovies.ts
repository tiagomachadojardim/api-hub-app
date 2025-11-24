import { useState, useEffect } from 'react';
import { movieService } from '@services/movieService';
import type { Movie } from '@models/index';

export const useMovies = () => {
  const [data, setData] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const movies = await movieService.getPopularMovies();
      setData(movies);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar filmes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return { data, loading, error, refetch: fetchMovies };
};
