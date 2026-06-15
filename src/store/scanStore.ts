import { create } from 'zustand';
import api from '@/lib/api';
import { ScanResult, ScanHistoryItem } from '@/types';

interface ScanState {
  result: ScanResult | null;
  isLoading: boolean;
  error: string | null;
  history: ScanHistoryItem[];
  scanUrl: (url: string) => Promise<void>;
  clearResult: () => void;
  loadHistory: () => void;
}

export const useScanStore = create<ScanState>((set, get) => ({
  result: null,
  isLoading: false,
  error: null,
  history: [],

  loadHistory: () => {
    const historyJson = localStorage.getItem('safesurf_scan_history');
    if (historyJson) {
      try {
        set({ history: JSON.parse(historyJson) });
      } catch (e) {
        console.error('Failed to parse scan history');
      }
    }
  },

  scanUrl: async (url: string) => {
    set({ isLoading: true, error: null, result: null });
    try {
      const response = await api.post('/api/v1/scan', { url });
      const result: ScanResult = response.data.data;
      
      set({ result, isLoading: false });
      
      // Update history
      const currentHistory = get().history;
      const newHistoryItem: ScanHistoryItem = {
        url: result.url,
        status: result.status,
        riskScore: result.riskScore,
        scannedAt: result.scannedAt,
      };
      
      const newHistory = [newHistoryItem, ...currentHistory.filter(h => h.url !== result.url)].slice(0, 20);
      localStorage.setItem('safesurf_scan_history', JSON.stringify(newHistory));
      set({ history: newHistory });

    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.message || 'Failed to scan URL.' 
      });
    }
  },

  clearResult: () => set({ result: null, error: null }),
}));
