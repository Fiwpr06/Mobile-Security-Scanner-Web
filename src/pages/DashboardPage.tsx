import React from 'react';
import { ShieldAlert, Ban, Activity, ShieldCheck } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { ThreatTable } from '@/components/dashboard/ThreatTable';
import { DomainTable } from '@/components/dashboard/DomainTable';
import { useStats } from '@/hooks/useStats';
import { Helmet } from 'react-helmet-async';

export const DashboardPage: React.FC = () => {
  const { stats, error } = useStats();

  return (
    <div className="space-y-6 animate-in fade-in duration-500 w-full h-full flex flex-col">
      <Helmet>
        <title>Threat Intelligence Dashboard - SafeSurf</title>
        <meta name="description" content="View top malicious URLs, dangerous domains, and global security threat statistics." />
        <link rel="canonical" href="https://safesurf.app/dashboard" />
      </Helmet>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Threat Intelligence</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Scans" value={error ? '-' : (stats?.totalScans ?? '...')} icon={Activity} />
        <StatCard title="Dangerous URLs Found" value={error ? '-' : (stats?.dangerousUrlsFound ?? '...')} icon={ShieldAlert} />
        <StatCard title="Threats Blocked Today" value={error ? '-' : (stats?.threatsBlockedToday ?? '...')} icon={Ban} />
        <StatCard title="Active Threat Signatures" value={error ? '-' : (stats?.activeThreatSignatures ?? '...')} icon={ShieldCheck} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        <div className="lg:col-span-8 flex flex-col min-h-0">
          <ThreatTable />
        </div>
        <div className="lg:col-span-4 flex flex-col min-h-0">
          <DomainTable />
        </div>
      </div>
    </div>
  );
};
