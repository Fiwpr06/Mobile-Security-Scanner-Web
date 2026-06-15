import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useScan } from '@/hooks/useScan';
import { Spinner } from '@/components/ui/Spinner';

export const UrlInput: React.FC = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const { scanUrl, isLoading } = useScan();
  const [loadingText, setLoadingText] = useState('Checking Google Safe Browsing...');

  useEffect(() => {
    if (!isLoading) return;
    
    const steps = [
      'Checking Google Safe Browsing...',
      'Querying VirusTotal...',
      'Analyzing SSL...',
      'Running Heuristic Analysis...',
    ];
    let step = 0;
    const interval = setInterval(() => {
      step = (step + 1) % steps.length;
      setLoadingText(steps[step]);
    }, 800);

    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      triggerShake();
      return;
    }

    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = `https://${targetUrl}`;
      setUrl(targetUrl);
    }

    try {
      new URL(targetUrl);
    } catch {
      setError('Please enter a valid URL starting with http or https');
      triggerShake();
      return;
    }

    if (/^(https?:\/\/)?(10\.|172\.(1[6-9]|2[0-9]|3[0-1])\.|192\.168\.|127\.|localhost)/.test(targetUrl)) {
      setError('Private IP addresses cannot be scanned');
      triggerShake();
      return;
    }

    await scanUrl(targetUrl);
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  return (
    <div className="w-full max-w-2xl relative">
      <form onSubmit={handleSubmit} className="relative flex items-center w-full">
        <label htmlFor="url-input" className="sr-only">URL to scan</label>
        <input
          id="url-input"
          type="text"
          value={url}
          onChange={(e) => { setUrl(e.target.value); setError(''); }}
          disabled={isLoading}
          placeholder="https://example.com"
          aria-label="URL to scan"
          className="w-full h-14 pl-6 pr-32 bg-bg-surface border border-border rounded-full text-text-primary font-mono placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
        />
        <button
          type="submit"
          disabled={isLoading}
          aria-label="Scan URL"
          className={`absolute right-2 h-10 px-6 bg-primary hover:bg-primary-dark text-white rounded-full font-medium flex items-center transition-all disabled:opacity-80 disabled:cursor-not-allowed ${shake ? 'animate-bounce' : ''}`}
        >
          {isLoading ? (
            <Spinner size="sm" className="text-white" />
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Scan
            </>
          )}
        </button>
      </form>
      
      {error && (
        <p className="absolute -bottom-6 left-6 text-xs text-dangerous animate-in fade-in">
          {error}
        </p>
      )}

      {isLoading && (
        <div className="absolute -bottom-8 w-full flex items-center justify-center">
          <p className="text-xs text-primary animate-pulse">{loadingText}</p>
        </div>
      )}
    </div>
  );
};
