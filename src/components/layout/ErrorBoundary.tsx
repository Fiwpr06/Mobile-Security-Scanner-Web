import React from 'react';
import { ErrorBoundary as ReactErrorBoundary, FallbackProps } from 'react-error-boundary';
import { ShieldX } from 'lucide-react';

const ErrorFallback: React.FC<FallbackProps> = ({ error, resetErrorBoundary }) => {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4">
      <div className="bg-bg-surface border border-border rounded-2xl p-8 max-w-md w-full text-center shadow-xl">
        <div className="inline-flex items-center justify-center p-4 bg-dangerous/10 rounded-full mb-6">
          <ShieldX className="w-12 h-12 text-dangerous" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight mb-4 text-dangerous">System Error</h1>
        <p className="text-text-muted mb-6 text-sm overflow-hidden text-ellipsis">
          {error instanceof Error ? error.message : (typeof error === 'string' ? error : 'An unexpected error occurred while running the application.')}
        </p>
        <button
          onClick={resetErrorBoundary}
          className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors w-full"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export const ErrorBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ReactErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        window.location.reload();
      }}
    >
      {children}
    </ReactErrorBoundary>
  );
};
