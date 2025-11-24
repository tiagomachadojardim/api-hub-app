import { createApiClient, handleApiError } from '@utils/api';
import type { WeatherData } from '@models/index';

const weatherApi = createApiClient('https://api.open-meteo.com/v1');

export const weatherService = {
  async getCurrentWeather(latitude: number, longitude: number): Promise<WeatherData> {
    try {
      const response = await weatherApi.get('/forecast', {
        params: {
          latitude,
          longitude,
          current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
          timezone: 'America/Sao_Paulo',
        },
      });

      const { current } = response.data;
      
      return {
        temperature: current.temperature_2m,
        windSpeed: current.wind_speed_10m,
        humidity: current.relative_humidity_2m,
        weatherCode: current.weather_code,
        city: 'Localização Atual',
        time: current.time,
      };
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  async getWeatherByCity(city: string): Promise<WeatherData> {
    // Para simplificar, usando coordenadas fixas de algumas cidades brasileiras
    const cities: { [key: string]: { lat: number; lon: number } } = {
      'São Paulo': { lat: -23.5505, lon: -46.6333 },
      'Rio de Janeiro': { lat: -22.9068, lon: -43.1729 },
      'Brasília': { lat: -15.7939, lon: -47.8828 },
      'Salvador': { lat: -12.9714, lon: -38.5014 },
      'Belo Horizonte': { lat: -19.9167, lon: -43.9345 },
    };

    const coords = cities[city] || cities['São Paulo'];
    const data = await this.getCurrentWeather(coords.lat, coords.lon);
    
    return { ...data, city };
  },
};
