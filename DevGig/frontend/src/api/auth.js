import api from './client'

export const authService = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
  refresh: (data) => api.post('/auth/refresh/', data),
  me: () => api.get('/auth/me/'),
  updateMe: (data) => api.patch('/auth/me/', data),
  getFreelancers: () => api.get('/freelancers/'),
  getFreelancer: (id) => api.get(`/freelancers/${id}/`),
}
