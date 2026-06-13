import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { SearchPage } from './pages/SearchPage';
import { MaintenancePage } from './pages/MaintenancePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useAuthStore } from './store/authStore';
import { useConfigStore } from './store/configStore';
import { Spinner } from './components/ui/Spinner';
import { ErrorBoundary } from './components/layout/ErrorBoundary';

export const App: React.FC = () => {
  const { register } = useAuthStore();
  const { fetchConfig, isMaintenanceMode, isLoading: configLoading } = useConfigStore();
  const [initLoading, setInitLoading] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      setInitLoading(true);
      await register();
      await fetchConfig();
      setInitLoading(false);
    };

    initializeApp();
  }, [register, fetchConfig]);

  if (initLoading || configLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center">
        <Spinner size="lg" className="mb-4" />
        <p className="text-text-muted font-medium tracking-wide animate-pulse">Initializing SafeSurf...</p>
      </div>
    );
  }

  if (isMaintenanceMode) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<MaintenancePage />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="maintenance" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
