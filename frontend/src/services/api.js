import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  adminLogin: (credentials) => api.post('/admin/login', credentials),
  projectHeadLogin: (credentials) => api.post('/projecthead/login', credentials),
};

// Project Head API calls
export const projectHeadAPI = {
  create: (data) => api.post('/projecthead', data),
  getAll: () => api.get('/projecthead'),
};

// Employee API calls
export const employeeAPI = {
  create: (data) => api.post('/employee', data),
  getAll: () => api.get('/employee'),
};

// Project API calls
export const projectAPI = {
  create: (data) => api.post('/project', data),
  getAll: () => api.get('/project'),
  updateStatus: (id, status) => api.put(`/project/${id}`, { workingStatus: status }),
};

// Asset API calls
export const assetAPI = {
  create: (data) => api.post('/asset', data),
  getAll: () => api.get('/asset'),
};

export default api;
