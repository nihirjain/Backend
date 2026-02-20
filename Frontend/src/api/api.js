import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// ── Experts ──
export const getExperts = (category, page = 1, limit = 8) =>
  API.get('/experts', { params: { category: category || undefined, page, limit } });

export const getExpertsSorted = (page = 1, limit = 4) =>
  API.get('/experts/sorted', { params: { page, limit } });

export const getExpertById = (id) => API.get(`/experts/${id}`);

// ── Bookings ──
export const createBooking = (data) => API.post('/bookings', data);

export const checkBooking = (expert, date, timeSlot) =>
  API.get('/bookings/check', { params: { expert, date, timeSlot } });

export const getBookingsByEmail = (email) => API.get(`/bookings/${email}`);
