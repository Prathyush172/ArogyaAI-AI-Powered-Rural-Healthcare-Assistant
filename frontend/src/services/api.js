import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('arogya_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('arogya_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateMe: (data) => api.put('/auth/me', data),
};

export const symptomsAPI = {
  analyze: (data) => api.post('/symptoms/analyze', data),
  getHistory: () => api.get('/symptoms/history'),
};

export const recordsAPI = {
  create: (data) => api.post('/records', data),
  getAll: () => api.get('/records'),
  update: (id, data) => api.put(`/records/${id}`, data),
  delete: (id) => api.delete(`/records/${id}`),
  getProfile: () => api.get('/records/profile'),
  getAllPatients: () => api.get('/records/all-patients'),
};

export const remindersAPI = {
  create: (data) => api.post('/reminders', data),
  getAll: () => api.get('/reminders'),
  update: (id, data) => api.put(`/reminders/${id}`, data),
  delete: (id) => api.delete(`/reminders/${id}`),
  toggle: (id) => api.patch(`/reminders/${id}/toggle`),
  getToday: () => api.get('/reminders/today'),
};

export const prescriptionsAPI = {
  upload: (formData) => api.post('/prescriptions/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAll: () => api.get('/prescriptions'),
  delete: (id) => api.delete(`/prescriptions/${id}`),
};

export const chatbotAPI = {
  sendMessage: (message) => api.post('/chatbot/message', { message }),
  getSuggestions: () => api.get('/chatbot/suggestions'),
};

export const adminAPI = {
  getAllPatients: () => api.get('/auth/patients'),
};

export default api;
