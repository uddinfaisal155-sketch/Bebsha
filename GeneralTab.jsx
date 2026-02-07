import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import useSettings from '../../hooks/useSettings';
import GlassCard from '../ui/GlassCard';

/**
 * GeneralTab Component
 * Store settings form with floating labels
 * Phase 6: Settings & Configuration
 */

const GeneralTab = () => {
  const {
    settings,
    updateSetting,
    updateCurrency,
    saveToLocalStorage,
    loading,
    error,
    hasUnsavedChanges,
  } = useSettings();

  const [formData, setFormData] = useState({
    storeName: '',
    currency: '',
    taxRate: '',
    timezone: '',
    dateFormat: '',
    timeFormat: '',
  });

  const [focusedField, setFocusedField] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Initialize form data from settings
  useEffect(() => {
    setFormData({
      storeName: settings.storeName || '',
      currency: settings.currency || 'USD',
      taxRate: settings.taxRate || 15,
      timezone: settings.timezone || 'America/New_York',
      dateFormat: settings.dateFormat || 'MM/DD/YYYY',
      timeFormat: settings.timeFormat || '12h',
    });
  }, [settings]);

  // Handle input change
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === 'currency') {
      updateCurrency(value);
    } else {
      updateSetting(field, value);
    }
  };

  // Handle save
  const handleSave = async () => {
    setSaveSuccess(false);
    const result = await saveToLocalStorage();
    
    if (result.success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  // Check if field has value or is focused (for floating label)
  const hasValue = (fieldName) => {
    return formData[fieldName] || focusedField === fieldName;
  };

  // Currency options
  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳' },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  ];

  // Timezone options
  const timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Dhaka',
    'Asia/Kolkata',
    'Australia/Sydney',
  ];

  return (
    <div className="space-y-6">
      {/* Store Information */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Store Information
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Basic information about your store
          </p>
        </div>

        <div className="space-y-6">
          {/* Store Name */}
          <div className="relative">
            <input
              type="text"
              value={formData.storeName}
              onChange={(e) => handleChange('storeName', e.target.value)}
              onFocus={() => setFocusedField('storeName')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl transition-all"
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('storeName')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Store Name *
            </label>
            <LucideIcons.Store className="absolute right-4 top-4 h-5 w-5 text-gray-500" />
          </div>

          {/* Currency */}
          <div className="relative">
            <select
              value={formData.currency}
              onChange={(e) => handleChange('currency', e.target.value)}
              onFocus={() => setFocusedField('currency')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl appearance-none cursor-pointer transition-all"
            >
              {currencies.map((curr) => (
                <option key={curr.code} value={curr.code}>
                  {curr.symbol} - {curr.name} ({curr.code})
                </option>
              ))}
            </select>
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('currency')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Currency Symbol *
            </label>
            <LucideIcons.DollarSign className="absolute right-4 top-4 h-5 w-5 text-gray-500 pointer-events-none" />
          </div>

          {/* Tax Rate */}
          <div className="relative">
            <input
              type="number"
              value={formData.taxRate}
              onChange={(e) => handleChange('taxRate', e.target.value)}
              onFocus={() => setFocusedField('taxRate')}
              onBlur={() => setFocusedField(null)}
              min="0"
              max="100"
              step="0.01"
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl transition-all"
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('taxRate')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Default Tax Rate (%) *
            </label>
            <LucideIcons.Percent className="absolute right-4 top-4 h-5 w-5 text-gray-500" />
          </div>
        </div>
      </GlassCard>

      {/* Regional Settings */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Regional Settings
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Configure date, time, and timezone preferences
          </p>
        </div>

        <div className="space-y-6">
          {/* Timezone */}
          <div className="relative">
            <select
              value={formData.timezone}
              onChange={(e) => handleChange('timezone', e.target.value)}
              onFocus={() => setFocusedField('timezone')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl appearance-none cursor-pointer transition-all"
            >
              {timezones.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('timezone')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Timezone
            </label>
            <LucideIcons.Globe className="absolute right-4 top-4 h-5 w-5 text-gray-500 pointer-events-none" />
          </div>

          {/* Date Format */}
          <div className="relative">
            <select
              value={formData.dateFormat}
              onChange={(e) => handleChange('dateFormat', e.target.value)}
              onFocus={() => setFocusedField('dateFormat')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl appearance-none cursor-pointer transition-all"
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('dateFormat')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Date Format
            </label>
            <LucideIcons.Calendar className="absolute right-4 top-4 h-5 w-5 text-gray-500 pointer-events-none" />
          </div>

          {/* Time Format */}
          <div className="relative">
            <select
              value={formData.timeFormat}
              onChange={(e) => handleChange('timeFormat', e.target.value)}
              onFocus={() => setFocusedField('timeFormat')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl appearance-none cursor-pointer transition-all"
            >
              <option value="12h">12-hour (AM/PM)</option>
              <option value="24h">24-hour</option>
            </select>
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('timeFormat')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Time Format
            </label>
            <LucideIcons.Clock className="absolute right-4 top-4 h-5 w-5 text-gray-500 pointer-events-none" />
          </div>
        </div>
      </GlassCard>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-lg border-l-4 border-red-500 p-4"
        >
          <div className="flex items-center gap-3">
            <LucideIcons.AlertCircle className="h-5 w-5 text-red-400" />
            <p className="font-opensans text-sm text-red-400">{error}</p>
          </div>
        </motion.div>
      )}

      {/* Success Message */}
      {saveSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-lg border-l-4 border-green-500 p-4"
        >
          <div className="flex items-center gap-3">
            <LucideIcons.CheckCircle className="h-5 w-5 text-green-400" />
            <p className="font-opensans text-sm text-green-400">
              Settings saved successfully!
            </p>
          </div>
        </motion.div>
      )}

      {/* Save Button */}
      <div className="flex items-center justify-end gap-3">
        {hasUnsavedChanges && (
          <span className="font-opensans text-sm text-yellow-400">
            You have unsaved changes
          </span>
        )}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          disabled={loading || !hasUnsavedChanges}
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
              Saving...
            </>
          ) : saveSuccess ? (
            <>
              <LucideIcons.Check className="h-5 w-5" />
              Saved!
            </>
          ) : (
            <>
              <LucideIcons.Save className="h-5 w-5" />
              Save Changes
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
};

export default GeneralTab;
