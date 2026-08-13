import api from './api';

export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const registerUser = (userData) => api.post('/auth/register', userData);
export const getProfile = () => api.get('/auth/me');
export const updateProfile = (data) => api.put('/auth/profile', data);
export const changePassword = (data) => api.put('/auth/change-password', data);
export const forgotPassword = (email) => api.post('/auth/forgot-password', { email });
export const resetPassword = (token, newPassword) => api.post(`/auth/reset-password/${token}`, { newPassword });
export const addAddress = (address) => api.post('/auth/address', address);
export const deleteAddress = (addressId) => api.delete(`/auth/address/${addressId}`);
