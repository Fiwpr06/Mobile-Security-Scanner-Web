import { useState, useEffect } from 'react';
import api from '@/lib/api';

interface Stats {
  totalScans: number;
  dangerousUrlsFound: number;
  threatsBlockedToday: number;
  activeThreatSignatures: number;
}

export const useStats = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/api/v1/stats');
        setStats(res.data.data);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch stats');
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  return { stats, isLoading, error };
};
