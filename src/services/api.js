/**
 * Central API service for backend communication.
 * baseURL: http://localhost:5000
 * All responses expected as { success: true, data } or { success: false, message }.
 */

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Centralized response handling: unwrap data and throw on API error
api.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && body.success === false && body.message) {
      return Promise.reject(new Error(body.message));
    }
    return response;
  },
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      (error.response?.status ? `Request failed (${error.response.status})` : 'Network error');
    return Promise.reject(new Error(message));
  }
);

// --- Auth ---
export const authApi = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }).then((res) => res.data),

  register: (payload) =>
    api.post('/auth/register', payload).then((res) => res.data),
};

// --- Appointments ---
export const appointmentsApi = {
  create: (payload) =>
    api.post('/appointments', payload).then((res) => res.data),

  getAll: () =>
    api.get('/appointments').then((res) => res.data),

  getQueue: () =>
    api.get('/appointments/queue').then((res) => res.data),
};

// --- Beds ---
export const bedsApi = {
  getAll: () =>
    api.get('/beds').then((res) => res.data),

  updateAvailability: (id, isAvailable) =>
    api.patch(`/beds/${id}`, { isAvailable }).then((res) => res.data),
};

export default api;
