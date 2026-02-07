import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockCustomers, getMockPurchaseHistory } from '../data/mockCustomers';

/**
 * Customer Context
 * CRM and Loyalty System state management
 * Phase 4: CRM & Loyalty System
 */

const CustomerContext = createContext(undefined);

export const useCustomer = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error('useCustomer must be used within CustomerProvider');
  }
  return context;
};

export const CustomerProvider = ({ children }) => {
  // Customers State
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    tier: 'all', // all, bronze, silver, gold, platinum
    status: 'all', // all, active, inactive
  });
  const [sortConfig, setSortConfig] = useState({
    key: 'totalSpend',
    direction: 'desc',
  });

  // Loyalty points calculation constant
  const POINTS_PER_DOLLAR = 0.1; // $10 = 1 point

  // Initialize customers from mock data
  useEffect(() => {
    const initializeCustomers = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 300));
      setCustomers(mockCustomers);
      setLoading(false);
    };

    initializeCustomers();
  }, []);

  /**
   * Calculate loyalty points from amount spent
   * Every $10 spent = 1 loyalty point
   * @param {number} amount - Amount spent in dollars
   * @returns {number} Loyalty points earned
   */
  const calculateLoyaltyPoints = (amount) => {
    return Math.floor(amount * POINTS_PER_DOLLAR);
  };

  /**
   * Calculate tier based on total spend
   * @param {number} totalSpend - Total amount spent
   * @returns {string} Customer tier
   */
  const calculateTier = (totalSpend) => {
    if (totalSpend >= 5000) return 'platinum';
    if (totalSpend >= 2000) return 'gold';
    if (totalSpend >= 1000) return 'silver';
    return 'bronze';
  };

  /**
   * Add a new customer
   * @param {Object} customerData - Customer information
   * @returns {Object} Created customer
   */
  const addCustomer = (customerData) => {
    const customer = {
      id: `cust_${Date.now()}`,
      name: customerData.name,
      email: customerData.email,
      phone: customerData.phone,
      address: customerData.address || '',
      totalSpend: 0,
      loyaltyPoints: 0,
      tier: 'bronze',
      lastVisit: null,
      joinedDate: new Date().toISOString(),
      avatar: customerData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
      status: 'active',
      notes: customerData.notes || '',
      preferences: {
        emailNotifications: true,
        smsNotifications: true,
        newsletter: true,
      },
      metadata: {
        source: customerData.source || 'manual',
        referredBy: customerData.referredBy || null,
      },
    };

    setCustomers(prev => [customer, ...prev]);
    return customer;
  };

  /**
   * Update an existing customer
   * @param {string} id - Customer ID
   * @param {Object} updates - Fields to update
   */
  const updateCustomer = (id, updates) => {
    setCustomers(prev =>
      prev.map(customer =>
        customer.id === id
          ? { ...customer, ...updates }
          : customer
      )
    );
  };

  /**
   * Update customer spend and recalculate loyalty points
   * CRITICAL: This is the main function for loyalty point calculation
   * @param {string} id - Customer ID
   * @param {number} amount - Amount to add to total spend
   * @returns {Object} Updated customer data
   */
  const updateCustomerSpend = (id, amount) => {
    let updatedCustomer = null;

    setCustomers(prev =>
      prev.map(customer => {
        if (customer.id === id) {
          const newTotalSpend = customer.totalSpend + amount;
          const newLoyaltyPoints = calculateLoyaltyPoints(newTotalSpend);
          const newTier = calculateTier(newTotalSpend);

          updatedCustomer = {
            ...customer,
            totalSpend: newTotalSpend,
            loyaltyPoints: newLoyaltyPoints,
            tier: newTier,
            lastVisit: new Date().toISOString(),
          };

          return updatedCustomer;
        }
        return customer;
      })
    );

    return updatedCustomer;
  };

  /**
   * Add purchase to customer (for POS integration)
   * @param {string} customerId - Customer ID
   * @param {Object} purchaseData - Purchase details
   */
  const addPurchase = (customerId, purchaseData) => {
    const { total, items, paymentMethod } = purchaseData;
    
    // Update customer spend and loyalty points
    const updatedCustomer = updateCustomerSpend(customerId, total);

    // In Phase 28, this will create a purchase record in the database
    // For now, we're just updating the customer totals

    return {
      success: true,
      customer: updatedCustomer,
      pointsEarned: calculateLoyaltyPoints(total),
    };
  };

  /**
   * Delete a customer
   * @param {string} id - Customer ID
   */
  const deleteCustomer = (id) => {
    setCustomers(prev => prev.filter(customer => customer.id !== id));
    if (selectedCustomer?.id === id) {
      setSelectedCustomer(null);
    }
  };

  /**
   * Get customer by ID
   * @param {string} id - Customer ID
   * @returns {Object|null} Customer object
   */
  const getCustomerById = (id) => {
    return customers.find(customer => customer.id === id);
  };

  /**
   * Get customer purchase history
   * In Phase 28, this will fetch from the database
   * @param {string} id - Customer ID
   * @returns {Array} Purchase history
   */
  const getCustomerHistory = (id) => {
    // Mock data for now - will be replaced with API call in Phase 28
    return getMockPurchaseHistory(id);
  };

  /**
   * Search customers
   * @param {string} query - Search query
   * @returns {Array} Matching customers
   */
  const searchCustomers = (query) => {
    if (!query) return customers;
    
    const lowerQuery = query.toLowerCase();
    return customers.filter(customer =>
      customer.name.toLowerCase().includes(lowerQuery) ||
      customer.email.toLowerCase().includes(lowerQuery) ||
      customer.phone.includes(query)
    );
  };

  /**
   * Get filtered and sorted customers
   */
  const getFilteredCustomers = () => {
    let filtered = [...customers];

    // Apply search filter
    if (filters.search) {
      const lowerQuery = filters.search.toLowerCase();
      filtered = filtered.filter(customer =>
        customer.name.toLowerCase().includes(lowerQuery) ||
        customer.email.toLowerCase().includes(lowerQuery) ||
        customer.phone.includes(lowerQuery)
      );
    }

    // Apply tier filter
    if (filters.tier !== 'all') {
      filtered = filtered.filter(customer => customer.tier === filters.tier);
    }

    // Apply status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(customer => customer.status === filters.status);
    }

    // Apply sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        // Handle string comparison
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  };

  /**
   * Update filters
   */
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  /**
   * Update sort configuration
   */
  const updateSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  /**
   * Reset filters
   */
  const resetFilters = () => {
    setFilters({
      search: '',
      tier: 'all',
      status: 'all',
    });
  };

  /**
   * Get customers by tier
   */
  const getCustomersByTier = (tier) => {
    return customers.filter(customer => customer.tier === tier);
  };

  /**
   * Get top customers by spend
   */
  const getTopCustomers = (limit = 10) => {
    return [...customers]
      .sort((a, b) => b.totalSpend - a.totalSpend)
      .slice(0, limit);
  };

  /**
   * Get customer statistics
   */
  const getCustomerStats = () => {
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => c.status === 'active').length;
    const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpend, 0);
    const averageSpend = totalCustomers > 0 ? totalRevenue / totalCustomers : 0;
    const totalPoints = customers.reduce((sum, c) => sum + c.loyaltyPoints, 0);

    // Tier distribution
    const tierDistribution = {
      bronze: customers.filter(c => c.tier === 'bronze').length,
      silver: customers.filter(c => c.tier === 'silver').length,
      gold: customers.filter(c => c.tier === 'gold').length,
      platinum: customers.filter(c => c.tier === 'platinum').length,
    };

    return {
      totalCustomers,
      activeCustomers,
      totalRevenue,
      averageSpend,
      totalPoints,
      tierDistribution,
    };
  };

  /**
   * Redeem loyalty points
   * @param {string} customerId - Customer ID
   * @param {number} points - Points to redeem
   * @returns {Object} Redemption result
   */
  const redeemPoints = (customerId, points) => {
    const customer = getCustomerById(customerId);
    
    if (!customer) {
      return { success: false, error: 'Customer not found' };
    }

    if (customer.loyaltyPoints < points) {
      return { success: false, error: 'Insufficient points' };
    }

    // Deduct points
    updateCustomer(customerId, {
      loyaltyPoints: customer.loyaltyPoints - points,
    });

    // Calculate discount value (1 point = $1 discount)
    const discountValue = points;

    return {
      success: true,
      pointsRedeemed: points,
      discountValue: discountValue,
      remainingPoints: customer.loyaltyPoints - points,
    };
  };

  const value = {
    // State
    customers,
    loading,
    selectedCustomer,
    filters,
    sortConfig,

    // Actions
    addCustomer,
    updateCustomer,
    updateCustomerSpend,
    addPurchase,
    deleteCustomer,
    setSelectedCustomer,
    updateFilters,
    updateSort,
    resetFilters,
    redeemPoints,

    // Computed/Queries
    getCustomerById,
    getCustomerHistory,
    searchCustomers,
    getFilteredCustomers,
    getCustomersByTier,
    getTopCustomers,
    getCustomerStats,
    calculateLoyaltyPoints,
    calculateTier,

    // Constants
    POINTS_PER_DOLLAR,
  };

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
};

export default CustomerContext;
