import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

export const studentAPI = {
  getAll: () => API.get('/students'),
  getById: (id) => API.get(`/students/${id}`),
  create: (data) => API.post('/students', data),
  update: (id, data) => API.put(`/students/${id}`, data),
  delete: (id) => API.delete(`/students/${id}`),
};

export const teacherAPI = {
  getAll: () => API.get('/teachers'),
  getById: (id) => API.get(`/teachers/${id}`),
  create: (data) => API.post('/teachers', data),
  update: (id, data) => API.put(`/teachers/${id}`, data),
  delete: (id) => API.delete(`/teachers/${id}`),
};

export const attendanceAPI = {
  getAll: (params) => API.get('/attendance', { params }),
  getByStudent: (studentId) => API.get(`/attendance/student/${studentId}`),
  mark: (data) => API.post('/attendance', data),
  markBulk: (data) => API.post('/attendance/bulk', data),
  delete: (id) => API.delete(`/attendance/${id}`),
};

export const resultAPI = {
  getAll: (params) => API.get('/results', { params }),
  getByStudent: (studentId) => API.get(`/results/student/${studentId}`),
  create: (data) => API.post('/results', data),
  update: (id, data) => API.put(`/results/${id}`, data),
  delete: (id) => API.delete(`/results/${id}`),
};

export default API;
