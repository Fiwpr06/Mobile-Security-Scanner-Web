import React from 'react';
import { PenTool } from 'lucide-react';
import { useConfigStore } from '@/store/configStore';

export const MaintenancePage: React.FC = () => {
  const { config } = useConfigStore();

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4">
      <div className="bg-bg-surface border border-border rounded-2xl p-8 max-w-md w-full text-center shadow-xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
          <PenTool className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight mb-4">Under Maintenance</h1>
        <p className="text-text-muted mb-6">
          {config?.maintenanceMessage || "SafeSurf is currently undergoing scheduled maintenance. Please check back later."}
        </p>
        <div className="h-1 w-full bg-bg-elevated rounded overflow-hidden">
          <div className="h-full bg-primary w-1/3 animate-[pulse_2s_ease-in-out_infinite] rounded"></div>
        </div>
      </div>
    </div>
  );
};
