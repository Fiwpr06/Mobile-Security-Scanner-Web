import React from 'react';
import { HelpCircle } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message = 'No data available.' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-text-muted">
      <HelpCircle className="w-12 h-12 mb-4 opacity-50" />
      <p className="text-sm">{message}</p>
    </div>
  );
};
