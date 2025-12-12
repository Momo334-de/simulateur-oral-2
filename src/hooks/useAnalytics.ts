import { useEffect, useState } from 'react';
import { useAppStore } from '../store';
import { mockAnalytics } from '../lib/mockData';

export function useAnalytics() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const analytics = useAppStore((state) => state.analytics);
  const fetchAnalytics = useAppStore((state) => state.fetchAnalytics);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 700));
        useAppStore.setState({ analytics: mockAnalytics });
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  return { analytics, isLoading, error, refetch: fetchAnalytics };
}
