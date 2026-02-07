import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * SettingsTabs Component
 * Tabbed navigation with animated neon underline
 * Phase 6: Settings & Configuration
 */

const SettingsTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'general',
      label: 'General',
      icon: LucideIcons.Settings,
      description: 'Store settings',
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: LucideIcons.User,
      description: 'Your information',
    },
    {
      id: 'security',
      label: 'Security',
      icon: LucideIcons.Lock,
      description: 'Password & auth',
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: LucideIcons.Bell,
      description: 'Alert preferences',
    },
  ];

  return (
    <div className="relative">
      <div className="flex items-center gap-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center gap-3 px-6 py-4 font-poppins text-sm transition-all ${
                isActive
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {/* Icon */}
              <Icon className={`h-5 w-5 transition-all ${
                isActive ? 'text-primary-400' : 'text-gray-500'
              }`} />

              {/* Label */}
              <div className="text-left">
                <p className="font-semibold">{tab.label}</p>
                <p className="text-xs text-gray-500">{tab.description}</p>
              </div>

              {/* Hover Glow Effect */}
              {!isActive && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 rounded-lg bg-white/5"
                />
              )}

              {/* Active Neon Underline */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-t-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 shadow-neon-primary"
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
    </div>
  );
};

SettingsTabs.propTypes = {
  activeTab: PropTypes.string.isRequired,
  onTabChange: PropTypes.func.isRequired,
};

export default SettingsTabs;
