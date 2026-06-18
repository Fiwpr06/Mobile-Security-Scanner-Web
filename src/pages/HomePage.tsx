import React, { useEffect } from 'react';
import { Shield } from 'lucide-react';
import { UrlInput } from '@/components/scanner/UrlInput';
import { ScanResult } from '@/components/scanner/ScanResult';
import { ScanHistory } from '@/components/scanner/ScanHistory';
import { useScan } from '@/hooks/useScan';
import { Helmet } from 'react-helmet-async';

export const HomePage: React.FC = () => {
  const { result, loadHistory } = useScan();

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return (
    <div className="flex-1 flex flex-col items-center pt-12 md:pt-24 pb-12 w-full">
      <Helmet>
        <title>SafeSurf - Check URL Security</title>
        <meta name="description" content="Instantly check URLs for malware, phishing, and other security threats." />
        <link rel="canonical" href="https://safesurf.app/" />
      </Helmet>
      <div className="mb-10 text-center animate-in slide-in-from-top-4 fade-in duration-500">
        <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
          <Shield className="w-16 h-16 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Is this URL safe?</h1>
        <p className="text-text-muted text-lg max-w-xl mx-auto">
          Paste any link below to check it against multiple security databases instantly.
        </p>
      </div>

      <UrlInput />

      {result && <ScanResult result={result} />}

      <ScanHistory />
    </div>
  );
};
