import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { getWishlist as fetchWishlistApi, toggleWishlist as toggleWishlistApi, moveWishlistItemToCart } from '../services/wishlistApi';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(false);

  const userId = user?._id;

  const loadWishlist = async () => {
    if (!userId) {
      setWishlist(null);
      return;
    }
    setLoading(true);
    try {
      const res = await fetchWishlistApi();
      if (res.success && res.data?.wishlist) {
        setWishlist(res.data.wishlist);
      }
    } catch (err) {
      console.warn('Failed to load wishlist:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, [userId]);

  const toggleProduct = async (productId) => {
    if (!user) {
      alert('Please log in to manage your wishlist.');
      return;
    }
    try {
      const res = await toggleWishlistApi(productId);
      if (res.success && res.data?.wishlist) {
        setWishlist(res.data.wishlist);
      }
      return res;
    } catch (err) {
      throw err;
    }
  };

  const moveToCartAction = async (productId, variantName = '') => {
    if (!user) return;
    try {
      const res = await moveWishlistItemToCart(productId, variantName);
      if (res.success && res.data?.wishlist) {
        setWishlist(res.data.wishlist);
      }
      return res;
    } catch (err) {
      throw err;
    }
  };

  const isInWishlist = (productId) => {
    if (!wishlist || !wishlist.products) return false;
    return wishlist.products.some(p => (typeof p === 'string' ? p === productId : p._id === productId));
  };

  const wishlistCount = wishlist?.products?.length || 0;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        wishlistCount,
        toggleProduct,
        moveToCartAction,
        isInWishlist,
        refreshWishlist: loadWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
