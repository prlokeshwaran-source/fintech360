import { useCallback, useEffect, useState } from 'react';
export default function useFetch(loader, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setData(await loader());
    } catch (exception) {
      setError(exception.message || 'Unable to load data');
    } finally {
      setLoading(false);
    }
    // The caller supplies the explicit values that should trigger a reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
  useEffect(() => {
    reload();
  }, [reload]);
  return {
    data,
    loading,
    error,
    reload
  };
}

