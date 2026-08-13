import api from './api';

export const createRazorpayOrder = (data) => api.post('/orders/razorpay-order', data);
export const verifyPaymentAndCreateOrder = (data) => api.post('/orders/verify-payment', data);
export const getMyOrders = () => api.get('/orders/myorders');
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const cancelOrder = (id, reason) => api.put(`/orders/${id}/cancel`, { reason });
export const requestReturn = (id, reason) => api.put(`/orders/${id}/return`, { reason });
export const approveRefundAdmin = (id, approve, adminNote) => api.put(`/orders/${id}/approve-refund`, { approve, adminNote });

export const getAllOrdersAdmin = () => api.get('/orders/admin/all');
export const updateOrderStatusAdmin = (id, data) => api.put(`/orders/${id}/status`, data);
export const updateReturnStatusAdmin = (id, returnStatus, adminNote) => api.put(`/orders/${id}/return-status`, { returnStatus, adminNote });
