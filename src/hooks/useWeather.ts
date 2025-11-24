import { useState, useEffect } from 'react';
import { weatherService } from '@services/weatherService';
import type { WeatherData } from '@models/index';

export const useWeather = (city: string) => {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await weatherService.getWeatherByCity(city);
      setData(weatherData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar dados do clima');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [city]);

  return { data, loading, error, refetch: fetchWeather };
};
