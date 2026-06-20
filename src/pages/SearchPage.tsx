import React, { useState, useEffect } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import api from '@/lib/api';
import { RiskBadge } from '@/components/scanner/RiskBadge';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { ThreatTable } from '@/components/dashboard/ThreatTable';
import { DomainTable } from '@/components/dashboard/DomainTable';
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
        const res = await api.get(`/api/v1/search?page=0&size=20&query=${encodeURIComponent(debouncedQuery)}`);
        setResults(res.data.data.threats || res.data.data.items || res.data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    search();
  }, [debouncedQuery]);

  return (
    <div className="w-full h-full flex flex-col space-y-6 animate-in fade-in duration-500">
      <Helmet>
        <title>Global Threat Database - SafeSurf</title>
        <meta name="description" content="Search our global threat database for malicious URLs, domains, and IPs." />
        <link rel="canonical" href="https://safesurf.app/search" />
      </Helmet>
      
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Global Threat Database</h1>
        <p className="text-text-muted">Search and explore global threat intelligence metrics and malicious domains.</p>
      </div>
      
      <div className="relative max-w-3xl">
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

      {query ? (
        <div className="bg-bg-surface border border-border rounded-xl shadow-sm min-h-[400px]">
          {loading ? (
            <div className="flex justify-center items-center h-64"><Spinner /></div>
          ) : results.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-text-muted uppercase bg-bg-elevated border-b border-border">
                  <tr>
                    <th className="px-6 py-4">URL / Domain</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Detections</th>
                    <th className="px-6 py-4">Last Detected</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {results.map((item, i) => (
                    <tr key={i} className="hover:bg-bg-elevated transition-colors">
                      <td className="px-6 py-4 font-mono text-sm max-w-sm truncate">{item.url || item.domain}</td>
                      <td className="px-6 py-4">
                        {item.threatCategory ? (
                          <span className="text-xs font-bold px-2 py-1 rounded bg-dangerous/10 text-dangerous uppercase">
                            {item.threatCategory}
                          </span>
                        ) : (
                           <RiskBadge status={item.status || 'UNKNOWN'} />
                        )}
                      </td>
                      <td className="px-6 py-4 font-medium">{item.detectionCount ?? item.riskScore ?? 0}</td>
                      <td className="px-6 py-4 text-text-muted">
                        {new Date(item.lastDetectedAt || item.lastSeen || item.scannedAt || Date.now()).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState message="No threats found matching your search." />
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
          <div className="lg:col-span-8 flex flex-col min-h-0">
            <ThreatTable />
          </div>
          <div className="lg:col-span-4 flex flex-col min-h-0">
            <DomainTable />
          </div>
        </div>
      )}
    </div>
  );
};
