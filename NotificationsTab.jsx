import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import useSettings from '../../hooks/useSettings';
import GlassCard from '../ui/GlassCard';

/**
 * NotificationsTab Component
 * Manage notification preferences
 * Phase 6: Settings & Configuration
 */

const NotificationsTab = () => {
  const {
    settings,
    updateSetting,
    saveToLocalStorage,
    loading,
    hasUnsavedChanges,
  } = useSettings();

  const [notifications, setNotifications] = useState({
    emailNotifications: false,
    smsNotifications: false,
    orderNotifications: false,
    lowStockAlerts: false,
    customerNotifications: false,
    marketingEmails: false,
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  // Initialize from settings
  useEffect(() => {
    setNotifications({
      emailNotifications: settings.emailNotifications || false,
      smsNotifications: settings.smsNotifications || false,
      orderNotifications: settings.orderNotifications || false,
      lowStockAlerts: settings.lowStockAlerts || false,
      customerNotifications: settings.customerNotifications || false,
      marketingEmails: settings.marketingEmails || false,
    });
  }, [settings]);

  // Handle toggle
  const handleToggle = (key) => {
    const newValue = !notifications[key];
    setNotifications(prev => ({ ...prev, [key]: newValue }));
    updateSetting(key, newValue);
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

  const notificationSettings = [
    {
      key: 'emailNotifications',
      title: 'Email Notifications',
      description: 'Receive notifications via email',
      icon: LucideIcons.Mail,
      color: 'text-blue-400',
      bg: 'bg-blue-500/20',
    },
    {
      key: 'smsNotifications',
      title: 'SMS Notifications',
      description: 'Receive notifications via text message',
      icon: LucideIcons.MessageSquare,
      color: 'text-green-400',
      bg: 'bg-green-500/20',
    },
    {
      key: 'orderNotifications',
      title: 'Order Notifications',
      description: 'Get notified about new orders',
      icon: LucideIcons.ShoppingCart,
      color: 'text-purple-400',
      bg: 'bg-purple-500/20',
    },
    {
      key: 'lowStockAlerts',
      title: 'Low Stock Alerts',
      description: 'Alert when products are running low',
      icon: LucideIcons.AlertTriangle,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/20',
    },
    {
      key: 'customerNotifications',
      title: 'Customer Notifications',
      description: 'Updates about customer activities',
      icon: LucideIcons.Users,
      color: 'text-pink-400',
      bg: 'bg-pink-500/20',
    },
    {
      key: 'marketingEmails',
      title: 'Marketing Emails',
      description: 'Promotional and marketing communications',
      icon: LucideIcons.Megaphone,
      color: 'text-orange-400',
      bg: 'bg-orange-500/20',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Notification Preferences */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Notification Preferences
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Choose what notifications you want to receive
          </p>
        </div>

        <div className="space-y-4">
          {notificationSettings.map((setting, index) => {
            const Icon = setting.icon;
            const isEnabled = notifications[setting.key];

            return (
              <motion.div
                key={setting.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between glass-panel rounded-lg p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${setting.bg}`}>
                    <Icon className={`h-6 w-6 ${setting.color}`} />
                  </div>
                  <div>
                    <p className="font-poppins text-sm font-semibold text-white">
                      {setting.title}
                    </p>
                    <p className="font-opensans text-xs text-gray-400">
                      {setting.description}
                    </p>
                  </div>
                </div>

                {/* Toggle Switch */}
                <button
                  onClick={() => handleToggle(setting.key)}
                  className={`relative h-7 w-14 rounded-full transition-colors ${
                    isEnabled ? 'bg-primary-500' : 'bg-gray-600'
                  }`}
                >
                  <motion.div
                    initial={false}
                    animate={{
                      x: isEnabled ? 28 : 2,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 30,
                    }}
                    className="absolute top-1 h-5 w-5 rounded-full bg-white shadow-lg"
                  />
                </button>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>

      {/* Email Digest */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Email Digest
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Configure how often you receive email summaries
          </p>
        </div>

        <div className="space-y-4">
          <button className="flex items-center justify-between glass-panel rounded-lg p-4 w-full hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/20">
                <LucideIcons.Clock className="h-6 w-6 text-primary-400" />
              </div>
              <div className="text-left">
                <p className="font-poppins text-sm font-semibold text-white">
                  Daily Digest
                </p>
                <p className="font-opensans text-xs text-gray-400">
                  Receive a summary every day at 9:00 AM
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-primary-500/20 px-3 py-1">
              <div className="h-2 w-2 rounded-full bg-primary-500" />
              <span className="font-poppins text-xs text-primary-400">Active</span>
            </div>
          </button>

          <button className="flex items-center justify-between glass-panel rounded-lg p-4 w-full hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-600/20">
                <LucideIcons.Calendar className="h-6 w-6 text-gray-400" />
              </div>
              <div className="text-left">
                <p className="font-poppins text-sm font-semibold text-white">
                  Weekly Digest
                </p>
                <p className="font-opensans text-xs text-gray-400">
                  Receive a summary every Monday
                </p>
              </div>
            </div>
          </button>

          <button className="flex items-center justify-between glass-panel rounded-lg p-4 w-full hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-600/20">
                <LucideIcons.CalendarDays className="h-6 w-6 text-gray-400" />
              </div>
              <div className="text-left">
                <p className="font-poppins text-sm font-semibold text-white">
                  Monthly Digest
                </p>
                <p className="font-opensans text-xs text-gray-400">
                  Receive a summary on the 1st of each month
                </p>
              </div>
            </div>
          </button>
        </div>
      </GlassCard>

      {/* Notification Channels */}
      <GlassCard className="p-6">
        <div className="mb-6">
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Notification Channels
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Where you'll receive notifications
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between glass-panel rounded-lg p-4">
            <div>
              <p className="font-poppins text-sm font-semibold text-white">
                Email Address
              </p>
              <p className="font-opensans text-xs text-gray-400">
                {settings.ownerEmail}
              </p>
            </div>
            <LucideIcons.CheckCircle className="h-5 w-5 text-green-400" />
          </div>

          <div className="flex items-center justify-between glass-panel rounded-lg p-4">
            <div>
              <p className="font-poppins text-sm font-semibold text-white">
                Phone Number
              </p>
              <p className="font-opensans text-xs text-gray-400">
                {settings.ownerPhone}
              </p>
            </div>
            <LucideIcons.CheckCircle className="h-5 w-5 text-green-400" />
          </div>
        </div>
      </GlassCard>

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
              Notification preferences saved successfully!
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

export default NotificationsTab;
