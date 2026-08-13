import { useState } from 'react';
import { postNLFilter, postRecommendations, postShoppingAssistant, getReviewSummary } from '../services/aiApi';

export const useAI = () => {
  const [loading, setLoading] = useState(false);

  const runNLFilter = async (query) => {
    setLoading(true);
    try {
      return await postNLFilter(query);
    } finally {
      setLoading(false);
    }
  };

  const getRecommendations = async (productId, categoryId) => {
    setLoading(true);
    try {
      return await postRecommendations(productId, categoryId);
    } finally {
      setLoading(false);
    }
  };

  const askAssistant = async (message, context = {}) => {
    setLoading(true);
    try {
      return await postShoppingAssistant(message, context);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviewSummary = async (productId) => {
    setLoading(true);
    try {
      return await getReviewSummary(productId);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    runNLFilter,
    getRecommendations,
    askAssistant,
    fetchReviewSummary
  };
};
