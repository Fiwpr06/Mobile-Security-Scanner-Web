import { create } from 'zustand';
import api from '@/lib/api';

interface AuthState {
  deviceId: string | null;
  token: string | null;
  isAuthenticated: boolean;
  register: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  deviceId: localStorage.getItem('safesurf_device_id'),
  token: localStorage.getItem('safesurf_token'),
  isAuthenticated: !!localStorage.getItem('safesurf_token'),

  register: async () => {
    try {
      let deviceId = get().deviceId;
      if (!deviceId) {
        deviceId = crypto.randomUUID();
        localStorage.setItem('safesurf_device_id', deviceId);
        set({ deviceId });
      }

      const response = await api.post('/api/v1/auth/register', {
        deviceId,
        platform: 'web',
        appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
      });

      const { accessToken } = response.data.data;
      localStorage.setItem('safesurf_token', accessToken);
      
      set({ token: accessToken, isAuthenticated: true });
    } catch (error) {
      console.error('Failed to register device:', error);
      set({ isAuthenticated: false, token: null });
    }
  },

  logout: () => {
    localStorage.removeItem('safesurf_token');
    set({ token: null, isAuthenticated: false });
  },
}));
