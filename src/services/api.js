import axios from 'axios';

// ✅ Load API base URL from environment variable
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// ✅ Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ✅ Automatically attach JWT token (if available)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // JWT stored after login
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Handle responses and errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Unauthorized → maybe token expired
      localStorage.removeItem('token');
      window.location.href = '/login'; // redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
