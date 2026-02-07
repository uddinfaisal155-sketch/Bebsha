import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * BEBSHA Global Context
 * Central state management for owner identity, shop details, and app configuration
 */

const GlobalContext = createContext(undefined);

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobal must be used within GlobalProvider');
  }
  return context;
};

export const GlobalProvider = ({ children }) => {
  // Owner Identity State
  const [owner, setOwner] = useState({
    id: 'owner_001',
    name: 'Sarah Mitchell',
    email: 'sarah@bebsha.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    role: 'Store Owner',
    status: 'online', // online, away, busy, offline
    joinedDate: '2021-03-15',
    verified: true,
  });

  // Shop Details State
  const [shop, setShop] = useState({
    id: 'shop_001',
    name: 'BEBSHA Premium Store',
    domain: 'bebsha-premium.myshopify.com',
    plan: 'Enterprise',
    currency: 'USD',
    timezone: 'America/New_York',
    country: 'United States',
    industry: 'Fashion & Apparel',
    logo: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200&h=200&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop',
    createdAt: '2021-03-15',
    metrics: {
      totalProducts: 1247,
      totalOrders: 8934,
      totalCustomers: 15623,
      totalRevenue: 2847650.00,
    },
  });

  // App Configuration State
  const [appConfig, setAppConfig] = useState({
    theme: 'dark', // dark, light
    sidebarCollapsed: false,
    notifications: {
      enabled: true,
      sound: true,
      desktop: true,
    },
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    numberFormat: 'en-US',
  });

  // UI State
  const [uiState, setUiState] = useState({
    sidebarOpen: true,
    activeSection: 'dashboard',
    loading: false,
    pageTitle: 'Dashboard',
    breadcrumbs: [],
  });

  // Notifications State
  const [notifications, setNotifications] = useState([
    {
      id: 'notif_001',
      type: 'success',
      title: 'New Order Received',
      message: 'Order #12834 from John Doe - $234.50',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      read: false,
      icon: 'ShoppingCart',
    },
    {
      id: 'notif_002',
      type: 'warning',
      title: 'Low Stock Alert',
      message: '5 products are running low on inventory',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      read: false,
      icon: 'AlertTriangle',
    },
    {
      id: 'notif_003',
      type: 'info',
      title: 'Analytics Report Ready',
      message: 'Your weekly analytics report is ready to view',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: true,
      icon: 'BarChart3',
    },
  ]);

  // Recent Activity State
  const [recentActivity, setRecentActivity] = useState([
    {
      id: 'activity_001',
      type: 'order',
      description: 'New order placed - Order #12834',
      timestamp: new Date(Date.now() - 900000).toISOString(),
      user: 'John Doe',
      metadata: { orderId: '12834', amount: 234.50 },
    },
    {
      id: 'activity_002',
      type: 'product',
      description: 'Product updated - "Premium Sneakers"',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      user: 'Sarah Mitchell',
      metadata: { productId: 'prod_445', action: 'updated' },
    },
    {
      id: 'activity_003',
      type: 'customer',
      description: 'New customer registered - Alice Johnson',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      user: 'Alice Johnson',
      metadata: { customerId: 'cust_789', source: 'organic' },
    },
  ]);

  // Update Owner Profile
  const updateOwner = (updates) => {
    setOwner(prev => ({ ...prev, ...updates }));
  };

  // Update Shop Details
  const updateShop = (updates) => {
    setShop(prev => ({ ...prev, ...updates }));
  };

  // Update App Configuration
  const updateAppConfig = (updates) => {
    setAppConfig(prev => ({ ...prev, ...updates }));
    // Persist to localStorage
    localStorage.setItem('bebsha_config', JSON.stringify({ ...appConfig, ...updates }));
  };

  // Update UI State
  const updateUiState = (updates) => {
    setUiState(prev => ({ ...prev, ...updates }));
  };

  // Toggle Sidebar
  const toggleSidebar = () => {
    setUiState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
    setAppConfig(prev => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }));
  };

  // Add Notification
  const addNotification = (notification) => {
    const newNotification = {
      id: `notif_${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
      ...notification,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  // Mark Notification as Read
  const markNotificationRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  // Mark All Notifications as Read
  const markAllNotificationsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  // Clear Notification
  const clearNotification = (notificationId) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
  };

  // Add Activity
  const addActivity = (activity) => {
    const newActivity = {
      id: `activity_${Date.now()}`,
      timestamp: new Date().toISOString(),
      ...activity,
    };
    setRecentActivity(prev => [newActivity, ...prev].slice(0, 50)); // Keep last 50
  };

  // Get Unread Notification Count
  const getUnreadCount = () => {
    return notifications.filter(notif => !notif.read).length;
  };

  // Load saved configuration on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem('bebsha_config');
    if (savedConfig) {
      try {
        const config = JSON.parse(savedConfig);
        setAppConfig(prev => ({ ...prev, ...config }));
      } catch (error) {
        console.error('Failed to load saved configuration:', error);
      }
    }
  }, []);

  // Update page title when UI state changes
  useEffect(() => {
    if (uiState.pageTitle) {
      document.title = `${uiState.pageTitle} | BEBSHA`;
    }
  }, [uiState.pageTitle]);

  const value = {
    // State
    owner,
    shop,
    appConfig,
    uiState,
    notifications,
    recentActivity,
    
    // Actions
    updateOwner,
    updateShop,
    updateAppConfig,
    updateUiState,
    toggleSidebar,
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotification,
    addActivity,
    
    // Computed
    getUnreadCount,
  };

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalContext;
