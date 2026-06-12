export type RiskStatus = 'SAFE' | 'SUSPICIOUS' | 'DANGEROUS' | 'UNKNOWN';

export interface ScanResult {
  url: string;
  riskScore: number;
  status: RiskStatus;
  sources: {
    googleSafeBrowsing?: { flagged: boolean; threatType?: string };
    virusTotal?: { malicious: number; suspicious: number; harmless: number; totalEngines: number };
    abuseIpDb?: { confidenceScore: number; countryCode: string; isTor: boolean };
    ssl?: { isValid: boolean; isExpired: boolean };
    heuristic?: { riskScore: number; findings: string[] };
    securitySnacksFlagged?: boolean;
  };
  scanTimeMs: number;
  isCached: boolean;
  scannedAt: string;
}

export interface AppConfig {
  weights: { google: number; virusTotal: number; abuseIpDb: number };
  thresholds: { safe: number; suspicious: number };
  timeoutMs: number;
  maintenance: boolean;
  maintenanceMessage: string | null;
  minimumAppVersion: string;
  featureFlags: { enableHeuristics: boolean };
  offlineThreatList: string[];
}

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
  requestId: string;
}

export interface ScanHistoryItem {
  url: string;
  status: RiskStatus;
  riskScore: number;
  scannedAt: string;
}
