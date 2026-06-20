import { create } from 'zustand';
import api from '@/lib/api';
import { AppConfig } from '@/types';

interface ConfigState {
  config: AppConfig | null;
  isLoading: boolean;
  isMaintenanceMode: boolean;
  fetchConfig: () => Promise<void>;
}

let configPromise: Promise<void> | null = null;

export const useConfigStore = create<ConfigState>((set, get) => ({
  config: null,
  isLoading: true,
  isMaintenanceMode: false,

  fetchConfig: async () => {
    // 1. Skip if config is already loaded
    if (get().config) return;

    // 2. Return existing promise if fetch is already in progress
    if (configPromise) return configPromise;

    configPromise = (async () => {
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
        throw error; // Re-throw so caller can retry
      } finally {
        configPromise = null;
      }
    })();

    return configPromise;
  },
}));
