import api from './client'

export const adminService = {
  dashboard: () => api.get('/admin/dashboard/'),
  users: () => api.get('/admin/users/'),
  banUser: (userId, action) => api.post(`/admin/users/${userId}/ban/`, { action }),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}/delete/`),
  freelancers: () => api.get('/admin/freelancers/'),
  verifyFreelancer: (freelancerId, verified) => api.post(`/admin/freelancers/${freelancerId}/verify/`, { verified }),
}
