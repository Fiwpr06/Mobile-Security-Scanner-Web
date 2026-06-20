import React, { useState, useEffect } from 'react';
import { ShieldAlert, Ban, Activity, ShieldCheck, Search as SearchIcon } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { ThreatTable } from '@/components/dashboard/ThreatTable';
import { RiskBadge } from '@/components/scanner/RiskBadge';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { useStats } from '@/hooks/useStats';
import { Helmet } from 'react-helmet-async';
import api from '@/lib/api';

export const DashboardPage: React.FC = () => {
  const { stats, error } = useStats();
  
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery.length < 2) {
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
    <div className="space-y-6 animate-in fade-in duration-500 w-full h-full flex flex-col">
      <Helmet>
        <title>Dashboard - SafeSurf</title>
        <meta name="description" content="View your personal scan history, security threat statistics, and search global threats." />
        <link rel="canonical" href="https://safesurf.app/dashboard" />
      </Helmet>
      
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Your Dashboard</h1>
      </div>

      <div className="relative max-w-3xl">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="h-5 w-5 text-text-muted" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by URL, domain, or IP address..."
          className="w-full h-14 pl-12 pr-4 bg-bg-surface border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>

      {query.length >= 2 ? (
        <div className="bg-bg-surface border border-border rounded-xl shadow-sm min-h-[400px] flex-1">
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
                      <td className="px-6 py-4 font-mono text-sm max-w-sm truncate" title={item.url || item.domain}>{item.url || item.domain}</td>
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
            <EmptyState message={`No results for '${query}'`} />
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Total Scans" value={error ? '-' : (stats?.totalScans ?? '...')} icon={Activity} />
            <StatCard title="Dangerous URLs Found" value={error ? '-' : (stats?.dangerousUrlsFound ?? '...')} icon={ShieldAlert} />
            <StatCard title="Threats Blocked Today" value={error ? '-' : (stats?.threatsBlockedToday ?? '...')} icon={Ban} />
            <StatCard title="Active Threat Signatures" value={error ? '-' : (stats?.activeThreatSignatures ?? '...')} icon={ShieldCheck} />
          </div>

          <div className="flex flex-col flex-1 min-h-0 pb-8">
            <ThreatTable />
          </div>
        </>
      )}
    </div>
  );
};
