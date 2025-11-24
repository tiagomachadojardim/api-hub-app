import { createApiClient, handleApiError } from '@utils/api';
import type { CryptoData } from '@models/index';

const cryptoApi = createApiClient('https://api.coingecko.com/api/v3');

export const cryptoService = {
  async getTopCryptos(limit: number = 10): Promise<CryptoData[]> {
    try {
      const response = await cryptoApi.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: limit,
          page: 1,
          sparkline: false,
        },
      });

      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async searchCrypto(query: string): Promise<CryptoData[]> {
    try {
      const response = await cryptoApi.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          ids: query.toLowerCase(),
        },
      });

      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
