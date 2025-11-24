import { createApiClient, handleApiError } from '@utils/api';
import type { Show, ShowDetails } from '@models/index';

const showApi = createApiClient('https://api.tvmaze.com');

export const showService = {
  async getAllShows(page: number = 0): Promise<Show[]> {
    try {
      const response = await showApi.get('/shows', {
        params: { page },
      });
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async searchShows(query: string): Promise<Show[]> {
    try {
      const response = await showApi.get('/search/shows', {
        params: { q: query },
      });
      return response.data.map((item: any) => item.show);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async getShowDetails(id: number): Promise<ShowDetails> {
    try {
      const [showResponse, castResponse, episodesResponse] = await Promise.all([
        showApi.get(`/shows/${id}`),
        showApi.get(`/shows/${id}/cast`),
        showApi.get(`/shows/${id}/episodes`),
      ]);
      
      return {
        ...showResponse.data,
        cast: castResponse.data,
        episodes: episodesResponse.data,
      };
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async getSchedule(country: string = 'US', date?: string): Promise<any[]> {
    try {
      const response = await showApi.get('/schedule', {
        params: { country, date },
      });
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
