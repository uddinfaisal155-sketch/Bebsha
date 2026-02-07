import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';

/**
 * Navbar Component
 * Top navigation bar with search, notifications, and owner profile
 */

const Navbar = () => {
  const { 
    owner, 
    shop, 
    notifications, 
    getUnreadCount, 
    markAllNotificationsRead,
    markNotificationRead,
  } = useGlobal();
  
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = getUnreadCount();

  // Format time ago
  const formatTimeAgo = (timestamp) => {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  // Get notification icon
  const getNotificationIcon = (icon) => {
    const Icon = LucideIcons[icon] || LucideIcons.Bell;
    return Icon;
  };

  // Get notification color
  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-400 bg-green-500/20';
      case 'warning': return 'text-yellow-400 bg-yellow-500/20';
      case 'error': return 'text-red-400 bg-red-500/20';
      case 'info': return 'text-blue-400 bg-blue-500/20';
      default: return 'text-primary-400 bg-primary-500/20';
    }
  };

  return (
    <header className="glass-navbar sticky top-0 z-20 flex h-20 items-center justify-between px-6">
      {/* Search Bar */}
      <div className="flex flex-1 items-center gap-6">
        <motion.div
          animate={{ 
            width: searchFocused ? '500px' : '400px',
          }}
          className="relative max-w-2xl"
        >
          <LucideIcons.Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search products, orders, customers..."
            className="glass-input w-full rounded-xl py-3 pl-12 pr-4 font-poppins text-sm text-white placeholder-gray-500 focus:ring-2 focus:ring-primary-500/50"
          />
          {searchQuery && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <LucideIcons.X className="h-4 w-4" />
            </motion.button>
          )}
        </motion.div>

        {/* Quick Stats */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="glass-panel px-4 py-2 rounded-lg">
            <div className="flex items-center gap-2">
              <LucideIcons.TrendingUp className="h-4 w-4 text-green-400" />
              <span className="font-roboto text-sm font-semibold text-white">
                ${(shop.metrics.totalRevenue / 1000).toFixed(0)}K
              </span>
              <span className="font-opensans text-xs text-gray-400">Revenue</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div ref={notificationRef} className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl glass-panel hover:bg-primary-500/20 transition-colors"
          >
            <LucideIcons.Bell className="h-5 w-5 text-gray-300" />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full gradient-accent text-xs font-bold text-white shadow-neon-accent"
              >
                {unreadCount}
              </motion.span>
            )}
          </motion.button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-96 glass-card rounded-xl p-4 shadow-glass-lg"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-poppins text-lg font-semibold text-white">
                    Notifications
                  </h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="font-opensans text-xs text-primary-400 hover:text-primary-300"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                {/* Notification List */}
                <div className="max-h-96 overflow-y-auto space-y-2">
                  {notifications.slice(0, 5).map((notification) => {
                    const Icon = getNotificationIcon(notification.icon);
                    return (
                      <motion.div
                        key={notification.id}
                        whileHover={{ x: 4 }}
                        onClick={() => markNotificationRead(notification.id)}
                        className={`cursor-pointer rounded-lg p-3 transition-colors ${
                          notification.read 
                            ? 'bg-white/5 hover:bg-white/10' 
                            : 'glass-panel hover:bg-white/15'
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${getNotificationColor(notification.type)}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-poppins text-sm font-medium text-white truncate">
                              {notification.title}
                            </p>
                            <p className="font-opensans text-xs text-gray-400 mt-1">
                              {notification.message}
                            </p>
                            <p className="font-opensans text-xs text-gray-500 mt-1">
                              {formatTimeAgo(notification.timestamp)}
                            </p>
                          </div>
                          {!notification.read && (
                            <div className="h-2 w-2 shrink-0 rounded-full bg-primary-500 mt-2" />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* View All */}
                <button className="mt-4 w-full rounded-lg glass-button py-2 font-poppins text-sm font-medium text-white">
                  View All Notifications
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Settings */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-10 w-10 items-center justify-center rounded-xl glass-panel hover:bg-primary-500/20 transition-colors"
        >
          <LucideIcons.Settings className="h-5 w-5 text-gray-300" />
        </motion.button>

        {/* Divider */}
        <div className="h-10 w-px bg-white/10" />

        {/* Owner Profile */}
        <div ref={profileRef} className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-3 rounded-xl glass-panel px-3 py-2 hover:bg-white/10 transition-colors"
          >
            {/* Profile Picture with Status Ring */}
            <div className="relative">
              <div className="absolute -inset-1 rounded-full gradient-primary opacity-75 blur-sm status-ring" />
              <img
                src={owner.avatar}
                alt={owner.name}
                className="relative h-12 w-12 rounded-full border-2 border-white/20 object-cover"
              />
              {/* Online Status Indicator */}
              <div className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-dark-panel bg-green-500" />
            </div>

            {/* Owner Info */}
            <div className="hidden md:block text-left">
              <p className="font-poppins text-sm font-semibold text-white">
                {owner.name}
              </p>
              <p className="font-opensans text-xs text-gray-400">
                {owner.role}
              </p>
            </div>

            <LucideIcons.ChevronDown className="h-4 w-4 text-gray-400" />
          </motion.button>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-72 glass-card rounded-xl p-4 shadow-glass-lg"
              >
                {/* Profile Header */}
                <div className="mb-4 text-center">
                  <img
                    src={owner.avatar}
                    alt={owner.name}
                    className="mx-auto h-20 w-20 rounded-full border-4 border-primary-500/30 object-cover"
                  />
                  <h3 className="mt-3 font-poppins text-lg font-semibold text-white">
                    {owner.name}
                  </h3>
                  <p className="font-opensans text-sm text-gray-400">
                    {owner.email}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-3 py-1">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-poppins text-xs font-medium text-green-400">
                      {owner.status.charAt(0).toUpperCase() + owner.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Shop Info */}
                <div className="glass-panel rounded-lg p-3 mb-4">
                  <p className="font-opensans text-xs text-gray-400 mb-1">Current Shop</p>
                  <p className="font-poppins text-sm font-semibold text-white">
                    {shop.name}
                  </p>
                  <p className="font-opensans text-xs text-gray-500">
                    {shop.domain}
                  </p>
                </div>

                {/* Quick Actions */}
                <div className="space-y-1">
                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/10 transition-colors">
                    <LucideIcons.User className="h-4 w-4 text-gray-400" />
                    <span className="font-poppins text-sm text-white">My Profile</span>
                  </button>
                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/10 transition-colors">
                    <LucideIcons.Settings className="h-4 w-4 text-gray-400" />
                    <span className="font-poppins text-sm text-white">Settings</span>
                  </button>
                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 hover:bg-white/10 transition-colors">
                    <LucideIcons.HelpCircle className="h-4 w-4 text-gray-400" />
                    <span className="font-poppins text-sm text-white">Help & Support</span>
                  </button>
                </div>

                <div className="my-3 border-t border-white/10" />

                {/* Logout */}
                <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-red-400 hover:bg-red-500/10 transition-colors">
                  <LucideIcons.LogOut className="h-4 w-4" />
                  <span className="font-poppins text-sm font-medium">Sign Out</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
