import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import {
  getCart as fetchCartApi,
  addToCart as addToCartApi,
  updateCartQuantity as updateCartQuantityApi,
  removeFromCart as removeFromCartApi,
  applyCoupon as applyCouponApi,
  removeCoupon as removeCouponApi,
  clearCart as clearCartApi
} from '../services/cartApi';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [totals, setTotals] = useState({ subtotal: 0, discount: 0, total: 0 });
  const [loading, setLoading] = useState(false);

  const userId = user?._id;

  const loadCart = async () => {
    if (!userId) {
      setCart(null);
      setTotals({ subtotal: 0, discount: 0, total: 0 });
      return;
    }
    setLoading(true);
    try {
      const res = await fetchCartApi();
      if (res.success && res.data) {
        setCart(res.data.cart);
        setTotals(res.data.totals);
      }
    } catch (err) {
      console.warn('Failed to load cart:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [userId]);

  const addItem = async (productId, variantName = '', quantity = 1) => {
    setLoading(true);
    try {
      const res = await addToCartApi({ productId, variantName, quantity });
      if (res.success && res.data) {
        setCart(res.data.cart);
        setTotals(res.data.totals);
      }
      return res;
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    const res = await updateCartQuantityApi({ itemId, quantity });
    if (res.success && res.data) {
      setCart(res.data.cart);
      setTotals(res.data.totals);
    }
    return res;
  };

  const removeItem = async (itemId) => {
    const res = await removeFromCartApi(itemId);
    if (res.success && res.data) {
      setCart(res.data.cart);
      setTotals(res.data.totals);
    }
    return res;
  };

  const applyCouponCode = async (code) => {
    const res = await applyCouponApi(code);
    if (res.success && res.data) {
      setCart(res.data.cart);
      setTotals(res.data.totals);
    }
    return res;
  };

  const removeCouponCode = async () => {
    const res = await removeCouponApi();
    if (res.success && res.data) {
      setCart(res.data.cart);
      setTotals(res.data.totals);
    }
    return res;
  };

  const clearAllCart = async () => {
    const res = await clearCartApi();
    if (res.success && res.data) {
      setCart(res.data.cart);
      setTotals({ subtotal: 0, discount: 0, total: 0 });
    }
    return res;
  };

  const itemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        totals,
        loading,
        itemCount,
        addItem,
        updateQuantity,
        removeItem,
        applyCouponCode,
        removeCouponCode,
        clearAllCart,
        refreshCart: loadCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
