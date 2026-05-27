import api from './api'

export const adminService = {
  getStats: () => api.get('/admin/stats/'),

  listHostels: (params) => api.get('/admin/hostels/', { params }),

  updateHostel: (id, data) => api.patch(`/admin/hostels/${id}/`, data),

  deleteHostel: (id) => api.delete(`/admin/hostels/${id}/`),

  listUsers: (params) => api.get('/admin/users/', { params }),

  updateUser: (id, data) => api.patch(`/admin/users/${id}/`, data),

  toggleUserStatus: (id) => api.post(`/admin/users/${id}/toggle-status/`),

  listBookings: (params) => api.get('/admin/bookings/', { params }),

  updateBookingStatus: (id, status) =>
    api.patch(`/admin/bookings/${id}/`, { status }),
}
