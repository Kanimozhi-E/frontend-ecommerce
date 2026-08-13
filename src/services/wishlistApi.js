import api from './api';

export const getWishlist = () => api.get('/wishlist');
export const toggleWishlist = (productId) => api.post('/wishlist/toggle', { productId });
export const moveWishlistItemToCart = (productId, variantName = '') => api.post('/wishlist/move-to-cart', { productId, variantName });
