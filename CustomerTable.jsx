import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useCustomer } from '../../context/CustomerContext';
import { formatCurrency } from '../../utils/posCalculations';
import GlassCard from '../ui/GlassCard';

/**
 * CustomerTable Component
 * Premium glassmorphic customer table with gold badges for VIP customers
 * Phase 4: CRM & Loyalty System
 */

const CustomerTable = ({ onCustomerClick }) => {
  const {
    getFilteredCustomers,
    sortConfig,
    updateSort,
    deleteCustomer,
    setSelectedCustomer,
  } = useCustomer();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);

  const customers = getFilteredCustomers();

  // Get tier badge color
  const getTierBadge = (tier) => {
    const badges = {
      bronze: { color: 'bg-amber-700/30 text-amber-400', icon: LucideIcons.Award },
      silver: { color: 'bg-gray-400/30 text-gray-300', icon: LucideIcons.Award },
      gold: { color: 'bg-yellow-500/30 text-yellow-400', icon: LucideIcons.Crown },
      platinum: { color: 'bg-purple-500/30 text-purple-400', icon: LucideIcons.Gem },
    };
    return badges[tier] || badges.bronze;
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  // Handle delete
  const handleDeleteClick = (customer) => {
    setCustomerToDelete(customer);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (customerToDelete) {
      deleteCustomer(customerToDelete.id);
      setShowDeleteModal(false);
      setCustomerToDelete(null);
    }
  };

  // Handle sort
  const handleSort = (key) => {
    updateSort(key);
  };

  // Get sort icon
  const getSortIcon = (key) => {
    if (sortConfig.key !== key) {
      return <LucideIcons.ChevronsUpDown className="h-4 w-4 text-gray-500" />;
    }
    return sortConfig.direction === 'asc' 
      ? <LucideIcons.ChevronUp className="h-4 w-4 text-primary-400" />
      : <LucideIcons.ChevronDown className="h-4 w-4 text-primary-400" />;
  };

  // Handle customer click
  const handleCustomerClick = (customer) => {
    setSelectedCustomer(customer);
    if (onCustomerClick) {
      onCustomerClick(customer);
    }
  };

  return (
    <>
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-left font-poppins text-sm font-semibold text-gray-300">
                  Customer
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('phone')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Contact
                    {getSortIcon('phone')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('totalSpend')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Total Spend
                    {getSortIcon('totalSpend')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('loyaltyPoints')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Points
                    {getSortIcon('loyaltyPoints')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('lastVisit')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Last Visit
                    {getSortIcon('lastVisit')}
                  </button>
                </th>
                <th className="px-6 py-4 text-right font-poppins text-sm font-semibold text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {customers.map((customer, index) => {
                  const tierBadge = getTierBadge(customer.tier);
                  const TierIcon = tierBadge.icon;
                  const isVIP = customer.loyaltyPoints > 500;

                  return (
                    <motion.tr
                      key={customer.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 group transition-colors cursor-pointer"
                      onClick={() => handleCustomerClick(customer)}
                    >
                      {/* Customer Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 shrink-0">
                            <img
                              src={customer.avatar}
                              alt={customer.name}
                              className="h-full w-full rounded-full object-cover ring-2 ring-white/10 group-hover:ring-primary-400/50 transition-all"
                            />
                            {isVIP && (
                              <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-500 shadow-lg">
                                <LucideIcons.Crown className="h-3 w-3 text-yellow-900" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-anton text-sm text-white truncate group-hover:text-primary-400 transition-colors">
                              {customer.name}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-poppins ${tierBadge.color}`}>
                                <TierIcon className="h-3 w-3" />
                                {customer.tier.charAt(0).toUpperCase() + customer.tier.slice(1)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-6 py-4">
                        <div className="min-w-0">
                          <p className="font-opensans text-sm text-white truncate">
                            {customer.email}
                          </p>
                          <p className="font-opensans text-xs text-gray-400 mt-1">
                            {customer.phone}
                          </p>
                        </div>
                      </td>

                      {/* Total Spend */}
                      <td className="px-6 py-4">
                        <p className="font-roboto text-sm font-semibold text-white">
                          {formatCurrency(customer.totalSpend)}
                        </p>
                      </td>

                      {/* Loyalty Points */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                            <span className="font-roboto text-xs font-bold text-white">
                              {customer.loyaltyPoints}
                            </span>
                          </div>
                          {isVIP && (
                            <span className="font-opensans text-xs text-yellow-400 flex items-center gap-1">
                              <LucideIcons.Sparkles className="h-3 w-3" />
                              VIP
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Last Visit */}
                      <td className="px-6 py-4">
                        <p className="font-opensans text-sm text-gray-400">
                          {formatDate(customer.lastVisit)}
                        </p>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCustomerClick(customer);
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-lg glass-panel hover:bg-primary-500/20 transition-colors group/btn"
                            title="View Details"
                          >
                            <LucideIcons.Eye className="h-4 w-4 text-gray-400 group-hover/btn:text-primary-400 transition-colors" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              // Edit functionality - can be implemented later
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-lg glass-panel hover:bg-blue-500/20 transition-colors group/btn"
                            title="Edit Customer"
                          >
                            <LucideIcons.Edit2 className="h-4 w-4 text-gray-400 group-hover/btn:text-blue-400 transition-colors" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteClick(customer);
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded-lg glass-panel hover:bg-red-500/20 transition-colors group/btn"
                            title="Delete Customer"
                          >
                            <LucideIcons.Trash2 className="h-4 w-4 text-gray-400 group-hover/btn:text-red-400 transition-colors" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>

          {/* Empty State */}
          {customers.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16"
            >
              <LucideIcons.Users className="h-16 w-16 text-gray-600 mb-4" />
              <p className="font-poppins text-lg text-gray-400 mb-2">No customers found</p>
              <p className="font-opensans text-sm text-gray-500">
                Try adjusting your filters or add a new customer
              </p>
            </motion.div>
          )}
        </div>
      </GlassCard>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && customerToDelete && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowDeleteModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-md"
            >
              <GlassCard className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20">
                    <LucideIcons.AlertTriangle className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-poppins text-lg font-semibold text-white">
                      Delete Customer
                    </h3>
                    <p className="font-opensans text-sm text-gray-400">
                      This action cannot be undone
                    </p>
                  </div>
                </div>
                <p className="font-opensans text-sm text-gray-300 mb-6">
                  Are you sure you want to delete <span className="font-anton text-white">"{customerToDelete.name}"</span>? 
                  All purchase history and loyalty points will be lost.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 rounded-lg glass-panel px-4 py-2 font-poppins text-sm text-white hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="flex-1 rounded-lg bg-red-500 px-4 py-2 font-poppins text-sm font-semibold text-white hover:bg-red-600 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CustomerTable;
