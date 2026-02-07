import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import DashboardHome from '../pages/dashboard/DashboardHome';
import InventoryPage from '../pages/dashboard/InventoryPage';
import PosTerminal from '../pages/dashboard/PosTerminal';
import CustomersPage from '../pages/dashboard/CustomersPage';

/**
 * BEBSHA Routing Configuration
 * Centralized routing for all 25 phases
 * Routes are organized by feature modules for scalability
 */

// Placeholder component for future phases
const ComingSoon = ({ title = 'Coming Soon' }) => {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="text-center glass-card p-12 rounded-2xl">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full gradient-primary">
            <span className="text-3xl">🚀</span>
          </div>
        </div>
        <h1 className="neon-text text-3xl font-bold mb-4">
          {title}
        </h1>
        <p className="font-opensans text-gray-400 mb-6">
          This feature is coming in a future phase. Stay tuned!
        </p>
        <div className="inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-4 py-2">
          <div className="h-2 w-2 rounded-full bg-primary-500 animate-pulse" />
          <span className="font-poppins text-sm text-primary-400">In Development</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Router Configuration
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      // Redirect root to dashboard
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },

      // PHASE 1: Core Dashboard
      {
        path: 'dashboard',
        element: <DashboardHome />,
      },

      // PHASE 2: Inventory Management
      {
        path: 'products',
        element: <ComingSoon title="Product Management" />,
      },
      {
        path: 'products/new',
        element: <ComingSoon title="Add New Product" />,
      },
      {
        path: 'products/:id',
        element: <ComingSoon title="Product Details" />,
      },
      {
        path: 'inventory',
        element: <InventoryPage />,
      },

      // PHASE 3: Suppliers
      {
        path: 'suppliers',
        element: <ComingSoon title="Supplier Management" />,
      },

      // PHASE 4: Orders
      {
        path: 'orders',
        element: <ComingSoon title="Order Management" />,
      },
      {
        path: 'orders/:id',
        element: <ComingSoon title="Order Details" />,
      },
      
      // PHASE 3: POS Terminal
      {
        path: 'pos',
        element: <PosTerminal />,
      },

      // PHASE 5: Customers
      {
        path: 'customers',
        element: <CustomersPage />,
      },
      {
        path: 'customers/:id',
        element: <ComingSoon title="Customer Profile" />,
      },

      // PHASE 6: Abandoned Carts
      {
        path: 'abandoned-carts',
        element: <ComingSoon title="Abandoned Cart Recovery" />,
      },

      // PHASE 7: Marketing Campaigns
      {
        path: 'campaigns',
        element: <ComingSoon title="Marketing Campaigns" />,
      },

      // PHASE 8: Discounts
      {
        path: 'discounts',
        element: <ComingSoon title="Discount Management" />,
      },

      // PHASE 9: Email Marketing
      {
        path: 'email-marketing',
        element: <ComingSoon title="Email Marketing" />,
      },

      // PHASE 10: SEO Tools
      {
        path: 'seo',
        element: <ComingSoon title="SEO Optimization" />,
      },

      // PHASE 11: Analytics
      {
        path: 'analytics',
        element: <ComingSoon title="Business Analytics" />,
      },

      // PHASE 12: Reports
      {
        path: 'reports',
        element: <ComingSoon title="Custom Reports" />,
      },

      // PHASE 13: Forecasting
      {
        path: 'forecasting',
        element: <ComingSoon title="Sales Forecasting" />,
      },

      // PHASE 14: Transactions
      {
        path: 'transactions',
        element: <ComingSoon title="Transaction Management" />,
      },

      // PHASE 15: Invoices
      {
        path: 'invoices',
        element: <ComingSoon title="Invoice Management" />,
      },

      // PHASE 16: Tax Management
      {
        path: 'tax-management',
        element: <ComingSoon title="Tax Management" />,
      },

      // PHASE 17: Workflows
      {
        path: 'workflows',
        element: <ComingSoon title="Workflow Automation" />,
      },

      // PHASE 18: AI Assistant
      {
        path: 'ai-assistant',
        element: <ComingSoon title="AI Assistant" />,
      },

      // PHASE 19: Chatbots
      {
        path: 'chatbots',
        element: <ComingSoon title="Customer Chatbots" />,
      },

      // PHASE 20: Integrations
      {
        path: 'integrations',
        element: <ComingSoon title="Third-Party Integrations" />,
      },

      // PHASE 21: API Keys
      {
        path: 'api-keys',
        element: <ComingSoon title="API Management" />,
      },

      // PHASE 22: Webhooks
      {
        path: 'webhooks',
        element: <ComingSoon title="Webhook Management" />,
      },

      // PHASE 23: Store Settings
      {
        path: 'store-settings',
        element: <ComingSoon title="Store Configuration" />,
      },

      // PHASE 24: Team Management
      {
        path: 'team',
        element: <ComingSoon title="Team & Roles" />,
      },

      // PHASE 25: Settings
      {
        path: 'settings',
        element: <ComingSoon title="System Settings" />,
      },

      // 404 Not Found
      {
        path: '*',
        element: (
          <div className="flex h-full items-center justify-center">
            <div className="text-center glass-card p-12 rounded-2xl">
              <h1 className="neon-text text-6xl font-bold mb-4">404</h1>
              <p className="font-poppins text-xl text-white mb-2">Page Not Found</p>
              <p className="font-opensans text-gray-400 mb-6">
                The page you're looking for doesn't exist.
              </p>
              <a
                href="/dashboard"
                className="inline-block glass-button px-6 py-3 rounded-lg font-poppins text-sm"
              >
                Back to Dashboard
              </a>
            </div>
          </div>
        ),
      },
    ],
  },
]);

export default router;
