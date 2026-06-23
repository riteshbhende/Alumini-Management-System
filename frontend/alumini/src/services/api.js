import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT auth tokens
api.interceptors.request.use(
  (config) => {
    // Attempt to load from storage or custom auth store
    const token = localStorage.getItem('token') || '';
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for unified error management (e.g. 401 unauth resets)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;
      if (status === 401) {
        localStorage.removeItem('token');
        // Do not force window.location.href redirects during standard SPA interactions,
        // let the route guard or Redux handle auth updates gracefully.
      }
    }
    return Promise.reject(error);
  }
);

export default api;
