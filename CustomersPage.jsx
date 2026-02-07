import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import { CustomerProvider, useCustomer } from '../../context/CustomerContext';
import { formatCurrency } from '../../utils/posCalculations';
import CustomerTable from '../../components/crm/CustomerTable';
import AddCustomerModal from '../../components/crm/AddCustomerModal';
import GlassCard from '../ui/GlassCard';

/**
 * CustomersPage Component
 * Main CRM page with customer table and detail drawer
 * Phase 4: CRM & Loyalty System
 */

const CustomersPageContent = () => {
  const { updateUiState } = useGlobal();
  const {
    filters,
    updateFilters,
    getCustomerStats,
    selectedCustomer,
    setSelectedCustomer,
    getCustomerHistory,
  } = useCustomer();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const stats = getCustomerStats();

  useEffect(() => {
    updateUiState({
      pageTitle: 'Customer Management',
      activeSection: 'customers',
    });
  }, []);

  // Open detail drawer when customer is selected
  useEffect(() => {
    if (selectedCustomer) {
      setShowDetailDrawer(true);
    }
  }, [selectedCustomer]);

  // Close detail drawer
  const handleCloseDrawer = () => {
    setShowDetailDrawer(false);
    setTimeout(() => setSelectedCustomer(null), 300);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Get tier color
  const getTierColor = (tier) => {
    const colors = {
      bronze: 'text-amber-400',
      silver: 'text-gray-300',
      gold: 'text-yellow-400',
      platinum: 'text-purple-400',
    };
    return colors[tier] || colors.bronze;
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
            CLIENT DATABASE
          </h1>
          <p className="font-opensans text-gray-400">
            Manage customers, track loyalty points, and view purchase history
          </p>
        </div>

        {/* Add Customer Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 rounded-xl gradient-primary px-6 py-3 font-poppins text-sm font-semibold text-white shadow-glow-md"
        >
          <LucideIcons.UserPlus className="h-5 w-5" />
          Add Customer
        </motion.button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-3">
            <LucideIcons.Users className="h-8 w-8 text-primary-400" />
          </div>
          <p className="font-opensans text-sm text-gray-400 mb-1">Total Customers</p>
          <p className="font-roboto text-3xl font-bold text-white">
            {stats.totalCustomers}
          </p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-3">
            <LucideIcons.DollarSign className="h-8 w-8 text-green-400" />
          </div>
          <p className="font-opensans text-sm text-gray-400 mb-1">Total Revenue</p>
          <p className="font-roboto text-3xl font-bold text-white">
            {formatCurrency(stats.totalRevenue)}
          </p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-3">
            <LucideIcons.TrendingUp className="h-8 w-8 text-blue-400" />
          </div>
          <p className="font-opensans text-sm text-gray-400 mb-1">Avg. Spend</p>
          <p className="font-roboto text-3xl font-bold text-white">
            {formatCurrency(stats.averageSpend)}
          </p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-3">
            <LucideIcons.Award className="h-8 w-8 text-yellow-400" />
          </div>
          <p className="font-opensans text-sm text-gray-400 mb-1">Total Points</p>
          <p className="font-roboto text-3xl font-bold text-white">
            {stats.totalPoints.toLocaleString()}
          </p>
        </GlassCard>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <GlassCard className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Bar */}
            <div className="md:col-span-2">
              <div className="relative">
                <LucideIcons.Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => updateFilters({ search: e.target.value })}
                  placeholder="Search by name, email, or phone..."
                  className="glass-input w-full rounded-xl py-3 pl-10 pr-4 font-poppins text-sm text-white placeholder-gray-500"
                />
              </div>
            </div>

            {/* Tier Filter */}
            <div className="relative">
              <LucideIcons.Filter className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
              <select
                value={filters.tier}
                onChange={(e) => updateFilters({ tier: e.target.value })}
                className="glass-input w-full rounded-xl py-3 pl-10 pr-4 font-poppins text-sm text-white appearance-none cursor-pointer"
              >
                <option value="all">All Tiers</option>
                <option value="bronze">Bronze</option>
                <option value="silver">Silver</option>
                <option value="gold">Gold</option>
                <option value="platinum">Platinum</option>
              </select>
              <LucideIcons.ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Customer Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <CustomerTable onCustomerClick={(customer) => setSelectedCustomer(customer)} />
      </motion.div>

      {/* Add Customer Modal */}
      <AddCustomerModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      {/* Customer Detail Drawer */}
      <AnimatePresence>
        {showDetailDrawer && selectedCustomer && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={handleCloseDrawer}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-50 h-full w-full max-w-2xl glass-sidebar overflow-y-auto"
            >
              <div className="p-8">
                {/* Header */}
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={selectedCustomer.avatar}
                      alt={selectedCustomer.name}
                      className="h-20 w-20 rounded-full object-cover ring-4 ring-primary-500/30"
                    />
                    <div>
                      <h2 className="font-anton text-2xl text-white tracking-wide mb-1">
                        {selectedCustomer.name}
                      </h2>
                      <p className="font-opensans text-sm text-gray-400">
                        Customer since {formatDate(selectedCustomer.joinedDate)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleCloseDrawer}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <LucideIcons.X className="h-6 w-6" />
                  </button>
                </div>

                {/* Customer Info Cards */}
                <div className="space-y-6">
                  {/* Contact Information */}
                  <GlassCard className="p-6">
                    <h3 className="font-poppins text-lg font-semibold text-white mb-4">
                      Contact Information
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <LucideIcons.Mail className="h-5 w-5 text-gray-400" />
                        <span className="font-opensans text-sm text-white">
                          {selectedCustomer.email}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <LucideIcons.Phone className="h-5 w-5 text-gray-400" />
                        <span className="font-opensans text-sm text-white">
                          {selectedCustomer.phone}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <LucideIcons.MapPin className="h-5 w-5 text-gray-400" />
                        <span className="font-opensans text-sm text-white">
                          {selectedCustomer.address || 'No address provided'}
                        </span>
                      </div>
                    </div>
                  </GlassCard>

                  {/* Loyalty Status */}
                  <GlassCard className="p-6">
                    <h3 className="font-poppins text-lg font-semibold text-white mb-4">
                      Loyalty Status
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-opensans text-xs text-gray-400 mb-1">Tier</p>
                        <p className={`font-anton text-2xl uppercase ${getTierColor(selectedCustomer.tier)}`}>
                          {selectedCustomer.tier}
                        </p>
                      </div>
                      <div>
                        <p className="font-opensans text-xs text-gray-400 mb-1">Points</p>
                        <p className="font-roboto text-2xl font-bold text-white">
                          {selectedCustomer.loyaltyPoints}
                        </p>
                      </div>
                      <div>
                        <p className="font-opensans text-xs text-gray-400 mb-1">Total Spend</p>
                        <p className="font-roboto text-lg font-bold text-white">
                          {formatCurrency(selectedCustomer.totalSpend)}
                        </p>
                      </div>
                      <div>
                        <p className="font-opensans text-xs text-gray-400 mb-1">Last Visit</p>
                        <p className="font-opensans text-sm text-white">
                          {formatDate(selectedCustomer.lastVisit)}
                        </p>
                      </div>
                    </div>
                  </GlassCard>

                  {/* Purchase History */}
                  <GlassCard className="p-6">
                    <h3 className="font-poppins text-lg font-semibold text-white mb-4">
                      Purchase History
                    </h3>
                    <div className="space-y-3">
                      {getCustomerHistory(selectedCustomer.id).map((order) => (
                        <div
                          key={order.id}
                          className="glass-panel rounded-lg p-4 hover:bg-white/5 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-poppins text-sm font-semibold text-white">
                              Order {order.id.slice(-3)}
                            </p>
                            <p className="font-roboto text-sm font-bold text-primary-400">
                              {formatCurrency(order.total)}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-400">
                            <span className="font-opensans">
                              {formatDate(order.date)}
                            </span>
                            <span className="font-opensans">
                              {order.items} items • {order.paymentMethod}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Notes */}
                  {selectedCustomer.notes && (
                    <GlassCard className="p-6">
                      <h3 className="font-poppins text-lg font-semibold text-white mb-3">
                        Notes
                      </h3>
                      <p className="font-opensans text-sm text-gray-300">
                        {selectedCustomer.notes}
                      </p>
                    </GlassCard>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * CustomersPage Wrapper
 * Wraps content in CustomerProvider
 */
const CustomersPage = () => {
  return (
    <CustomerProvider>
      <CustomersPageContent />
    </CustomerProvider>
  );
};

export default CustomersPage;
