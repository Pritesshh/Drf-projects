import api from './client'

export const gigService = {
  list: (params) => api.get('/gigs/', { params }),
  detail: (id) => api.get(`/gigs/${id}/`),
  create: (data) => api.post('/gigs/', data),
  update: (id, data) => api.patch(`/gigs/${id}/`, data),
  delete: (id) => api.delete(`/gigs/${id}/`),
  myGigs: () => api.get('/gigs/my/'),
  myProposals: () => api.get('/gigs/proposals/'),
  proposals: (gigId) => api.get(`/gigs/${gigId}/proposals/`),
  submitProposal: (gigId, data) => api.post(`/gigs/${gigId}/proposals/`, data),
  manageProposals: (gigId) => api.get(`/gigs/${gigId}/proposals/manage/`),
  updateStatus: (id, status) => api.patch(`/gigs/${id}/status/`, { status }),
}
