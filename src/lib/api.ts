import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('safesurf_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const status = error.response?.status;
    if (status === 401) {
      localStorage.removeItem('safesurf_token');
      // Token cleared, authStore will handle re-registering on next check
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
