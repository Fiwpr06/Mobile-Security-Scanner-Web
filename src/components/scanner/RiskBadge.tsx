import React from 'react';
import { ShieldCheck, AlertTriangle, ShieldX, HelpCircle } from 'lucide-react';
import { RiskStatus } from '@/types';

interface RiskBadgeProps {
  status: RiskStatus | string;
  className?: string;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ status, className = '' }) => {
  const configMap: Record<string, { color: string; icon: any; text: string }> = {
    SAFE: { color: 'bg-safe', icon: ShieldCheck, text: 'Safe' },
    SUSPICIOUS: { color: 'bg-suspicious text-black', icon: AlertTriangle, text: 'Suspicious' },
    DANGEROUS: { color: 'bg-dangerous', icon: ShieldX, text: 'Dangerous' },
    UNKNOWN: { color: 'bg-unknown', icon: HelpCircle, text: 'Unknown' },
    MALWARE: { color: 'bg-dangerous', icon: ShieldX, text: 'Malware' },
    PHISHING: { color: 'bg-dangerous', icon: ShieldX, text: 'Phishing' },
  };

  const config = configMap[status] || { color: 'bg-unknown', icon: HelpCircle, text: status || 'Unknown' };

  const Icon = config.icon;

  return (
    <span
      role="status"
      aria-label={`Status: ${config.text}`}
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${config.color} ${className}`}
    >
      <Icon className="w-3.5 h-3.5 mr-1" />
      {config.text}
    </span>
  );
};
