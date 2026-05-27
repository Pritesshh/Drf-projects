import api from './api'

export const hostelService = {
  list: (params) => api.get('/hostels/', { params }),

  featured: () => api.get('/hostels/featured/'),

  detail: (slug) => api.get(`/hostels/${slug}/`),

  cities: () => api.get('/cities/'),

  amenities: () => api.get('/amenities/'),

  rooms: (slug) => api.get(`/hostels/${slug}/rooms/`),

  reviews: (slug) => api.get(`/hostels/${slug}/reviews/`),

  createReview: (slug, data) =>
    api.post(`/hostels/${slug}/reviews/`, data),
}
