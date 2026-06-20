import React, { useState } from 'react';
import { ScanResult as IScanResult } from '@/types';
import { RiskBadge } from './RiskBadge';
import { SourceBreakdown } from './SourceBreakdown';
import { ReportModal } from './ReportModal';
import toast from 'react-hot-toast';

interface ScanResultProps {
  result: IScanResult;
}

export const ScanResult: React.FC<ScanResultProps> = ({ result }) => {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const copyUrl = () => {
    navigator.clipboard.writeText(result.url);
    toast.success('URL copied to clipboard');
  };


  const strokeDashoffset = 100 - result.riskScore;

  return (
    <div className="w-full max-w-2xl mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {result.status === 'UNKNOWN' && (
        <div className="mb-4 p-4 bg-suspicious/10 border border-suspicious/50 rounded-lg flex items-start text-sm text-text-primary">
          <span className="mr-3 text-lg">⚠️</span>
          <p>Safety could not be verified for this URL. Treat it as potentially unsafe until confirmed.</p>
        </div>
      )}
      <div className="bg-bg-surface border border-border rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <RiskBadge status={result.status} className="text-sm px-3 py-1.5" />
          <div className="flex items-center text-sm">
            <span className="text-text-muted mr-2">Risk Score:</span>
            <div className="relative w-8 h-8 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-bg-elevated"
                  strokeWidth="3"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={`stroke-current ${result.riskScore > 50 ? 'text-dangerous' : 'text-safe'}`}
                  strokeWidth="3"
                  strokeDasharray="100, 100"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="absolute text-[10px] font-bold">{result.riskScore}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="py-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="truncate pr-4 flex-1">
          <span className="text-text-muted text-sm mr-2">🔗</span>
          <span className="font-mono text-sm text-primary hover:underline cursor-pointer truncate" onClick={copyUrl}>
            {result.url}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {result.status === 'SAFE' && (
            <a 
              href={result.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs px-3 py-1.5 bg-safe/20 hover:bg-safe/30 text-safe rounded transition-colors flex items-center justify-center font-medium"
            >
              Open Web
            </a>
          )}
          <button onClick={copyUrl} className="text-xs px-3 py-1.5 bg-bg-elevated hover:bg-border rounded text-text-primary transition-colors">
            Copy
          </button>
          <button onClick={() => setIsReportModalOpen(true)} className="text-xs px-3 py-1.5 border border-border hover:bg-bg-elevated rounded text-text-primary transition-colors">
            Report
          </button>
        </div>
      </div>

      <div className="flex items-center text-xs text-text-muted mt-2 mb-4 space-x-4">
        <span>Scanned: {new Date(result.scannedAt).toLocaleTimeString()}</span>
        <span>·</span>
        <span>{result.scanTimeMs}ms</span>
        <span>·</span>
        <span>Cached: {result.isCached ? 'Yes' : 'No'}</span>
      </div>

      <SourceBreakdown sources={result.sources} />
      </div>
      
      <ReportModal 
        isOpen={isReportModalOpen} 
        onClose={() => setIsReportModalOpen(false)} 
        url={result.url} 
        status={result.status} 
      />
    </div>
  );
};
