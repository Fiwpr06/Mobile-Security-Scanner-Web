import { create } from 'zustand';
import api from '@/lib/api';

interface User {
  id: string;
  username: string;
}

interface AuthState {
  deviceId: string | null;
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  registerDevice: () => Promise<void>;
  registerUser: (username: string, password: string) => Promise<void>;
  loginUser: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

let registerPromise: Promise<void> | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  deviceId: localStorage.getItem('safesurf_device_id'),
  token: localStorage.getItem('safesurf_token'),
  user: localStorage.getItem('safesurf_user') ? JSON.parse(localStorage.getItem('safesurf_user') as string) : null,
  isAuthenticated: !!localStorage.getItem('safesurf_token'),

  registerDevice: async () => {
    // 1. Skip device registration if user is logged in or already has a valid token
    if (get().user || get().token) return;

    // 2. Return existing promise if registration is already in progress
    if (registerPromise) return registerPromise;

    registerPromise = (async () => {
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
        throw error; // Re-throw so caller can retry
      } finally {
        registerPromise = null;
      }
    })();

    return registerPromise;
  },

  registerUser: async (username, password) => {
    const deviceId = get().deviceId;
    const response = await api.post('/api/v1/auth/user/register', { username, password, deviceId });
    const { accessToken, userId } = response.data.data;
    localStorage.setItem('safesurf_token', accessToken);
    const userObj = { id: userId, username };
    localStorage.setItem('safesurf_user', JSON.stringify(userObj));
    set({ token: accessToken, user: userObj, isAuthenticated: true });
  },

  loginUser: async (username, password) => {
    const deviceId = get().deviceId;
    const response = await api.post('/api/v1/auth/user/login', { username, password, deviceId });
    const { accessToken, userId } = response.data.data;
    localStorage.setItem('safesurf_token', accessToken);
    const userObj = { id: userId, username };
    localStorage.setItem('safesurf_user', JSON.stringify(userObj));
    set({ token: accessToken, user: userObj, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('safesurf_token');
    localStorage.removeItem('safesurf_user');
    set({ token: null, user: null, isAuthenticated: false });
    // Re-register device as anonymous
    get().registerDevice();
  },
}));
