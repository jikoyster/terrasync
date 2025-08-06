import axios from 'axios';

const API_BASE = 'http://localhost:3000/api';

export const getUsers = () => axios.get(`${API_BASE}/users`);
export const createUser = (data) => axios.post(`${API_BASE}/users`, data);
export const updateUser = (id, data) => axios.put(`${API_BASE}/users/${id}`, data);
export const deleteUser = (id) => axios.delete(`${API_BASE}/users/${id}`);

export const getZones = () => axios.get(`${API_BASE}/zones`);
export const createZone = (data) => axios.post(`${API_BASE}/zones`, data);
export const updateZone = (id, data) => axios.put(`${API_BASE}/zones/${id}`, data);
export const deleteZone = (id) => axios.delete(`${API_BASE}/zones/${id}`);


