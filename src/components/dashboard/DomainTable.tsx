import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Spinner } from '../ui/Spinner';
import { EmptyState } from '../ui/EmptyState';

interface Domain {
  domain: string;
  score: number;
  countryCode: string;
}

export const DomainTable: React.FC = () => {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDomains = async () => {
      setLoading(true);
      try {
        const res = await api.get('/api/v1/top-domains?page=0&size=20');
        setDomains(res.data.data.items || res.data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDomains();
  }, []);

  if (loading) return <div className="p-8 flex justify-center"><Spinner /></div>;
  if (domains.length === 0) return <EmptyState message="No dangerous domains found." />;

  return (
    <div className="bg-bg-surface border border-border rounded-xl shadow-sm overflow-hidden h-full">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">Top Dangerous Domains</h3>
      </div>
      <div className="divide-y divide-border overflow-y-auto max-h-[600px]">
        {domains.map((d, i) => (
          <div key={i} className="p-4 flex items-center justify-between hover:bg-bg-elevated transition-colors">
            <div className="flex items-center space-x-3">
              <span className="text-xl" title={d.countryCode}>
                {d.countryCode === 'RU' ? '🇷🇺' : d.countryCode === 'US' ? '🇺🇸' : d.countryCode === 'CN' ? '🇨🇳' : '🌐'}
              </span>
              <span className="font-mono text-sm">{d.domain}</span>
            </div>
            <span className="text-sm font-bold text-dangerous bg-dangerous/10 px-2 py-1 rounded">
              {d.score}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
