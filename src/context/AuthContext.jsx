import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  loginUser,
  registerUser,
  getProfile,
  updateProfile,
  changePassword,
  forgotPassword,
  resetPassword,
  addAddress,
  deleteAddress
} from '../services/authApi';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const savedToken = localStorage.getItem('token');
      if (savedToken) {
        try {
          const res = await getProfile();
          if (res.success && res.data?.user) {
            setUser(res.data.user);
            localStorage.setItem('user', JSON.stringify(res.data.user));
          }
        } catch (err) {
          console.warn('Session expired, logging out:', err.message);
          setUser(null);
          setToken(null);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials) => {
    const res = await loginUser(credentials);
    if (res.success && res.data) {
      const { user: userData, token: userToken } = res.data;
      setUser(userData);
      setToken(userToken);
      localStorage.setItem('token', userToken);
      localStorage.setItem('user', JSON.stringify(userData));
      return res;
    }
  };

  const register = async (userData) => {
    const res = await registerUser(userData);
    if (res.success && res.data) {
      const { user: newUser, token: userToken } = res.data;
      setUser(newUser);
      setToken(userToken);
      localStorage.setItem('token', userToken);
      localStorage.setItem('user', JSON.stringify(newUser));
      return res;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateUserProfile = async (data) => {
    const res = await updateProfile(data);
    if (res.success && res.data?.user) {
      setUser(res.data.user);
      localStorage.setItem('user', JSON.stringify(res.data.user));
    }
    return res;
  };

  const changeUserPassword = async (data) => {
    const res = await changePassword(data);
    if (res.success && res.data?.token) {
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
    }
    return res;
  };

  const requestForgotPassword = async (email) => {
    return await forgotPassword(email);
  };

  const resetUserPassword = async (tokenVal, newPassword) => {
    const res = await resetPassword(tokenVal, newPassword);
    if (res.success && res.data?.token) {
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
    }
    return res;
  };

  const addUserAddress = async (addr) => {
    const res = await addAddress(addr);
    if (res.success && res.data?.addresses) {
      setUser(prev => ({ ...prev, addresses: res.data.addresses }));
    }
    return res;
  };

  const removeUserAddress = async (addressId) => {
    const res = await deleteAddress(addressId);
    if (res.success && res.data?.addresses) {
      setUser(prev => ({ ...prev, addresses: res.data.addresses }));
    }
    return res;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAdmin: user?.role === 'admin',
        isCustomer: user?.role === 'customer',
        login,
        register,
        logout,
        updateUserProfile,
        changeUserPassword,
        requestForgotPassword,
        resetUserPassword,
        addUserAddress,
        removeUserAddress
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
