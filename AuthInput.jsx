import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * AuthInput Component
 * High-quality reusable input with floating labels
 * Phase 7: Authentication & Security UI
 */

const AuthInput = ({
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  icon: IconComponent,
  error,
  disabled = false,
  placeholder,
  autoComplete,
  required = false,
  name,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const hasValue = value && value.length > 0;
  const isFloating = isFocused || hasValue;

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) {
      onBlur(e);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="relative">
      {/* Input Container */}
      <div className="relative">
        {/* Icon (Left) */}
        {IconComponent && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
            <IconComponent
              className={`h-5 w-5 transition-colors ${
                error
                  ? 'text-red-400'
                  : isFocused
                  ? 'text-primary-400'
                  : 'text-gray-500'
              }`}
            />
          </div>
        )}

        {/* Input Field */}
        <input
          type={inputType}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          placeholder={isFloating ? placeholder : ''}
          autoComplete={autoComplete}
          required={required}
          className={`
            w-full rounded-xl px-4 py-4 font-poppins text-sm text-white
            bg-dark-panel/50 backdrop-blur-xl
            border-2 transition-all duration-300
            ${IconComponent ? 'pl-12' : ''}
            ${type === 'password' ? 'pr-12' : ''}
            ${
              error
                ? 'border-red-500 focus:border-red-400 focus:ring-4 focus:ring-red-500/20'
                : isFocused
                ? 'border-primary-500 focus:border-primary-400 focus:ring-4 focus:ring-primary-500/20 shadow-neon-primary'
                : 'border-white/10 hover:border-white/20'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            focus:outline-none
          `}
        />

        {/* Floating Label */}
        <motion.label
          initial={false}
          animate={{
            top: isFloating ? '0.5rem' : '50%',
            y: isFloating ? 0 : '-50%',
            fontSize: isFloating ? '0.75rem' : '0.875rem',
            color: error
              ? '#f87171'
              : isFocused
              ? '#818cf8'
              : isFloating
              ? '#9ca3af'
              : '#6b7280',
          }}
          transition={{ duration: 0.2 }}
          className={`
            absolute left-4 pointer-events-none font-poppins
            ${IconComponent ? 'left-12' : 'left-4'}
          `}
        >
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </motion.label>

        {/* Password Toggle (Right) */}
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
          >
            {showPassword ? (
              <LucideIcons.EyeOff className="h-5 w-5" />
            ) : (
              <LucideIcons.Eye className="h-5 w-5" />
            )}
          </button>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-2 flex items-center gap-2"
        >
          <LucideIcons.AlertCircle className="h-4 w-4 text-red-400" />
          <span className="font-opensans text-xs text-red-400">{error}</span>
        </motion.div>
      )}

      {/* Neon Glow Effect on Error */}
      {error && (
        <div className="absolute inset-0 -z-10 rounded-xl bg-red-500/10 blur-xl" />
      )}

      {/* Neon Glow Effect on Focus */}
      {isFocused && !error && (
        <div className="absolute inset-0 -z-10 rounded-xl bg-primary-500/10 blur-xl" />
      )}
    </div>
  );
};

AuthInput.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['text', 'email', 'password', 'tel', 'number']),
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  icon: PropTypes.elementType,
  error: PropTypes.string,
  disabled: PropTypes.bool,
  placeholder: PropTypes.string,
  autoComplete: PropTypes.string,
  required: PropTypes.bool,
  name: PropTypes.string,
};

export default AuthInput;
