import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { RiskBadge } from '../scanner/RiskBadge';
import { Spinner } from '../ui/Spinner';
import { EmptyState } from '../ui/EmptyState';
import { Pagination } from '../ui/Pagination';

interface Threat {
  url: string;
  threatCategory: string;
  detectionCount: number;
  lastDetectedAt: string;
}

export const ThreatTable: React.FC = () => {
  const [threats, setThreats] = useState<Threat[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchThreats = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/api/v1/threats/top?page=${page}&pageSize=20`);
        setThreats(res.data.data.threats || []);
        const total = res.data.data.total || 0;
        setTotalPages(Math.max(1, Math.ceil(total / 20)));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchThreats();
  }, [page]);

  if (loading) return <div className="p-8 flex justify-center"><Spinner /></div>;
  if (threats.length === 0) return <EmptyState message="No threats found." />;

  return (
    <div className="bg-bg-surface border border-border rounded-xl shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-text-primary">Recent Threats & Domains</h3>
      </div>
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-text-muted uppercase bg-bg-elevated">
            <tr>
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">URL</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Detections</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {threats.map((threat, idx) => (
              <tr key={idx} className="hover:bg-bg-elevated transition-colors">
                <td className="px-4 py-3 font-medium">{page * 20 + idx + 1}</td>
                <td className="px-4 py-3 font-mono text-xs max-w-[200px] truncate" title={threat.url}>
                  {threat.url}
                </td>
                <td className="px-4 py-3">{threat.threatCategory}</td>
                <td className="px-4 py-3"><RiskBadge status={threat.threatCategory} /></td>
                <td className="px-4 py-3">{threat.detectionCount}</td>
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
