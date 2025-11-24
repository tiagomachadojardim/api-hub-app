import { useCrypto } from '@hooks/useCrypto';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { ErrorMessage } from '@components/common/ErrorMessage';
import { Card } from '@components/common/Card';
import './Crypto.css';

export const Crypto = () => {
  const { data, loading, error, refetch } = useCrypto(15);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div className="crypto-page">
      <h1 className="page-heading">💰 Criptomoedas</h1>
      <p className="page-description">Acompanhe as principais criptomoedas do mercado</p>

      <div className="crypto-grid">
        {data.map((crypto) => (
          <Card key={crypto.id} className="crypto-card">
            <div className="crypto-header">
              <img src={crypto.image} alt={crypto.name} className="crypto-image" />
              <div>
                <h3 className="crypto-name">{crypto.name}</h3>
                <span className="crypto-symbol">{crypto.symbol.toUpperCase()}</span>
              </div>
            </div>

            <div className="crypto-price">${crypto.current_price.toLocaleString()}</div>

            <div
              className={`crypto-change ${
                crypto.price_change_percentage_24h >= 0 ? 'positive' : 'negative'
              }`}
            >
              {crypto.price_change_percentage_24h >= 0 ? '📈' : '📉'}
              {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
            </div>

            <div className="crypto-details">
              <div className="detail-row">
                <span>Market Cap:</span>
                <span>${(crypto.market_cap / 1e9).toFixed(2)}B</span>
              </div>
              <div className="detail-row">
                <span>Volume 24h:</span>
                <span>${(crypto.total_volume / 1e6).toFixed(2)}M</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
