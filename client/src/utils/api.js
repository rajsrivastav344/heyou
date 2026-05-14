import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const getProjects     = (params) => api.get('/projects', { params });
export const getProject      = (slug)   => api.get(`/projects/${slug}`);
export const getServices     = ()       => api.get('/services');
export const getTestimonials = ()       => api.get('/testimonials');
export const getJournal      = (params) => api.get('/journal', { params });
export const getClients      = ()       => api.get('/clients');
export const submitContact   = (data)   => api.post('/contact', data);

export default api;
