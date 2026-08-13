import api from './api';

export const getDashboardStats = () => api.get('/admin/dashboard');
export const getCouponsAdmin = () => api.get('/coupons');
export const createCouponAdmin = (data) => api.post('/coupons', data);
export const deleteCouponAdmin = (id) => api.delete(`/coupons/${id}`);
