import { createApiClient, handleApiError } from '@utils/api';
import type { Pokemon, PokemonListItem } from '@models/index';

const pokemonApi = createApiClient('https://pokeapi.co/api/v2');

export const pokemonService = {
  async getPokemonList(limit: number = 20, offset: number = 0): Promise<{ results: PokemonListItem[], count: number }> {
    try {
      const response = await pokemonApi.get('/pokemon', {
        params: { limit, offset },
      });

      return {
        results: response.data.results,
        count: response.data.count,
      };
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async getPokemonByName(name: string): Promise<Pokemon> {
    try {
      const response = await pokemonApi.get(`/pokemon/${name.toLowerCase()}`);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async getPokemonById(id: number): Promise<Pokemon> {
    try {
      const response = await pokemonApi.get(`/pokemon/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async searchPokemon(query: string): Promise<Pokemon | null> {
    try {
      const response = await pokemonApi.get(`/pokemon/${query.toLowerCase()}`);
      return response.data;
    } catch (error) {
      return null;
    }
  },

  async getPokemonSpecies(id: number): Promise<any> {
    try {
      const response = await pokemonApi.get(`/pokemon-species/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },
};
