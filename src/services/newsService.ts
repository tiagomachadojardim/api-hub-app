import { createApiClient, handleApiError } from '@utils/api';
import type { NewsArticle } from '@models/index';

// API Key configurada - https://newsapi.org/
const NEWS_API_KEY = '41aa8cf28ab14d72b345eb23399131c5';
const newsApi = createApiClient('https://newsapi.org/v2');

export const newsService = {
  async getTopHeadlines(country: string = 'us'): Promise<NewsArticle[]> {
    try {
      console.log('🔍 Buscando notícias...');
      const response = await newsApi.get('/top-headlines', {
        params: {
          country,
          apiKey: NEWS_API_KEY,
          pageSize: 20,
        },
      });

      console.log('✅ Resposta da API:', response.data);
      
      if (response.data.status === 'error') {
        throw new Error(response.data.message || 'Erro na API de notícias');
      }

      return response.data.articles || [];
    } catch (error: any) {
      console.error('❌ Erro ao buscar notícias:', error);
      console.error('Response:', error.response?.data);
      throw new Error(handleApiError(error));
    }
  },

  async searchNews(query: string): Promise<NewsArticle[]> {
    try {
      const response = await newsApi.get('/everything', {
        params: {
          q: query,
          apiKey: NEWS_API_KEY,
          language: 'en',
          pageSize: 20,
        },
      });

      if (response.data.status === 'error') {
        throw new Error(response.data.message || 'Erro na API de notícias');
      }

      return response.data.articles || [];
    } catch (error) {
      console.error('❌ Erro ao buscar notícias:', error);
      throw new Error(handleApiError(error));
    }
  },
};
