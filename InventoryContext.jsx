import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockInventory } from '../data/mockInventory';

/**
 * Inventory Context
 * Dedicated state management for product inventory
 * Phase 2: Inventory Management
 */

const InventoryContext = createContext(undefined);

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within InventoryProvider');
  }
  return context;
};

export const InventoryProvider = ({ children }) => {
  // Products State
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    status: 'all',
    stockLevel: 'all', // all, in-stock, low-stock, out-of-stock
  });
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'asc', // asc or desc
  });

  // Initialize products from mock data
  useEffect(() => {
    const initializeProducts = async () => {
      setLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setProducts(mockInventory);
      setLoading(false);
    };

    initializeProducts();
  }, []);

  /**
   * Add a new product
   */
  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: `prod_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProducts(prev => [product, ...prev]);
    return product;
  };

  /**
   * Update an existing product
   */
  const updateProduct = (id, updates) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id
          ? { ...product, ...updates, updatedAt: new Date().toISOString() }
          : product
      )
    );
  };

  /**
   * Delete a product
   */
  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(product => product.id !== id));
    if (selectedProduct?.id === id) {
      setSelectedProduct(null);
    }
  };

  /**
   * Update product stock
   */
  const updateStock = (id, newQuantity) => {
    if (newQuantity < 0) {
      console.error('Stock quantity cannot be negative');
      return false;
    }

    setProducts(prev =>
      prev.map(product =>
        product.id === id
          ? {
              ...product,
              stock: newQuantity,
              updatedAt: new Date().toISOString(),
            }
          : product
      )
    );
    return true;
  };

  /**
   * Bulk update stock (for multiple products)
   */
  const bulkUpdateStock = (updates) => {
    // updates is an array of { id, quantity }
    setProducts(prev =>
      prev.map(product => {
        const update = updates.find(u => u.id === product.id);
        if (update) {
          return {
            ...product,
            stock: update.quantity,
            updatedAt: new Date().toISOString(),
          };
        }
        return product;
      })
    );
  };

  /**
   * Get low stock items (stock < 5)
   */
  const getLowStockItems = () => {
    return products.filter(product => product.stock < 5 && product.stock > 0);
  };

  /**
   * Get out of stock items
   */
  const getOutOfStockItems = () => {
    return products.filter(product => product.stock === 0);
  };

  /**
   * Get products by category
   */
  const getProductsByCategory = (category) => {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
  };

  /**
   * Get unique categories
   */
  const getCategories = () => {
    const categories = [...new Set(products.map(product => product.category))];
    return categories.sort();
  };

  /**
   * Search products
   */
  const searchProducts = (query) => {
    if (!query) return products;
    
    const lowerQuery = query.toLowerCase();
    return products.filter(product =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.sku.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );
  };

  /**
   * Get filtered and sorted products
   */
  const getFilteredProducts = () => {
    let filtered = [...products];

    // Apply search filter
    if (filters.search) {
      const lowerQuery = filters.search.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.sku.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
      );
    }

    // Apply category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Apply status filter
    if (filters.status !== 'all') {
      filtered = filtered.filter(product => product.status === filters.status);
    }

    // Apply stock level filter
    if (filters.stockLevel !== 'all') {
      switch (filters.stockLevel) {
        case 'in-stock':
          filtered = filtered.filter(product => product.stock >= 5);
          break;
        case 'low-stock':
          filtered = filtered.filter(product => product.stock > 0 && product.stock < 5);
          break;
        case 'out-of-stock':
          filtered = filtered.filter(product => product.stock === 0);
          break;
        default:
          break;
      }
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
      category: 'all',
      status: 'all',
      stockLevel: 'all',
    });
  };

  /**
   * Get inventory statistics
   */
  const getInventoryStats = () => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const totalCost = products.reduce((sum, p) => sum + (p.cost * p.stock), 0);
    const lowStockCount = getLowStockItems().length;
    const outOfStockCount = getOutOfStockItems().length;

    // Get top category
    const categoryCounts = products.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {});
    const topCategory = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0];

    // Calculate profit potential
    const profitPotential = totalValue - totalCost;
    const profitMargin = totalValue > 0 ? ((profitPotential / totalValue) * 100) : 0;

    return {
      totalProducts,
      totalValue,
      totalCost,
      profitPotential,
      profitMargin,
      lowStockCount,
      outOfStockCount,
      topCategory: topCategory ? { name: topCategory[0], count: topCategory[1] } : null,
      activeProducts: products.filter(p => p.status === 'active').length,
      draftProducts: products.filter(p => p.status === 'draft').length,
    };
  };

  /**
   * Get product by ID
   */
  const getProductById = (id) => {
    return products.find(product => product.id === id);
  };

  /**
   * Duplicate product
   */
  const duplicateProduct = (id) => {
    const product = getProductById(id);
    if (!product) return null;

    const duplicated = {
      ...product,
      id: `prod_${Date.now()}`,
      name: `${product.name} (Copy)`,
      sku: `${product.sku}-COPY`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProducts(prev => [duplicated, ...prev]);
    return duplicated;
  };

  const value = {
    // State
    products,
    loading,
    selectedProduct,
    filters,
    sortConfig,

    // Actions
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    bulkUpdateStock,
    setSelectedProduct,
    updateFilters,
    updateSort,
    resetFilters,
    duplicateProduct,

    // Computed/Queries
    getLowStockItems,
    getOutOfStockItems,
    getProductsByCategory,
    getCategories,
    searchProducts,
    getFilteredProducts,
    getInventoryStats,
    getProductById,
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
};

export default InventoryContext;
