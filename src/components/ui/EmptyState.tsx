import React from 'react';
import { Shield } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
  subMessage?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ 
  message = 'No data available.',
  subMessage = 'Everything looks secure and quiet right now.'
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-in zoom-in duration-500">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-150 animate-pulse"></div>
        <div className="relative bg-bg-surface border border-border p-4 rounded-2xl shadow-xl">
          <Shield className="w-12 h-12 text-primary opacity-80" />
        </div>
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-2">{message}</h3>
      <p className="text-sm text-text-muted max-w-sm">{subMessage}</p>
    </div>
  );
};
