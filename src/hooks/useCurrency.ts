import { useState, useEffect } from 'react';
import { currencyService } from '@services/currencyService';
import type { CurrencyData } from '@models/index';

export const useCurrency = (base: string = 'USD') => {
  const [data, setData] = useState<CurrencyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = async () => {
    setLoading(true);
    setError(null);
    try {
      const rates = await currencyService.getExchangeRates(base);
      setData(rates);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar taxas de câmbio');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, [base]);

  return { data, loading, error, refetch: fetchRates };
};
