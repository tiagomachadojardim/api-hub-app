import { useState, useEffect } from 'react';
import { cryptoService } from '@services/cryptoService';
import type { CryptoData } from '@models/index';

export const useCrypto = (limit: number = 10) => {
  const [data, setData] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCryptos = async () => {
    setLoading(true);
    setError(null);
    try {
      const cryptos = await cryptoService.getTopCryptos(limit);
      setData(cryptos);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar criptomoedas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCryptos();
  }, [limit]);

  return { data, loading, error, refetch: fetchCryptos };
};
