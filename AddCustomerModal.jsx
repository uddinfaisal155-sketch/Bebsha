import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';
import GlassCard from '../ui/GlassCard';
import toast from 'react-hot-toast';

/**
 * AddCustomerModal Component
 * Clean form with floating labels and validation
 * Phase 4: CRM & Loyalty System
 */

const AddCustomerModal = ({ isOpen, onClose }) => {
  const { addCustomer } = useCustomer();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  // Validation rules
  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Invalid email address';
        return '';
      
      case 'phone':
        if (!value.trim()) return 'Phone number is required';
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(value)) return 'Invalid phone number';
        if (value.replace(/\D/g, '').length < 10) return 'Phone must be at least 10 digits';
        return '';
      
      case 'address':
        // Optional field
        return '';
      
      case 'notes':
        // Optional field
        return '';
      
      default:
        return '';
    }
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle blur (validate on field exit)
  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
    setFocusedField(null);
  };

  // Validate entire form
  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form', {
        duration: 3000,
        position: 'top-center',
      });
      return;
    }

    // Add customer
    const newCustomer = addCustomer(formData);
    
    toast.success(`Customer ${newCustomer.name} added successfully!`, {
      duration: 3000,
      position: 'top-center',
      icon: '✅',
    });

    // Reset form and close modal
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      notes: '',
    });
    setErrors({});
    onClose();
  };

  // Handle close
  const handleClose = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      notes: '',
    });
    setErrors({});
    onClose();
  };

  // Check if field has value or is focused (for floating label)
  const hasValue = (fieldName) => {
    return formData[fieldName] || focusedField === fieldName;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-hidden"
          >
            <GlassCard className="p-6 overflow-y-auto max-h-[90vh]">
              {/* Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
                    <LucideIcons.UserPlus className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-anton text-xl tracking-wide text-white">
                      ADD NEW CUSTOMER
                    </h3>
                    <p className="font-opensans text-sm text-gray-400">
                      Enter customer information
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <LucideIcons.X className="h-6 w-6" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={handleBlur}
                    className={`glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white transition-all ${
                      errors.name ? 'border-red-500' : ''
                    }`}
                    placeholder=" "
                  />
                  <label
                    className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                      hasValue('name')
                        ? 'top-2 text-xs text-primary-400'
                        : 'top-4 text-sm text-gray-500'
                    }`}
                  >
                    Full Name *
                  </label>
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1 flex items-center gap-1 font-opensans text-xs text-red-400"
                    >
                      <LucideIcons.AlertCircle className="h-3 w-3" />
                      {errors.name}
                    </motion.p>
                  )}
                </div>

                {/* Email and Phone Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Email Field */}
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={handleBlur}
                      className={`glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white transition-all ${
                        errors.email ? 'border-red-500' : ''
                      }`}
                      placeholder=" "
                    />
                    <label
                      className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                        hasValue('email')
                          ? 'top-2 text-xs text-primary-400'
                          : 'top-4 text-sm text-gray-500'
                      }`}
                    >
                      Email Address *
                    </label>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 flex items-center gap-1 font-opensans text-xs text-red-400"
                      >
                        <LucideIcons.AlertCircle className="h-3 w-3" />
                        {errors.email}
                      </motion.p>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={handleBlur}
                      className={`glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white transition-all ${
                        errors.phone ? 'border-red-500' : ''
                      }`}
                      placeholder=" "
                    />
                    <label
                      className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                        hasValue('phone')
                          ? 'top-2 text-xs text-primary-400'
                          : 'top-4 text-sm text-gray-500'
                      }`}
                    >
                      Phone Number *
                    </label>
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1 flex items-center gap-1 font-opensans text-xs text-red-400"
                      >
                        <LucideIcons.AlertCircle className="h-3 w-3" />
                        {errors.phone}
                      </motion.p>
                    )}
                  </div>
                </div>

                {/* Address Field */}
                <div className="relative">
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('address')}
                    onBlur={handleBlur}
                    className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white transition-all"
                    placeholder=" "
                  />
                  <label
                    className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                      hasValue('address')
                        ? 'top-2 text-xs text-primary-400'
                        : 'top-4 text-sm text-gray-500'
                    }`}
                  >
                    Address (Optional)
                  </label>
                </div>

                {/* Notes Field */}
                <div className="relative">
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('notes')}
                    onBlur={handleBlur}
                    rows={3}
                    className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white transition-all resize-none"
                    placeholder=" "
                  />
                  <label
                    className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                      hasValue('notes')
                        ? 'top-2 text-xs text-primary-400'
                        : 'top-4 text-sm text-gray-500'
                    }`}
                  >
                    Notes (Optional)
                  </label>
                </div>

                {/* Info Box */}
                <div className="glass-panel rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <LucideIcons.Info className="h-5 w-5 text-primary-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-poppins text-sm text-white mb-1">
                        Loyalty Program
                      </p>
                      <p className="font-opensans text-xs text-gray-400">
                        New customers automatically start with Bronze tier. They'll earn 1 loyalty point for every $10 spent.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="flex-1 rounded-xl glass-panel px-4 py-3 font-poppins text-sm text-white hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl gradient-primary px-4 py-3 font-poppins text-sm font-semibold text-white shadow-neon-primary transition-all hover:shadow-neon-primary"
                  >
                    Add Customer
                  </button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AddCustomerModal;
