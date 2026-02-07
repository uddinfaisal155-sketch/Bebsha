import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import useSettings from '../../hooks/useSettings';
import GlassCard from '../ui/GlassCard';

/**
 * SecurityTab Component
 * Password management with validation
 * Phase 6: Settings & Configuration
 */

const SecurityTab = () => {
  const { validatePassword } = useSettings();

  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [focusedField, setFocusedField] = useState(null);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Handle input change
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Check current password
    if (!formData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }

    // Check new password
    if (!formData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else {
      const passwordValidation = validatePassword(formData.newPassword);
      if (!passwordValidation.valid) {
        newErrors.newPassword = passwordValidation.errors[0];
      }
    }

    // Check password match
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle password change
  const handlePasswordChange = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setSuccess(false);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In Phase 28, this will make an API call
    // For now, just simulate success
    setLoading(false);
    setSuccess(true);
    
    // Clear form
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });

    // Hide success message after 3 seconds
    setTimeout(() => setSuccess(false), 3000);
  };

  // Check if field has value or is focused (for floating label)
  const hasValue = (fieldName) => {
    return formData[fieldName] || focusedField === fieldName;
  };

  // Get password strength
  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: '', color: '' };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;

    if (strength <= 2) return { strength: 33, label: 'Weak', color: 'bg-red-500' };
    if (strength <= 4) return { strength: 66, label: 'Medium', color: 'bg-yellow-500' };
    return { strength: 100, label: 'Strong', color: 'bg-green-500' };
  };

  const passwordStrength = getPasswordStrength(formData.newPassword);

  return (
    <div className="space-y-6">
      {/* Change Password */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Change Password
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Update your password to keep your account secure
          </p>
        </div>

        <div className="space-y-6">
          {/* Current Password */}
          <div className="relative">
            <input
              type={showPasswords.current ? 'text' : 'password'}
              value={formData.currentPassword}
              onChange={(e) => handleChange('currentPassword', e.target.value)}
              onFocus={() => setFocusedField('currentPassword')}
              onBlur={() => setFocusedField(null)}
              className={`glass-input w-full rounded-xl px-4 pt-6 pb-2 pr-12 font-poppins text-sm text-white backdrop-blur-xl transition-all ${
                errors.currentPassword ? 'border-red-500' : ''
              }`}
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('currentPassword')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Current Password *
            </label>
            <button
              type="button"
              onClick={() => togglePasswordVisibility('current')}
              className="absolute right-4 top-4 text-gray-500 hover:text-white transition-colors"
            >
              {showPasswords.current ? (
                <LucideIcons.EyeOff className="h-5 w-5" />
              ) : (
                <LucideIcons.Eye className="h-5 w-5" />
              )}
            </button>
            {errors.currentPassword && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-1 flex items-center gap-1 font-opensans text-xs text-red-400"
              >
                <LucideIcons.AlertCircle className="h-3 w-3" />
                {errors.currentPassword}
              </motion.p>
            )}
          </div>

          {/* New Password */}
          <div className="relative">
            <input
              type={showPasswords.new ? 'text' : 'password'}
              value={formData.newPassword}
              onChange={(e) => handleChange('newPassword', e.target.value)}
              onFocus={() => setFocusedField('newPassword')}
              onBlur={() => setFocusedField(null)}
              className={`glass-input w-full rounded-xl px-4 pt-6 pb-2 pr-12 font-poppins text-sm text-white backdrop-blur-xl transition-all ${
                errors.newPassword ? 'border-red-500' : ''
              }`}
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('newPassword')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              New Password *
            </label>
            <button
              type="button"
              onClick={() => togglePasswordVisibility('new')}
              className="absolute right-4 top-4 text-gray-500 hover:text-white transition-colors"
            >
              {showPasswords.new ? (
                <LucideIcons.EyeOff className="h-5 w-5" />
              ) : (
                <LucideIcons.Eye className="h-5 w-5" />
              )}
            </button>
            {errors.newPassword && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-1 flex items-center gap-1 font-opensans text-xs text-red-400"
              >
                <LucideIcons.AlertCircle className="h-3 w-3" />
                {errors.newPassword}
              </motion.p>
            )}

            {/* Password Strength Indicator */}
            {formData.newPassword && !errors.newPassword && (
              <div className="mt-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-opensans text-xs text-gray-400">
                    Password Strength
                  </span>
                  <span className={`font-opensans text-xs ${
                    passwordStrength.strength === 100 ? 'text-green-400' :
                    passwordStrength.strength === 66 ? 'text-yellow-400' :
                    'text-red-400'
                  }`}>
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${passwordStrength.strength}%` }}
                    className={`h-full ${passwordStrength.color}`}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showPasswords.confirm ? 'text' : 'password'}
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              onFocus={() => setFocusedField('confirmPassword')}
              onBlur={() => setFocusedField(null)}
              className={`glass-input w-full rounded-xl px-4 pt-6 pb-2 pr-12 font-poppins text-sm text-white backdrop-blur-xl transition-all ${
                errors.confirmPassword ? 'border-red-500' : ''
              }`}
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('confirmPassword')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Confirm New Password *
            </label>
            <button
              type="button"
              onClick={() => togglePasswordVisibility('confirm')}
              className="absolute right-4 top-4 text-gray-500 hover:text-white transition-colors"
            >
              {showPasswords.confirm ? (
                <LucideIcons.EyeOff className="h-5 w-5" />
              ) : (
                <LucideIcons.Eye className="h-5 w-5" />
              )}
            </button>
            {errors.confirmPassword && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-1 flex items-center gap-1 font-opensans text-xs text-red-400"
              >
                <LucideIcons.AlertCircle className="h-3 w-3" />
                {errors.confirmPassword}
              </motion.p>
            )}

            {/* Password Match Indicator */}
            {formData.confirmPassword && formData.newPassword && !errors.confirmPassword && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-1 flex items-center gap-1 font-opensans text-xs text-green-400"
              >
                <LucideIcons.CheckCircle className="h-3 w-3" />
                Passwords match
              </motion.p>
            )}
          </div>

          {/* Password Requirements */}
          <div className="glass-panel rounded-lg p-4">
            <p className="font-poppins text-sm font-semibold text-white mb-3">
              Password Requirements
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 font-opensans text-xs text-gray-400">
                <LucideIcons.CheckCircle className={`h-4 w-4 ${
                  formData.newPassword.length >= 8 ? 'text-green-400' : 'text-gray-600'
                }`} />
                At least 8 characters
              </li>
              <li className="flex items-center gap-2 font-opensans text-xs text-gray-400">
                <LucideIcons.CheckCircle className={`h-4 w-4 ${
                  /[A-Z]/.test(formData.newPassword) ? 'text-green-400' : 'text-gray-600'
                }`} />
                One uppercase letter
              </li>
              <li className="flex items-center gap-2 font-opensans text-xs text-gray-400">
                <LucideIcons.CheckCircle className={`h-4 w-4 ${
                  /[a-z]/.test(formData.newPassword) ? 'text-green-400' : 'text-gray-600'
                }`} />
                One lowercase letter
              </li>
              <li className="flex items-center gap-2 font-opensans text-xs text-gray-400">
                <LucideIcons.CheckCircle className={`h-4 w-4 ${
                  /[0-9]/.test(formData.newPassword) ? 'text-green-400' : 'text-gray-600'
                }`} />
                One number
              </li>
              <li className="flex items-center gap-2 font-opensans text-xs text-gray-400">
                <LucideIcons.CheckCircle className={`h-4 w-4 ${
                  /[!@#$%^&*]/.test(formData.newPassword) ? 'text-green-400' : 'text-gray-600'
                }`} />
                One special character (!@#$%^&*)
              </li>
            </ul>
          </div>
        </div>
      </GlassCard>

      {/* Two-Factor Authentication */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Two-Factor Authentication
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Add an extra layer of security to your account
          </p>
        </div>

        <div className="flex items-center justify-between glass-panel rounded-lg p-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/20">
              <LucideIcons.Shield className="h-6 w-6 text-primary-400" />
            </div>
            <div>
              <p className="font-poppins text-sm font-semibold text-white">
                Enable 2FA
              </p>
              <p className="font-opensans text-xs text-gray-400">
                Use authenticator app for additional security
              </p>
            </div>
          </div>
          <button className="rounded-lg glass-panel px-4 py-2 font-poppins text-sm text-white hover:bg-white/10 transition-colors">
            Setup
          </button>
        </div>
      </GlassCard>

      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-lg border-l-4 border-green-500 p-4"
        >
          <div className="flex items-center gap-3">
            <LucideIcons.CheckCircle className="h-5 w-5 text-green-400" />
            <p className="font-opensans text-sm text-green-400">
              Password changed successfully!
            </p>
          </div>
        </motion.div>
      )}

      {/* Change Password Button */}
      <div className="flex items-center justify-end">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePasswordChange}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl gradient-primary px-6 py-3 font-poppins text-sm font-semibold text-white shadow-neon-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {loading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <LucideIcons.Loader2 className="h-5 w-5" />
              </motion.div>
              Changing Password...
            </>
          ) : success ? (
            <>
              <LucideIcons.Check className="h-5 w-5" />
              Changed!
            </>
          ) : (
            <>
              <LucideIcons.Lock className="h-5 w-5" />
              Change Password
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
};

export default SecurityTab;
