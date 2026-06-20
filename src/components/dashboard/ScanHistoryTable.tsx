import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { RiskBadge } from '../scanner/RiskBadge';
import { Spinner } from '../ui/Spinner';
import { EmptyState } from '../ui/EmptyState';
import { Pagination } from '../ui/Pagination';

interface ScanResponse {
  url: string;
  riskScore: number;
  status: string;
  scanTimeMs: number;
  scannedAt: string;
}

export const ScanHistoryTable: React.FC = () => {
  const [scans, setScans] = useState<ScanResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchScans = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/api/v1/scan/me?page=${page}&size=20`);
        setScans(res.data.data.content || []);
        setTotalPages(res.data.data.totalPages || 1);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchScans();
  }, [page]);

  if (loading) return <div className="p-8 flex justify-center"><Spinner /></div>;
  if (scans.length === 0) return <EmptyState message="No scan history found." />;

  return (
    <div className="bg-bg-surface border border-border rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border flex justify-between items-center">
        <h3 className="font-semibold text-text-primary">Your Scan History</h3>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-text-muted uppercase bg-bg-elevated">
            <tr>
              <th className="px-4 py-3">URL</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {scans.map((scan, idx) => (
              <tr key={idx} className="hover:bg-bg-elevated transition-colors">
                <td className="px-4 py-3 font-mono text-xs max-w-[200px] truncate" title={scan.url}>
                  {scan.url}
                </td>
                <td className="px-4 py-3">
                  <span className={`font-bold ${scan.riskScore > 50 ? 'text-danger' : 'text-safe'}`}>
                    {scan.riskScore}
                  </span>
                </td>
                <td className="px-4 py-3"><RiskBadge status={scan.status} /></td>
                <td className="px-4 py-3 text-text-muted text-xs">
                  {new Date(scan.scannedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border">
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
};
