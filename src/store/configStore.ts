import { create } from 'zustand';
import api from '@/lib/api';
import { AppConfig } from '@/types';

interface ConfigState {
  config: AppConfig | null;
  isLoading: boolean;
  isMaintenanceMode: boolean;
  fetchConfig: () => Promise<void>;
}

export const useConfigStore = create<ConfigState>((set) => ({
  config: null,
  isLoading: true,
  isMaintenanceMode: false,

  fetchConfig: async () => {
    set({ isLoading: true });
    try {
      const response = await api.get('/api/v1/config');
      const config = response.data.data;
      
      if (config.maintenance) {
        set({ isMaintenanceMode: true });
      }
      
      set({ config, isLoading: false });
    } catch (error: any) {
      console.error('Failed to fetch config:', error);
      if (error.response?.status === 503) {
        set({ isMaintenanceMode: true });
      }
      set({ isLoading: false });
    }
  },
}));
