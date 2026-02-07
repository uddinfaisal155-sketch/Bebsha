import { useState, useEffect, useCallback } from 'react';

/**
 * useSettings Hook
 * Manages application settings with localStorage persistence
 * Backend-ready structure for Phase 28 (PUT /api/settings)
 * Phase 6: Settings & Configuration
 */

const STORAGE_KEY = 'bebsha_settings';

const DEFAULT_SETTINGS = {
  // Store Information
  storeName: 'BEBSHA Premium Store',
  currency: 'USD',
  currencySymbol: '$',
  taxRate: 15,
  
  // User Profile
  ownerName: 'Sarah Mitchell',
  ownerEmail: 'sarah@bebsha.com',
  ownerPhone: '+1 (555) 234-5678',
  ownerBio: 'Store Owner & Entrepreneur',
  ownerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  
  // Theme & Display
  themeMode: 'dark',
  language: 'en',
  dateFormat: 'MM/DD/YYYY',
  timeFormat: '12h',
  
  // Notifications
  emailNotifications: true,
  smsNotifications: true,
  orderNotifications: true,
  lowStockAlerts: true,
  customerNotifications: true,
  marketingEmails: false,
  
  // Security
  twoFactorEnabled: false,
  sessionTimeout: 30,
  
  // Business Settings
  businessType: 'retail',
  timezone: 'America/New_York',
  fiscalYearStart: 'January',
  
  // Updated timestamp
  lastUpdated: new Date().toISOString(),
};

export const useSettings = () => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const loadSettings = () => {
      try {
        const storedSettings = localStorage.getItem(STORAGE_KEY);
        if (storedSettings) {
          const parsed = JSON.parse(storedSettings);
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
        }
      } catch (err) {
        console.error('Error loading settings:', err);
        setError('Failed to load settings');
      }
    };

    loadSettings();
  }, []);

  /**
   * Update a single setting
   * @param {string} key - Setting key
   * @param {any} value - New value
   */
  const updateSetting = useCallback((key, value) => {
    // Validation
    if (key === 'taxRate') {
      const numValue = parseFloat(value);
      if (isNaN(numValue) || numValue < 0) {
        setError('Tax rate cannot be negative');
        return false;
      }
      if (numValue > 100) {
        setError('Tax rate cannot exceed 100%');
        return false;
      }
      value = numValue;
    }

    if (key === 'sessionTimeout') {
      const numValue = parseInt(value, 10);
      if (isNaN(numValue) || numValue < 5) {
        setError('Session timeout must be at least 5 minutes');
        return false;
      }
      value = numValue;
    }

    setSettings(prev => ({
      ...prev,
      [key]: value,
    }));
    setHasUnsavedChanges(true);
    setError(null);
    return true;
  }, []);

  /**
   * Update multiple settings at once
   * @param {Object} updates - Object with key-value pairs to update
   */
  const updateMultipleSettings = useCallback((updates) => {
    // Validate all updates first
    for (const [key, value] of Object.entries(updates)) {
      if (key === 'taxRate') {
        const numValue = parseFloat(value);
        if (isNaN(numValue) || numValue < 0 || numValue > 100) {
          setError('Invalid tax rate');
          return false;
        }
      }
    }

    setSettings(prev => ({
      ...prev,
      ...updates,
    }));
    setHasUnsavedChanges(true);
    setError(null);
    return true;
  }, []);

  /**
   * Save settings to localStorage
   * In Phase 28, this will make an API call to PUT /api/settings
   */
  const saveToLocalStorage = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const settingsToSave = {
        ...settings,
        lastUpdated: new Date().toISOString(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(settingsToSave));
      setSettings(settingsToSave);
      setHasUnsavedChanges(false);
      setLoading(false);
      
      return { success: true };
    } catch (err) {
      console.error('Error saving settings:', err);
      setError('Failed to save settings');
      setLoading(false);
      return { success: false, error: err.message };
    }
  }, [settings]);

  /**
   * Reset settings to defaults
   */
  const resetToDefaults = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    setHasUnsavedChanges(true);
    setError(null);
  }, []);

  /**
   * Discard unsaved changes
   */
  const discardChanges = useCallback(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);
      if (storedSettings) {
        const parsed = JSON.parse(storedSettings);
        setSettings({ ...DEFAULT_SETTINGS, ...parsed });
      } else {
        setSettings(DEFAULT_SETTINGS);
      }
      setHasUnsavedChanges(false);
      setError(null);
    } catch (err) {
      console.error('Error discarding changes:', err);
      setError('Failed to discard changes');
    }
  }, []);

  /**
   * Get setting value by key
   * @param {string} key - Setting key
   * @returns {any} Setting value
   */
  const getSetting = useCallback((key) => {
    return settings[key];
  }, [settings]);

  /**
   * Update currency and symbol together
   * @param {string} currency - Currency code (USD, EUR, BDT, etc.)
   */
  const updateCurrency = useCallback((currency) => {
    const currencySymbols = {
      USD: '$',
      EUR: '€',
      GBP: '£',
      BDT: '৳',
      INR: '₹',
      JPY: '¥',
      CNY: '¥',
      AUD: 'A$',
      CAD: 'C$',
    };

    const symbol = currencySymbols[currency] || '$';
    
    setSettings(prev => ({
      ...prev,
      currency,
      currencySymbol: symbol,
    }));
    setHasUnsavedChanges(true);
  }, []);

  /**
   * Create backend-ready payload
   * Structure for PUT /api/settings in Phase 28
   */
  const createApiPayload = useCallback(() => {
    return {
      store: {
        name: settings.storeName,
        currency: settings.currency,
        currencySymbol: settings.currencySymbol,
        taxRate: settings.taxRate,
        businessType: settings.businessType,
        timezone: settings.timezone,
        fiscalYearStart: settings.fiscalYearStart,
      },
      profile: {
        name: settings.ownerName,
        email: settings.ownerEmail,
        phone: settings.ownerPhone,
        bio: settings.ownerBio,
        avatar: settings.ownerAvatar,
      },
      preferences: {
        themeMode: settings.themeMode,
        language: settings.language,
        dateFormat: settings.dateFormat,
        timeFormat: settings.timeFormat,
      },
      notifications: {
        email: settings.emailNotifications,
        sms: settings.smsNotifications,
        orders: settings.orderNotifications,
        lowStock: settings.lowStockAlerts,
        customers: settings.customerNotifications,
        marketing: settings.marketingEmails,
      },
      security: {
        twoFactorEnabled: settings.twoFactorEnabled,
        sessionTimeout: settings.sessionTimeout,
      },
      lastUpdated: new Date().toISOString(),
    };
  }, [settings]);

  /**
   * Validate password requirements
   * @param {string} password - Password to validate
   * @returns {Object} Validation result
   */
  const validatePassword = useCallback((password) => {
    const errors = [];

    if (password.length < 8) {
      errors.push('Password must be at least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*]/.test(password)) {
      errors.push('Password must contain at least one special character (!@#$%^&*)');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }, []);

  return {
    // State
    settings,
    loading,
    error,
    hasUnsavedChanges,

    // Actions
    updateSetting,
    updateMultipleSettings,
    updateCurrency,
    saveToLocalStorage,
    resetToDefaults,
    discardChanges,

    // Queries
    getSetting,
    createApiPayload,
    validatePassword,
  };
};

export default useSettings;
