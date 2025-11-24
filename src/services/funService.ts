import { createApiClient, handleApiError } from '@utils/api';
import type { Joke } from '@models/index';

const jokeApi = createApiClient('https://v2.jokeapi.dev');

export const funService = {
  async getRandomJoke(): Promise<Joke> {
    try {
      const response = await jokeApi.get('/joke/Any', {
        params: {
          lang: 'en',
          safe: 'true',
        },
      });

      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
