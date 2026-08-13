import api from './api';

export const getRecommendedForYou = (viewedIds = [], limit = 4) =>
  api.get('/recommendations/recommended-for-you', {
    params: {
      viewedIds: Array.isArray(viewedIds) ? viewedIds.join(',') : viewedIds,
      limit
    }
  });

export const getSimilarProducts = (productId, limit = 4) =>
  api.get(`/recommendations/similar/${productId}`, { params: { limit } });

export const getFrequentlyBoughtTogether = (productId, limit = 4) =>
  api.get(`/recommendations/frequently-bought-together/${productId}`, { params: { limit } });

export const getRecentlyViewed = (ids = [], limit = 6) =>
  api.get('/recommendations/recently-viewed', {
    params: {
      ids: Array.isArray(ids) ? ids.join(',') : ids,
      limit
    }
  });
