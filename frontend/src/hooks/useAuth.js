// src/hooks/useAuth.js
import { useState, useEffect } from 'react';
import { authAPI } from '../services/api';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const userData = JSON.parse(atob(token.split('.')[1]));
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      console.log('🔐 Attempting login...');
      const response = await authAPI.login({
        email: credentials.email,
        password: credentials.password
      });
      console.log('📡 Login API response:', response);
      
      if (response.success) {
        // ENHANCED: Ensure token is properly stored and returned
        console.log('💾 Storing token:', response.token);
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        
        // ENHANCED: Verify token storage
        const storedToken = localStorage.getItem('token');
        console.log('✅ Token storage verified:', !!storedToken);
        
        console.log('✅ Login successful, user:', response.user);
        console.log('🎯 User role:', response.user.role);
        setUser(response.user);
        
        // ENHANCED: Return both user and token in the expected format
        return { 
          success: true, 
          user: {
            ...response.user,
            token: response.token // Ensure token is included in user object
          }
        };
      }
      console.log('❌ Login failed:', response.message);
      return { success: false, error: response.message };
    } catch (error) {
      console.error('💥 Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      if (response.success) {
        return { success: true, message: response.message };
      }
      return { success: false, error: response.message };
    } catch (error) {
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };
};