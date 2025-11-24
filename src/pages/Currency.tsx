import { useState } from 'react';
import { useCurrency } from '@hooks/useCurrency';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { ErrorMessage } from '@components/common/ErrorMessage';
import { Card } from '@components/common/Card';
import './Currency.css';

const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'BRL', 'CAD', 'AUD', 'CHF'];

export const Currency = () => {
  const [amount, setAmount] = useState<number>(1);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('BRL');
  const { data, loading, error, refetch } = useCurrency(from);

  const convertedAmount = data && data.rates[to]
    ? (amount * data.rates[to]).toFixed(2)
    : '0.00';

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div className="currency-page">
      <h1 className="page-heading">💱 Conversor de Moedas</h1>

      <Card className="currency-converter">
        <div className="converter-row">
          <div className="input-group">
            <label>Valor</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="amount-input"
            />
          </div>
          <div className="input-group">
            <label>De</label>
            <select value={from} onChange={(e) => setFrom(e.target.value)} className="currency-select">
              {currencies.map((curr) => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="converter-arrow">↓</div>

        <div className="converter-row">
          <div className="input-group">
            <label>Para</label>
            <select value={to} onChange={(e) => setTo(e.target.value)} className="currency-select">
              {currencies.map((curr) => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="result">
          <h2>{amount} {from} =</h2>
          <h1>{convertedAmount} {to}</h1>
        </div>
      </Card>
    </div>
  );
};
