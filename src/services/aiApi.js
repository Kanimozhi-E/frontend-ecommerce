import api from './api';

export const postNLFilter = (query) => api.post('/ai/nl-filter', { query });
export const postRecommendations = (productId, categoryId) => api.post('/ai/recommendations', { productId, categoryId });
export const postShoppingAssistant = (message, context) => api.post('/ai/assistant', { message, context });
export const getReviewSummary = (productId) => api.get(`/ai/summarize-reviews/${productId}`);
