import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ScanHistoryTable } from '@/components/dashboard/ScanHistoryTable';
import { useAuthStore } from '@/store/authStore';
import { Navigate } from 'react-router-dom';

export const HistoryPage: React.FC = () => {
  const { user } = useAuthStore();

  // Protect this route for logged-in users only
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 w-full h-full flex flex-col">
      <Helmet>
        <title>Scan History - SafeSurf</title>
        <meta name="description" content="View your personal scan history." />
        <link rel="canonical" href="https://safesurf.app/history" />
      </Helmet>
      
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Your Scan History</h1>
      </div>

      <div className="flex-1 min-h-0 bg-bg-surface border border-border rounded-xl shadow-sm p-4">
        <ScanHistoryTable />
      </div>
    </div>
  );
};
