import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuthStore } from '../store/authStore';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('safesurf_token');
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      useAuthStore.getState().logout();
    } else if (status === 429) {
      toast.error('Too many requests. Please wait.');
    } else if (status === 503) {
      window.location.href = '/maintenance';
    } else if (!status) {
      toast.error('Connection failed. Check your internet.');
    }
    return Promise.reject(error);
  }
);

export default api;
