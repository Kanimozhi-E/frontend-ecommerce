import api from './api';

export const getProducts = (params) => api.get('/products', { params });
export const getProductById = (idOrSlug) => api.get(`/products/${idOrSlug}`);
export const getCategories = () => api.get('/categories');

export const createProduct = (productData) => api.post('/products', productData);
export const updateProduct = (id, productData) => api.put(`/products/${id}`, productData);
export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const createCategory = (data) => api.post('/categories', data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

export const getProductReviews = (productId) => api.get(`/reviews/product/${productId}`);
export const createReview = (reviewData) => api.post('/reviews', reviewData);
export const updateReview = (id, reviewData) => api.put(`/reviews/${id}`, reviewData);
export const deleteReview = (id) => api.delete(`/reviews/${id}`);
