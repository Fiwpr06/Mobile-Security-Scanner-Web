import React from 'react';
import { ScanResult } from '@/types';

interface SourceBreakdownProps {
  sources: ScanResult['sources'];
}

export const SourceBreakdown: React.FC<SourceBreakdownProps> = ({ sources }) => {
  return (
    <div className="mt-4 pt-4 border-t border-border space-y-3">
      <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
        Source Breakdown
      </h4>
      
      {sources.googleSafeBrowsing && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-primary">Google Safe Browsing</span>
          <span className={sources.googleSafeBrowsing.flagged ? 'text-dangerous font-medium' : 'text-safe'}>
            {sources.googleSafeBrowsing.flagged 
              ? `● FLAGGED ${sources.googleSafeBrowsing.threatType ? `(${sources.googleSafeBrowsing.threatType})` : ''}` 
              : '✓ Clean'}
          </span>
        </div>
      )}

      {sources.virusTotal && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-primary">VirusTotal</span>
          <span className={sources.virusTotal.malicious > 0 ? 'text-dangerous font-medium' : 'text-safe'}>
            {sources.virusTotal.malicious} malicious / {sources.virusTotal.totalEngines} total
          </span>
        </div>
      )}

      {sources.abuseIpDb && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-primary">AbuseIPDB</span>
          <span className={sources.abuseIpDb.confidenceScore > 50 ? 'text-suspicious font-medium' : 'text-text-muted'}>
            Confidence: {sources.abuseIpDb.confidenceScore}% · {sources.abuseIpDb.countryCode}
          </span>
        </div>
      )}

      {sources.ssl && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-primary">SSL Certificate</span>
          <span className={!sources.ssl.isValid || sources.ssl.isExpired ? 'text-dangerous font-medium' : 'text-safe'}>
            {!sources.ssl.isValid ? '✗ Invalid' : '✓ Valid'}
            {sources.ssl.isExpired ? ' · ✗ Expired' : ''}
          </span>
        </div>
      )}

      {sources.heuristic && (
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-primary">Heuristic Analysis</span>
          <span className={sources.heuristic.riskScore > 50 ? 'text-suspicious font-medium' : 'text-text-muted'}>
            Score: {sources.heuristic.riskScore}
            {sources.heuristic.findings.length > 0 && ` — "${sources.heuristic.findings[0]}"`}
          </span>
        </div>
      )}
    </div>
  );
};
