import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import SettingsTabs from '../../components/settings/SettingsTabs';
import GeneralTab from '../../components/settings/GeneralTab';
import ProfileTab from '../../components/settings/ProfileTab';
import SecurityTab from '../../components/settings/SecurityTab';
import NotificationsTab from '../../components/settings/NotificationsTab';
import GlassCard from '../ui/GlassCard';

/**
 * SettingsPage Component
 * System configuration control center
 * Phase 6: Settings & Configuration
 */

const SettingsPage = () => {
  const { updateUiState } = useGlobal();
  const [activeTab, setActiveTab] = useState('general');

  useEffect(() => {
    updateUiState({
      pageTitle: 'Settings & Configuration',
      activeSection: 'settings',
    });
  }, []);

  // Render active tab component
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralTab />;
      case 'profile':
        return <ProfileTab />;
      case 'security':
        return <SecurityTab />;
      case 'notifications':
        return <NotificationsTab />;
      default:
        return <GeneralTab />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="neon-text text-4xl font-bold mb-2 tracking-wide">
            SYSTEM CONFIGURATION
          </h1>
          <p className="font-opensans text-gray-400">
            Customize your store settings and preferences
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl glass-panel px-4 py-3 font-poppins text-sm text-white hover:bg-white/10 transition-colors"
          >
            <LucideIcons.HelpCircle className="h-4 w-4" />
            Help
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl gradient-primary px-4 py-3 font-poppins text-sm font-semibold text-white shadow-glow-md"
          >
            <LucideIcons.RotateCcw className="h-4 w-4" />
            Reset All
          </motion.button>
        </div>
      </motion.div>

      {/* Settings Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <GlassCard className="p-0 overflow-hidden">
          {/* Tabs Navigation */}
          <div className="border-b border-white/10">
            <SettingsTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>

          {/* Tab Content */}
          <div className="p-8">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderActiveTab()}
            </motion.div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Info Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <GlassCard className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-primary">
              <LucideIcons.Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-poppins text-sm font-semibold text-white mb-1">
                Secure Storage
              </h3>
              <p className="font-opensans text-xs text-gray-400">
                All settings are securely stored and encrypted
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-accent">
              <LucideIcons.Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-poppins text-sm font-semibold text-white mb-1">
                Instant Updates
              </h3>
              <p className="font-opensans text-xs text-gray-400">
                Changes take effect immediately across the app
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600">
              <LucideIcons.Save className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-poppins text-sm font-semibold text-white mb-1">
                Auto-Save
              </h3>
              <p className="font-opensans text-xs text-gray-400">
                Settings persist across sessions automatically
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
