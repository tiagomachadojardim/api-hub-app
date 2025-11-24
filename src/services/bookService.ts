import { createApiClient, handleApiError } from '@utils/api';
import type { Book } from '@models/index';

const bookApi = createApiClient('https://openlibrary.org');

export const bookService = {
  async searchBooks(query: string, limit: number = 10): Promise<Book[]> {
    try {
      const response = await bookApi.get('/search.json', {
        params: {
          q: query,
          limit,
        },
      });

      return response.data.docs;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  getCoverUrl(coverId: number, size: string = 'M'): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  },
};
