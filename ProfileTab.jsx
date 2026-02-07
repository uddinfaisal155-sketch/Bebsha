import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import useSettings from '../../hooks/useSettings';
import GlassCard from '../ui/GlassCard';

/**
 * ProfileTab Component
 * User profile with image upload preview
 * Phase 6: Settings & Configuration
 */

const ProfileTab = () => {
  const {
    settings,
    updateSetting,
    saveToLocalStorage,
    loading,
    error,
    hasUnsavedChanges,
  } = useSettings();

  const [formData, setFormData] = useState({
    ownerName: '',
    ownerEmail: '',
    ownerPhone: '',
    ownerBio: '',
    ownerAvatar: '',
  });

  const [focusedField, setFocusedField] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  // Initialize form data from settings
  useEffect(() => {
    setFormData({
      ownerName: settings.ownerName || '',
      ownerEmail: settings.ownerEmail || '',
      ownerPhone: settings.ownerPhone || '',
      ownerBio: settings.ownerBio || '',
      ownerAvatar: settings.ownerAvatar || '',
    });
    setPreviewImage(settings.ownerAvatar || null);
  }, [settings]);

  // Handle input change
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    updateSetting(field, value);
  };

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
      }

      // Create preview URL using URL.createObjectURL
      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);
      handleChange('ownerAvatar', imageUrl);
    }
  };

  // Trigger file input click
  const handleUploadClick = () => {
    fileInputRef.current?.click();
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

  return (
    <div className="space-y-6">
      {/* Profile Picture */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Profile Picture
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Upload your profile photo
          </p>
        </div>

        <div className="flex items-center gap-6">
          {/* Avatar Preview */}
          <div className="relative group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative h-32 w-32 rounded-full overflow-hidden ring-4 ring-primary-500/30 cursor-pointer"
              onClick={handleUploadClick}
            >
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center glass-panel">
                  <LucideIcons.User className="h-12 w-12 text-gray-500" />
                </div>
              )}

              {/* Overlay on hover */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                <LucideIcons.Camera className="h-8 w-8 text-white" />
              </div>
            </motion.div>

            {/* Online indicator */}
            <div className="absolute bottom-2 right-2 h-6 w-6 rounded-full bg-green-500 ring-4 ring-dark-bg" />
          </div>

          {/* Upload Button */}
          <div className="flex-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleUploadClick}
              className="flex items-center gap-2 rounded-xl glass-panel px-6 py-3 font-poppins text-sm text-white hover:bg-white/10 transition-colors"
            >
              <LucideIcons.Upload className="h-5 w-5" />
              Upload Photo
            </motion.button>
            <p className="font-opensans text-xs text-gray-500 mt-2">
              JPG, PNG or GIF. Max size 5MB.
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Personal Information */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Personal Information
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Update your personal details
          </p>
        </div>

        <div className="space-y-6">
          {/* Full Name */}
          <div className="relative">
            <input
              type="text"
              value={formData.ownerName}
              onChange={(e) => handleChange('ownerName', e.target.value)}
              onFocus={() => setFocusedField('ownerName')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl transition-all"
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('ownerName')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Full Name *
            </label>
            <LucideIcons.User className="absolute right-4 top-4 h-5 w-5 text-gray-500" />
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              value={formData.ownerEmail}
              onChange={(e) => handleChange('ownerEmail', e.target.value)}
              onFocus={() => setFocusedField('ownerEmail')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl transition-all"
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('ownerEmail')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Email Address *
            </label>
            <LucideIcons.Mail className="absolute right-4 top-4 h-5 w-5 text-gray-500" />
          </div>

          {/* Phone */}
          <div className="relative">
            <input
              type="tel"
              value={formData.ownerPhone}
              onChange={(e) => handleChange('ownerPhone', e.target.value)}
              onFocus={() => setFocusedField('ownerPhone')}
              onBlur={() => setFocusedField(null)}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl transition-all"
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('ownerPhone')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Phone Number
            </label>
            <LucideIcons.Phone className="absolute right-4 top-4 h-5 w-5 text-gray-500" />
          </div>

          {/* Bio */}
          <div className="relative">
            <textarea
              value={formData.ownerBio}
              onChange={(e) => handleChange('ownerBio', e.target.value)}
              onFocus={() => setFocusedField('ownerBio')}
              onBlur={() => setFocusedField(null)}
              rows={4}
              className="glass-input w-full rounded-xl px-4 pt-6 pb-2 font-poppins text-sm text-white backdrop-blur-xl resize-none transition-all"
              placeholder=" "
            />
            <label
              className={`absolute left-4 transition-all pointer-events-none font-poppins ${
                hasValue('ownerBio')
                  ? 'top-2 text-xs text-primary-400'
                  : 'top-4 text-sm text-gray-500'
              }`}
            >
              Bio
            </label>
            <LucideIcons.FileText className="absolute right-4 top-4 h-5 w-5 text-gray-500" />
          </div>
        </div>
      </GlassCard>

      {/* Account Details */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Account Details
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Your account information
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between glass-panel rounded-lg p-4">
            <div>
              <p className="font-poppins text-sm font-semibold text-white">Account Status</p>
              <p className="font-opensans text-xs text-gray-400">Your account is active</p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-green-500/20 px-3 py-1">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="font-poppins text-xs text-green-400">Active</span>
            </div>
          </div>

          <div className="flex items-center justify-between glass-panel rounded-lg p-4">
            <div>
              <p className="font-poppins text-sm font-semibold text-white">Plan</p>
              <p className="font-opensans text-xs text-gray-400">Enterprise subscription</p>
            </div>
            <span className="font-poppins text-sm text-primary-400">Enterprise</span>
          </div>

          <div className="flex items-center justify-between glass-panel rounded-lg p-4">
            <div>
              <p className="font-poppins text-sm font-semibold text-white">Member Since</p>
              <p className="font-opensans text-xs text-gray-400">Account creation date</p>
            </div>
            <span className="font-poppins text-sm text-white">June 15, 2023</span>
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
              Profile updated successfully!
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

export default ProfileTab;
