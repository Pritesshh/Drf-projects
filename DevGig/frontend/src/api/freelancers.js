import api from './client'

export const freelancerService = {
  list: (params) => api.get('/freelancers/', { params }),
  detail: (id) => api.get(`/freelancers/${id}/`),
  myProfile: () => api.get('/freelancers/profile/'),
  updateProfile: (data) => api.patch('/freelancers/profile/', data),
  saved: () => api.get('/freelancers/saved/'),
  saveFreelancer: (freelancer_id) => api.post('/freelancers/saved/', { freelancer_id }),
  unsaveFreelancer: (id) => api.delete(`/freelancers/saved/${id}/`),
  dashboard: () => api.get('/freelancers/dashboard/'),
  me: () => api.get('/freelancers/me/'),
}
