import axios from 'axios';

const API_URL = '/api/auth';

/** Store auth data in localStorage */
export function saveAuth(data) {
  localStorage.setItem('token', data.token);
  localStorage.setItem('name', data.name);
  localStorage.setItem('email', data.email);
  localStorage.setItem('role', data.role);
}

export function getToken() {
  return localStorage.getItem('token');
}

export function getRole() {
  return localStorage.getItem('role');
}

export function getName() {
  return localStorage.getItem('name');
}

export function getEmail() {
  return localStorage.getItem('email');
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('name');
  localStorage.removeItem('email');
  localStorage.removeItem('role');
}

export async function login(email, password) {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  return response.data;
}

export async function register(name, email, password) {
  const response = await axios.post(`${API_URL}/register`, { name, email, password });
  return response.data;
}
