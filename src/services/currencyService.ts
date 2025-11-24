import { createApiClient, handleApiError } from '@utils/api';
import type { CurrencyData } from '@models/index';

const currencyApi = createApiClient('https://api.exchangerate-api.com/v4');

export const currencyService = {
  async getExchangeRates(base: string = 'USD'): Promise<CurrencyData> {
    try {
      const response = await currencyApi.get(`/latest/${base}`);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  convert(amount: number, rate: number): number {
    return amount * rate;
  },
};
