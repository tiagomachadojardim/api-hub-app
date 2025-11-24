import { useState, useEffect } from 'react';
import { newsService } from '@services/newsService';
import type { NewsArticle } from '@models/index';

export const useNews = () => {
  const [data, setData] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const news = await newsService.getTopHeadlines();
      setData(news);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar notícias');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return { data, loading, error, refetch: fetchNews };
};
