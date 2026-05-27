import api from './api'

export const bookingService = {
  list: () => api.get('/bookings/'),

  create: (data) => api.post('/bookings/', data),

  detail: (id) => api.get(`/bookings/${id}/`),

  update: (id, data) => api.patch(`/bookings/${id}/`, data),
}
