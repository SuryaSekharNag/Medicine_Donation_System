import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; 

export const login = (email, password) =>
  axios.post(`${API_URL}/auth/login`, { email, password });

export const register = (name, email, password, role) =>
  axios.post(`${API_URL}/auth/register`, { name, email, password, role });

export const getInventory = (token) =>
  axios.get(`${API_URL}/meds`, { headers: { Authorization: `Bearer ${token}` } });

export const addMedicine = (token, formData) =>
  axios.post(`${API_URL}/meds`, formData, { headers: { Authorization: `Bearer ${token}` } });

export const getRequests = (token) =>
  axios.get(`${API_URL}/requests`, { headers: { Authorization: `Bearer ${token}` } });

export const addRequest = (token, formData) =>
  axios.post(`${API_URL}/requests`, formData, { headers: { Authorization: `Bearer ${token}` } });

export const getAuditLogs = (token) =>
  axios.get(`${API_URL}/events`, { headers: { Authorization: `Bearer ${token}` } });
