/**
 * BEBSHA Navigation System
 * Central navigation configuration for all 25 phases
 * This file serves as the single source of truth for sidebar navigation
 */

export const NAVIGATION_SECTIONS = [
  {
    id: 'core',
    title: 'Core Dashboard',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'LayoutDashboard',
        path: '/dashboard',
        description: 'Overview & Analytics',
        phase: 1,
        active: true,
      },
    ],
  },
  {
    id: 'inventory',
    title: 'Inventory Management',
    items: [
      {
        id: 'products',
        label: 'Products',
        icon: 'Package',
        path: '/products',
        description: 'Product Catalog',
        phase: 2,
        active: false,
      },
      {
        id: 'inventory',
        label: 'Inventory',
        icon: 'Archive',
        path: '/inventory',
        description: 'Stock Management',
        phase: 2,
        active: true,
      },
      {
        id: 'suppliers',
        label: 'Suppliers',
        icon: 'Truck',
        path: '/suppliers',
        description: 'Supplier Network',
        phase: 3,
        active: false,
      },
    ],
  },
  {
    id: 'sales',
    title: 'Sales & Orders',
    items: [
      {
        id: 'pos',
        label: 'POS Terminal',
        icon: 'ShoppingCart',
        path: '/pos',
        description: 'Point of Sale',
        phase: 3,
        active: true,
      },
      {
        id: 'orders',
        label: 'Orders',
        icon: 'ShoppingCart',
        path: '/orders',
        description: 'Order Management',
        phase: 4,
        active: false,
      },
      {
        id: 'customers',
        label: 'Customers',
        icon: 'Users',
        path: '/customers',
        description: 'Customer Database',
        phase: 4,
        active: true,
      },
      {
        id: 'abandoned-carts',
        label: 'Abandoned Carts',
        icon: 'ShoppingBag',
        path: '/abandoned-carts',
        description: 'Recovery System',
        phase: 6,
        active: false,
      },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing & Growth',
    items: [
      {
        id: 'campaigns',
        label: 'Campaigns',
        icon: 'Megaphone',
        path: '/campaigns',
        description: 'Marketing Campaigns',
        phase: 7,
        active: false,
      },
      {
        id: 'discounts',
        label: 'Discounts',
        icon: 'Tag',
        path: '/discounts',
        description: 'Promotions & Deals',
        phase: 8,
        active: false,
      },
      {
        id: 'email-marketing',
        label: 'Email Marketing',
        icon: 'Mail',
        path: '/email-marketing',
        description: 'Email Automation',
        phase: 9,
        active: false,
      },
      {
        id: 'seo',
        label: 'SEO Tools',
        icon: 'Search',
        path: '/seo',
        description: 'Search Optimization',
        phase: 10,
        active: false,
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & Reports',
    items: [
      {
        id: 'analytics',
        label: 'Analytics',
        icon: 'BarChart3',
        path: '/analytics',
        description: 'Business Intelligence',
        phase: 11,
        active: false,
      },
      {
        id: 'reports',
        label: 'Reports',
        icon: 'FileText',
        path: '/reports',
        description: 'Custom Reports',
        phase: 12,
        active: false,
      },
      {
        id: 'forecasting',
        label: 'Forecasting',
        icon: 'TrendingUp',
        path: '/forecasting',
        description: 'Predictive Analytics',
        phase: 13,
        active: false,
      },
    ],
  },
  {
    id: 'finance',
    title: 'Financial Management',
    items: [
      {
        id: 'transactions',
        label: 'Transactions',
        icon: 'CreditCard',
        path: '/transactions',
        description: 'Payment Records',
        phase: 14,
        active: false,
      },
      {
        id: 'invoices',
        label: 'Invoices',
        icon: 'Receipt',
        path: '/invoices',
        description: 'Billing & Invoicing',
        phase: 15,
        active: false,
      },
      {
        id: 'tax-management',
        label: 'Tax Management',
        icon: 'Calculator',
        path: '/tax-management',
        description: 'Tax Compliance',
        phase: 16,
        active: false,
      },
    ],
  },
  {
    id: 'automation',
    title: 'Automation & AI',
    items: [
      {
        id: 'workflows',
        label: 'Workflows',
        icon: 'Workflow',
        path: '/workflows',
        description: 'Process Automation',
        phase: 17,
        active: false,
      },
      {
        id: 'ai-assistant',
        label: 'AI Assistant',
        icon: 'Bot',
        path: '/ai-assistant',
        description: 'Smart Recommendations',
        phase: 18,
        active: false,
      },
      {
        id: 'chatbots',
        label: 'Chatbots',
        icon: 'MessageSquare',
        path: '/chatbots',
        description: 'Customer Support Bots',
        phase: 19,
        active: false,
      },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations & Apps',
    items: [
      {
        id: 'integrations',
        label: 'Integrations',
        icon: 'Plug',
        path: '/integrations',
        description: 'Third-Party Apps',
        phase: 20,
        active: false,
      },
      {
        id: 'api-keys',
        label: 'API Keys',
        icon: 'Key',
        path: '/api-keys',
        description: 'Developer Access',
        phase: 21,
        active: false,
      },
      {
        id: 'webhooks',
        label: 'Webhooks',
        icon: 'Webhook',
        path: '/webhooks',
        description: 'Event Notifications',
        phase: 22,
        active: false,
      },
    ],
  },
  {
    id: 'settings',
    title: 'Configuration',
    items: [
      {
        id: 'store-settings',
        label: 'Store Settings',
        icon: 'Store',
        path: '/store-settings',
        description: 'Shop Configuration',
        phase: 23,
        active: false,
      },
      {
        id: 'team',
        label: 'Team & Roles',
        icon: 'Users2',
        path: '/team',
        description: 'User Management',
        phase: 24,
        active: false,
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: 'Settings',
        path: '/settings',
        description: 'System Preferences',
        phase: 25,
        active: false,
      },
    ],
  },
];

/**
 * Get all active navigation items (based on implemented phases)
 */
export const getActiveNavigation = () => {
  return NAVIGATION_SECTIONS.map(section => ({
    ...section,
    items: section.items.filter(item => item.active),
  })).filter(section => section.items.length > 0);
};

/**
 * Get navigation item by ID
 */
export const getNavigationItem = (itemId) => {
  for (const section of NAVIGATION_SECTIONS) {
    const item = section.items.find(i => i.id === itemId);
    if (item) return item;
  }
  return null;
};

/**
 * Get all navigation items for a specific phase
 */
export const getNavigationByPhase = (phaseNumber) => {
  const items = [];
  NAVIGATION_SECTIONS.forEach(section => {
    section.items.forEach(item => {
      if (item.phase === phaseNumber) {
        items.push({ ...item, section: section.title });
      }
    });
  });
  return items;
};

/**
 * Check if a navigation item is active/implemented
 */
export const isNavigationItemActive = (itemId) => {
  const item = getNavigationItem(itemId);
  return item ? item.active : false;
};

/**
 * Get total phase count
 */
export const TOTAL_PHASES = 25;

/**
 * Get current implemented phase
 */
export const getCurrentPhase = () => {
  let maxPhase = 1;
  NAVIGATION_SECTIONS.forEach(section => {
    section.items.forEach(item => {
      if (item.active && item.phase > maxPhase) {
        maxPhase = item.phase;
      }
    });
  });
  return maxPhase;
};

/**
 * Quick action items (displayed prominently)
 */
export const QUICK_ACTIONS = [
  {
    id: 'add-product',
    label: 'Add Product',
    icon: 'PlusCircle',
    path: '/products/new',
    color: 'primary',
    phase: 2,
  },
  {
    id: 'view-orders',
    label: 'View Orders',
    icon: 'ShoppingCart',
    path: '/orders',
    color: 'accent',
    phase: 4,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: 'BarChart3',
    path: '/analytics',
    color: 'primary',
    phase: 11,
  },
];

export default NAVIGATION_SECTIONS;
