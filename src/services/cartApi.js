import api from './api';

export const getCart = () => api.get('/cart');
export const addToCart = (data) => api.post('/cart/add', data);
export const updateCartQuantity = (data) => api.put('/cart/update', data);
export const removeFromCart = (itemId) => api.delete(`/cart/item/${itemId}`);
export const applyCoupon = (code) => api.post('/cart/coupon', { code });
export const removeCoupon = () => api.delete('/cart/coupon');
export const clearCart = () => api.delete('/cart/clear');

export const getWishlist = () => api.get('/wishlist');
export const toggleWishlist = (productId) => api.post('/wishlist/toggle', { productId });
