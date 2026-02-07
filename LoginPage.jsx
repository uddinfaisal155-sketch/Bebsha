import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthInput from '../../components/auth/AuthInput';

/**
 * LoginPage Component
 * Enterprise-grade login screen with validation
 * Phase 7: Authentication & Security UI
 */

const LoginPage = () => {
  const { login, isLoading, error: authError } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);

  // Handle input change
  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Validate email format
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
      triggerShake();
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      triggerShake();
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      triggerShake();
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      triggerShake();
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Trigger shake animation
  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const result = await login(formData.email, formData.password);
    
    if (!result.success) {
      triggerShake();
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-anton text-4xl tracking-wide text-white mb-2"
        >
          WELCOME BACK
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-opensans text-gray-400"
        >
          Sign in to continue to your dashboard
        </motion.p>
      </div>

      {/* Demo Credentials Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6 glass-panel rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <LucideIcons.Info className="h-5 w-5 text-primary-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-poppins text-sm font-semibold text-white mb-1">
              Demo Credentials
            </p>
            <p className="font-opensans text-xs text-gray-400">
              Email: <span className="text-primary-400">admin@bebsha.com</span>
              <br />
              Password: <span className="text-primary-400">123456</span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Error Message */}
      {authError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 glass-panel rounded-lg border-l-4 border-red-500 p-4"
        >
          <div className="flex items-center gap-3">
            <LucideIcons.AlertCircle className="h-5 w-5 text-red-400" />
            <p className="font-opensans text-sm text-red-400">{authError}</p>
          </div>
        </motion.div>
      )}

      {/* Login Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          x: shake ? [-10, 10, -10, 10, 0] : 0,
        }}
        transition={{ 
          opacity: { delay: 0.3 },
          y: { delay: 0.3 },
          x: { duration: 0.5 },
        }}
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Email Input */}
        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange('email')}
          icon={LucideIcons.Mail}
          error={errors.email}
          autoComplete="email"
          required
        />

        {/* Password Input */}
        <AuthInput
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange('password')}
          icon={LucideIcons.Lock}
          error={errors.password}
          autoComplete="current-password"
          required
        />

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={formData.rememberMe}
              onChange={handleChange('rememberMe')}
              className="h-4 w-4 rounded border-white/20 bg-dark-panel text-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 transition-all cursor-pointer"
            />
            <span className="font-poppins text-sm text-gray-400 group-hover:text-white transition-colors">
              Remember me
            </span>
          </label>

          <Link
            to="/forgot-password"
            className="font-poppins text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: isLoading ? 1 : 1.02 }}
          whileTap={{ scale: isLoading ? 1 : 0.98 }}
          className="w-full rounded-xl gradient-primary px-6 py-4 font-poppins text-sm font-semibold text-white shadow-lg shadow-primary-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <LucideIcons.Loader2 className="h-5 w-5" />
              </motion.div>
              <span>Signing in...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <LucideIcons.LogIn className="h-5 w-5" />
              <span>Sign In</span>
            </div>
          )}
        </motion.button>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-dark-bg px-4 font-poppins text-gray-500">
              Or continue with
            </span>
          </div>
        </div>

        {/* Social Login Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 rounded-xl glass-panel px-4 py-3 font-poppins text-sm text-white hover:bg-white/10 transition-all"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 rounded-xl glass-panel px-4 py-3 font-poppins text-sm text-white hover:bg-white/10 transition-all"
          >
            <LucideIcons.Github className="h-5 w-5" />
            GitHub
          </motion.button>
        </div>
      </motion.form>

      {/* Sign Up Link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <p className="font-opensans text-sm text-gray-400">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-primary-400 hover:text-primary-300 transition-colors"
          >
            Create one now
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
