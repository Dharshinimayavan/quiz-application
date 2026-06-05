import axios from 'axios';
import { getToken, logout } from './authService';

// Base URL — uses Vite proxy in dev (see vite.config.js), direct URL in prod

/**
 * Axios instance with JWT Authorization header automatically attached.
 */
const api = axios.create({
  baseURL: '/api',
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 – token expired, force logout
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ---- Quiz APIs ----------------------------------------------------------

export const getQuizzes = () => api.get('/quizzes');
export const getQuizById = (id) => api.get(`/quizzes/${id}`);
export const getQuizQuestions = (id) => api.get(`/quizzes/${id}/questions`);

// ---- Attempt APIs -------------------------------------------------------

export const startAttempt = (quizId) => api.post(`/attempts/start/${quizId}`);
export const submitAttempt = (data) => api.post('/attempts/submit', data);

// ---- Result APIs --------------------------------------------------------

export const getMyResults = () => api.get('/results/my-results');

// ---- Admin Quiz APIs ----------------------------------------------------

export const adminCreateQuiz = (data) => api.post('/admin/quizzes', data);
export const adminUpdateQuiz = (id, data) => api.put(`/admin/quizzes/${id}`, data);
export const adminDeleteQuiz = (id) => api.delete(`/admin/quizzes/${id}`);

// ---- Admin Question APIs ------------------------------------------------

export const adminCreateQuestion = (data) => api.post('/admin/questions', data);
export const adminUpdateQuestion = (id, data) => api.put(`/admin/questions/${id}`, data);
export const adminDeleteQuestion = (id) => api.delete(`/admin/questions/${id}`);

// ---- Admin User & Result APIs -------------------------------------------

export const adminGetUsers = () => api.get('/admin/users');
export const adminGetResults = () => api.get('/admin/results');

export default api;
