import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import { InventoryProvider } from '../../context/InventoryContext';
import InventoryStats from '../../components/inventory/InventoryStats';
import ProductTable from '../../components/inventory/ProductTable';

/**
 * InventoryPage Component
 * Main inventory management page
 * Phase 2: Inventory Management
 */

const InventoryPageContent = () => {
  const { updateUiState } = useGlobal();

  useEffect(() => {
    updateUiState({
      pageTitle: 'Inventory Management',
      activeSection: 'inventory',
    });
  }, []);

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
            INVENTORY MANAGEMENT
          </h1>
          <p className="font-opensans text-gray-400">
            Manage your products, track stock levels, and monitor inventory value
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl glass-button px-4 py-3 font-poppins text-sm font-medium text-white"
          >
            <LucideIcons.Download className="h-4 w-4" />
            Export
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl gradient-primary px-4 py-3 font-poppins text-sm font-semibold text-white shadow-glow-md"
          >
            <LucideIcons.Plus className="h-4 w-4" />
            Add Product
          </motion.button>
        </div>
      </motion.div>

      {/* Inventory Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <InventoryStats />
      </motion.div>

      {/* Product Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <ProductTable />
      </motion.div>

      {/* Keyboard Shortcuts Helper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="fixed bottom-6 right-6 z-10"
      >
        <div className="glass-panel rounded-lg px-4 py-2">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <div className="flex items-center gap-1">
              <kbd className="rounded bg-white/10 px-2 py-1 font-roboto">⌘</kbd>
              <span>+</span>
              <kbd className="rounded bg-white/10 px-2 py-1 font-roboto">K</kbd>
              <span>Search</span>
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-1">
              <kbd className="rounded bg-white/10 px-2 py-1 font-roboto">⌘</kbd>
              <span>+</span>
              <kbd className="rounded bg-white/10 px-2 py-1 font-roboto">N</kbd>
              <span>New Product</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * InventoryPage Wrapper
 * Wraps content in InventoryProvider
 */
const InventoryPage = () => {
  return (
    <InventoryProvider>
      <InventoryPageContent />
    </InventoryProvider>
  );
};

export default InventoryPage;
