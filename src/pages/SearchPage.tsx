import React, { useState, useEffect } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import api from '@/lib/api';
import { RiskBadge } from '@/components/scanner/RiskBadge';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { Helmet } from 'react-helmet-async';

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    const search = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/api/v1/search?page=0&size=20&q=${encodeURIComponent(debouncedQuery)}`);
        setResults(res.data.data.items || res.data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    search();
  }, [debouncedQuery]);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
      <Helmet>
        <title>Threat Database Search - SafeSurf</title>
        <meta name="description" content="Search our global threat database for malicious URLs, domains, and IPs." />
        <link rel="canonical" href="https://safesurf.app/search" />
      </Helmet>
      <h1 className="text-3xl font-bold tracking-tight">Threat Database Search</h1>
      
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="h-5 w-5 text-text-muted" />
        </div>
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by URL, domain, or IP address..."
          className="w-full h-14 pl-12 pr-4 bg-bg-surface border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>

      <div className="bg-bg-surface border border-border rounded-xl shadow-sm min-h-[400px]">
        {loading ? (
          <div className="flex justify-center items-center h-64"><Spinner /></div>
        ) : results.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-text-muted uppercase bg-bg-elevated border-b border-border">
                <tr>
                  <th className="px-6 py-4">URL / Domain</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Risk Score</th>
                  <th className="px-6 py-4">Last Seen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {results.map((item, i) => (
                  <tr key={i} className="hover:bg-bg-elevated transition-colors">
                    <td className="px-6 py-4 font-mono text-sm max-w-sm truncate">{item.url || item.domain}</td>
                    <td className="px-6 py-4"><RiskBadge status={item.status} /></td>
                    <td className="px-6 py-4 font-medium">{item.riskScore}</td>
                    <td className="px-6 py-4 text-text-muted">
                      {new Date(item.lastSeen || item.scannedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : query ? (
          <EmptyState message="No threats found matching your search." />
        ) : (
          <div className="flex flex-col justify-center items-center h-64 text-text-muted">
            <SearchIcon className="w-12 h-12 mb-4 opacity-20" />
            <p>Enter a query to search the threat database.</p>
          </div>
        )}
      </div>
    </div>
  );
};
