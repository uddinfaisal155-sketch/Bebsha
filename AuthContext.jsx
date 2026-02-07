import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * AuthContext
 * The Gatekeeper - Manages authentication state
 * Simulates JWT-style authentication (Backend-ready for Phase 28)
 * Phase 7: Authentication & Security UI
 */

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

const STORAGE_KEY = 'bebsha_auth';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const session = JSON.parse(stored);
          
          // Check if session is still valid
          const now = Date.now();
          if (session.expiresAt && now < session.expiresAt) {
            setUser(session.user);
          } else {
            // Session expired
            localStorage.removeItem(STORAGE_KEY);
          }
        }
      } catch (err) {
        console.error('Error checking session:', err);
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();
  }, []);

  /**
   * Simulate API login call
   * In Phase 28, this will be: axios.post('/api/auth/login', { email, password })
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} Login result
   */
  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API delay (2 seconds)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Validate credentials (hardcoded for Phase 7)
      // In Phase 28, this validation happens on the backend
      if (email === 'admin@bebsha.com' && password === '123456') {
        // Create JWT-style session object
        const user = {
          id: 'user_001',
          email: email,
          name: 'Sarah Mitchell',
          role: 'admin',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
          permissions: ['read', 'write', 'delete', 'admin'],
        };

        const session = {
          user,
          token: `fake_jwt_${Date.now()}_${Math.random().toString(36)}`, // Fake JWT token
          refreshToken: `fake_refresh_${Date.now()}_${Math.random().toString(36)}`,
          expiresAt: Date.now() + SESSION_DURATION,
          createdAt: Date.now(),
        };

        // Save to localStorage (simulates server-side session)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        
        setUser(user);
        setIsLoading(false);

        // Redirect to dashboard
        navigate('/');

        return {
          success: true,
          user,
          message: 'Login successful',
        };
      } else {
        // Invalid credentials
        throw new Error('Invalid email or password');
      }
    } catch (err) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      setIsLoading(false);
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  };

  /**
   * Register new user
   * In Phase 28: axios.post('/api/auth/register', userData)
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} Registration result
   */
  const register = async (userData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Validate required fields
      if (!userData.fullName || !userData.email || !userData.password) {
        throw new Error('All fields are required');
      }

      if (userData.password !== userData.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        throw new Error('Invalid email address');
      }

      // Password strength validation
      if (userData.password.length < 8) {
        throw new Error('Password must be at least 8 characters');
      }

      // Create new user object
      const newUser = {
        id: `user_${Date.now()}`,
        email: userData.email,
        name: userData.fullName,
        shopName: userData.shopName,
        role: 'owner',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
        permissions: ['read', 'write', 'admin'],
      };

      const session = {
        user: newUser,
        token: `fake_jwt_${Date.now()}_${Math.random().toString(36)}`,
        refreshToken: `fake_refresh_${Date.now()}_${Math.random().toString(36)}`,
        expiresAt: Date.now() + SESSION_DURATION,
        createdAt: Date.now(),
      };

      // Save to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      
      setUser(newUser);
      setIsLoading(false);

      // Redirect to dashboard
      navigate('/');

      return {
        success: true,
        user: newUser,
        message: 'Account created successfully',
      };
    } catch (err) {
      const errorMessage = err.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      setIsLoading(false);
      
      return {
        success: false,
        error: errorMessage,
      };
    }
  };

  /**
   * Logout user
   * In Phase 28: axios.post('/api/auth/logout')
   */
  const logout = async () => {
    setIsLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Clear localStorage
      localStorage.removeItem(STORAGE_KEY);
      
      // Clear user state
      setUser(null);
      setError(null);
      setIsLoading(false);

      // Redirect to login
      navigate('/login');

      return {
        success: true,
        message: 'Logged out successfully',
      };
    } catch (err) {
      console.error('Logout error:', err);
      setIsLoading(false);
      return {
        success: false,
        error: 'Logout failed',
      };
    }
  };

  /**
   * Refresh session token
   * In Phase 28: axios.post('/api/auth/refresh', { refreshToken })
   */
  const refreshSession = async () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return false;

      const session = JSON.parse(stored);
      
      // Create new session with extended expiration
      const newSession = {
        ...session,
        token: `fake_jwt_${Date.now()}_${Math.random().toString(36)}`,
        expiresAt: Date.now() + SESSION_DURATION,
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSession));
      return true;
    } catch (err) {
      console.error('Refresh session error:', err);
      return false;
    }
  };

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  const isAuthenticated = () => {
    return user !== null;
  };

  /**
   * Check if user has specific permission
   * @param {string} permission - Permission to check
   * @returns {boolean}
   */
  const hasPermission = (permission) => {
    if (!user || !user.permissions) return false;
    return user.permissions.includes(permission);
  };

  /**
   * Forgot password
   * In Phase 28: axios.post('/api/auth/forgot-password', { email })
   * @param {string} email - User email
   */
  const forgotPassword = async (email) => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error('Invalid email address');
      }

      setIsLoading(false);
      return {
        success: true,
        message: 'Password reset link sent to your email',
      };
    } catch (err) {
      const errorMessage = err.message || 'Failed to send reset link';
      setError(errorMessage);
      setIsLoading(false);
      return {
        success: false,
        error: errorMessage,
      };
    }
  };

  /**
   * Reset password
   * In Phase 28: axios.post('/api/auth/reset-password', { token, password })
   * @param {string} token - Reset token
   * @param {string} password - New password
   */
  const resetPassword = async (token, password) => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (password.length < 8) {
        throw new Error('Password must be at least 8 characters');
      }

      setIsLoading(false);
      return {
        success: true,
        message: 'Password reset successfully',
      };
    } catch (err) {
      const errorMessage = err.message || 'Failed to reset password';
      setError(errorMessage);
      setIsLoading(false);
      return {
        success: false,
        error: errorMessage,
      };
    }
  };

  const value = {
    // State
    user,
    isLoading,
    error,

    // Actions
    login,
    register,
    logout,
    refreshSession,
    forgotPassword,
    resetPassword,

    // Queries
    isAuthenticated,
    hasPermission,

    // Setters
    setError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
