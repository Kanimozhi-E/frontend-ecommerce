import { useState, useEffect } from 'react';
import { getProducts, getProductById, getCategories } from '../services/productApi';

export const useProducts = (params = {}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1 });

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getProducts(params);
      if (res.success && res.data) {
        const productList = Array.isArray(res.data) ? res.data : res.data.products || [];
        setProducts(productList);
        if (res.data.pagination || res.meta) {
          setMeta(res.data.pagination || res.meta);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [JSON.stringify(params)]);

  return { products, loading, error, meta, refetch: fetchProducts };
};
