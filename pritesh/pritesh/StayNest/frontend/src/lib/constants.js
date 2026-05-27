export const GENDER_OPTIONS = [
  { value: '', label: 'All' },
  { value: 'boys', label: 'Boys Only' },
  { value: 'girls', label: 'Girls Only' },
  { value: 'co-living', label: 'Co-Living' },
]

export const SORT_OPTIONS = [
  { value: '', label: 'Recommended' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'starting_price', label: 'Price: Low to High' },
  { value: '-starting_price', label: 'Price: High to Low' },
]

export const BOOKING_STATUS = {
  pending: { label: 'Pending', variant: 'warning' },
  confirmed: { label: 'Confirmed', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'danger' },
  completed: { label: 'Completed', variant: 'info' },
}

export const CITY_IMAGES = {
  Bangalore: 'https://images.unsplash.com/photo-1596178060671-1c2fac586c6f?w=600',
  Mumbai: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600',
  Delhi: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600',
  Chennai: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600',
  Hyderabad: 'https://images.unsplash.com/photo-1589553435480-1c6cc86ae94c?w=600',
  Pune: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600',
  Kolkata: 'https://images.unsplash.com/photo-1558431382-27e303110255?w=600',
  Jaipur: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600',
}

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Hostels', path: '/hostels' },
  { label: 'Dashboard', path: '/dashboard', auth: true },
]
