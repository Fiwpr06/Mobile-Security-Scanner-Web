import React, { useState } from 'react';
import { useScan } from '@/hooks/useScan';
import { RiskBadge } from './RiskBadge';
import { Clock, ChevronDown, ChevronUp } from 'lucide-react';

export const ScanHistory: React.FC = () => {
  const { history, scanUrl } = useScan();
  const [isExpanded, setIsExpanded] = useState(true);

  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mt-8">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className="w-full flex items-center justify-between text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 hover:text-text-primary transition-colors"
      >
        <div className="flex items-center">
          <Clock className="w-4 h-4 mr-2" />
          Recent Scans
        </div>
        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      
      {isExpanded && (
        <div className="bg-bg-surface border border-border rounded-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
          {history.map((item, index) => (
            <button
              key={`${item.url}-${index}`}
              onClick={() => scanUrl(item.url)}
              className="w-full text-left flex items-center justify-between p-3 hover:bg-bg-elevated transition-colors border-b border-border last:border-0"
            >
              <div className="flex items-center space-x-3 overflow-hidden">
                <RiskBadge status={item.status} />
                <span className="font-mono text-sm text-text-primary truncate">
                  {item.url}
                </span>
              </div>
              <span className="text-xs text-text-muted whitespace-nowrap ml-4">
                {new Date(item.scannedAt).toLocaleDateString()}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
