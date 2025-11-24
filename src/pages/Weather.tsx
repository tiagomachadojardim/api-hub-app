import { useState } from 'react';
import { useWeather } from '@hooks/useWeather';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { ErrorMessage } from '@components/common/ErrorMessage';
import { Card } from '@components/common/Card';
import './Weather.css';

const cities = ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Belo Horizonte'];

export const Weather = () => {
  const [selectedCity, setSelectedCity] = useState('São Paulo');
  const { data, loading, error, refetch } = useWeather(selectedCity);

  const getWeatherDescription = (code: number): string => {
    const weatherCodes: { [key: number]: string } = {
      0: '☀️ Céu limpo',
      1: '🌤️ Principalmente limpo',
      2: '⛅ Parcialmente nublado',
      3: '☁️ Nublado',
      45: '🌫️ Neblina',
      48: '🌫️ Nevoeiro',
      51: '🌦️ Chuvisco leve',
      61: '🌧️ Chuva leve',
      80: '🌧️ Chuva moderada',
      95: '⛈️ Tempestade',
    };
    return weatherCodes[code] || '🌍 Clima desconhecido';
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;
  if (!data) return null;

  return (
    <div className="weather-page">
      <h1 className="page-heading">🌤️ Previsão do Tempo</h1>

      <div className="city-selector">
        <label htmlFor="city">Selecione uma cidade:</label>
        <select
          id="city"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="city-select"
        >
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="weather-content">
        <Card title={data.city}>
          <div className="weather-main">
            <div className="weather-temp">{Math.round(data.temperature)}°C</div>
            <div className="weather-desc">{getWeatherDescription(data.weatherCode)}</div>
          </div>

          <div className="weather-details">
            <div className="weather-detail-item">
              <span className="detail-label">💧 Umidade</span>
              <span className="detail-value">{data.humidity}%</span>
            </div>
            <div className="weather-detail-item">
              <span className="detail-label">💨 Vento</span>
              <span className="detail-value">{data.windSpeed} km/h</span>
            </div>
            <div className="weather-detail-item">
              <span className="detail-label">🕒 Atualizado</span>
              <span className="detail-value">
                {new Date(data.time).toLocaleTimeString('pt-BR')}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
