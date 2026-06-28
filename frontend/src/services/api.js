import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const UPLOADS_BASE = import.meta.env.VITE_UPLOADS_BASE || 'http://localhost:5000';

export const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const pw = sessionStorage.getItem('admin_pw');
  if (pw) config.headers['x-admin-password'] = pw;
  return config;
});

export const assetUrl = (p) => {
  if (!p) return '';
  if (p.startsWith('http')) return p;
  return `${UPLOADS_BASE}${p}`;
};

// ---------- API methods ----------
export const ProjectsAPI = {
  list:   () => api.get('/projects').then(r => r.data),
  get:    (id) => api.get(`/projects/${id}`).then(r => r.data),
  create: (data) => api.post('/projects', data).then(r => r.data),
  update: (id, data) => api.put(`/projects/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/projects/${id}`).then(r => r.data),
  upload: (file) => {
    const fd = new FormData(); fd.append('image', file);
    return api.post('/projects/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
  },
};
export const SkillsAPI      = { list: () => api.get('/skills').then(r => r.data) };
export const EducationAPI   = { list: () => api.get('/education').then(r => r.data) };
export const ExperiencesAPI = { list: () => api.get('/experiences').then(r => r.data) };
export const ResumeAPI      = {
  get:    () => api.get('/resume').then(r => r.data),
  update: (data) => api.put('/resume', data).then(r => r.data),
};
export const ContactAPI = {
  send:   (data) => api.post('/contact', data).then(r => r.data),
  list:   () => api.get('/contact').then(r => r.data),
  remove: (id) => api.delete(`/contact/${id}`).then(r => r.data),
};
export const AuthAPI = {
  login: (password) => api.post('/auth/login', { password }).then(r => r.data),
};
