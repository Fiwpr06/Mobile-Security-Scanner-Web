import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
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

import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { HistoryPage } from './pages/HistoryPage';

export const App: React.FC = () => {
  const { registerDevice } = useAuthStore();
  const { fetchConfig, isMaintenanceMode, isLoading: configLoading } = useConfigStore();
  const [initLoading, setInitLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const initializeApp = async () => {
      if (isMounted) {
        setInitLoading(true);
      }

      const maxRetries = 5;
      const retryDelayMs = 2000;

      for (let attempt = 1; attempt <= maxRetries; attempt++) {
        if (!isMounted) return;

        try {
          // Both are deduplicated, if either throws, we catch and retry
          await registerDevice();
          await fetchConfig();
          break; // Break the loop if both succeed
        } catch (error) {
          console.error(`Initialization attempt ${attempt} failed:`, error);
          if (attempt === maxRetries) {
            toast.error('Failed to connect to SafeSurf servers. Please check if backend is running.');
          } else {
            // Wait before next attempt
            await new Promise((resolve) => setTimeout(resolve, retryDelayMs));
          }
        }
      }

      if (isMounted) {
        setInitLoading(false);
      }
    };

    initializeApp();

    return () => {
      isMounted = false;
    };
  }, [registerDevice, fetchConfig]);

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
            <Route path="history" element={<HistoryPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="maintenance" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
