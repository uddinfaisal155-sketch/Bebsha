import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useInventory } from '../../context/InventoryContext';
import GlassCard from '../ui/GlassCard';

/**
 * ProductTable Component
 * High-performance product table with search, filters, and actions
 * Phase 2: Inventory Management
 */

const ProductTable = () => {
  const {
    getFilteredProducts,
    filters,
    updateFilters,
    sortConfig,
    updateSort,
    getCategories,
    deleteProduct,
    updateStock,
    setSelectedProduct,
  } = useInventory();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [editingStock, setEditingStock] = useState(null);
  const [stockInput, setStockInput] = useState('');

  const products = getFilteredProducts();
  const categories = getCategories();

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  // Get stock status
  const getStockStatus = (stock) => {
    if (stock === 0) return { label: 'Out of Stock', color: 'red' };
    if (stock < 5) return { label: 'Low Stock', color: 'yellow' };
    return { label: 'In Stock', color: 'green' };
  };

  // Handle delete confirmation
  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.id);
      setShowDeleteModal(false);
      setProductToDelete(null);
    }
  };

  // Handle stock editing
  const handleStockEdit = (product) => {
    setEditingStock(product.id);
    setStockInput(product.stock.toString());
  };

  const handleStockUpdate = (productId) => {
    const newStock = parseInt(stockInput, 10);
    if (!isNaN(newStock) && newStock >= 0) {
      updateStock(productId, newStock);
    }
    setEditingStock(null);
    setStockInput('');
  };

  const handleStockCancel = () => {
    setEditingStock(null);
    setStockInput('');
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

  return (
    <div className="space-y-6">
      {/* Filters Section */}
      <GlassCard className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search Bar */}
          <div className="md:col-span-2">
            <div className="relative">
              <LucideIcons.Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => updateFilters({ search: e.target.value })}
                placeholder="Search by name or SKU..."
                className="glass-input w-full rounded-xl py-3 pl-10 pr-4 font-poppins text-sm text-white placeholder-gray-500"
              />
              {filters.search && (
                <button
                  onClick={() => updateFilters({ search: '' })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <LucideIcons.X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="relative">
            <LucideIcons.Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none z-10" />
            <select
              value={filters.category}
              onChange={(e) => updateFilters({ category: e.target.value })}
              className="glass-input w-full rounded-xl py-3 pl-10 pr-4 font-poppins text-sm text-white appearance-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <LucideIcons.ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Stock Level Filter */}
          <div className="relative">
            <LucideIcons.Package className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none z-10" />
            <select
              value={filters.stockLevel}
              onChange={(e) => updateFilters({ stockLevel: e.target.value })}
              className="glass-input w-full rounded-xl py-3 pl-10 pr-4 font-poppins text-sm text-white appearance-none cursor-pointer"
            >
              <option value="all">All Stock Levels</option>
              <option value="in-stock">In Stock (5+)</option>
              <option value="low-stock">Low Stock (1-4)</option>
              <option value="out-of-stock">Out of Stock</option>
            </select>
            <LucideIcons.ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Active Filters Display */}
        {(filters.search || filters.category !== 'all' || filters.stockLevel !== 'all') && (
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
            <span className="font-opensans text-sm text-gray-400">Active Filters:</span>
            <div className="flex flex-wrap gap-2">
              {filters.search && (
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-3 py-1 font-poppins text-xs text-primary-300">
                  Search: "{filters.search}"
                  <button onClick={() => updateFilters({ search: '' })}>
                    <LucideIcons.X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.category !== 'all' && (
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-3 py-1 font-poppins text-xs text-primary-300">
                  Category: {filters.category}
                  <button onClick={() => updateFilters({ category: 'all' })}>
                    <LucideIcons.X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {filters.stockLevel !== 'all' && (
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-3 py-1 font-poppins text-xs text-primary-300">
                  Stock: {filters.stockLevel.replace('-', ' ')}
                  <button onClick={() => updateFilters({ stockLevel: 'all' })}>
                    <LucideIcons.X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
          </div>
        )}
      </GlassCard>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="font-poppins text-sm text-gray-400">
          Showing <span className="font-roboto font-semibold text-white">{products.length}</span> products
        </p>
      </div>

      {/* Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Product
                    {getSortIcon('name')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('sku')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    SKU
                    {getSortIcon('sku')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('category')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Category
                    {getSortIcon('category')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('stock')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Stock
                    {getSortIcon('stock')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('cost')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Cost
                    {getSortIcon('cost')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left">
                  <button
                    onClick={() => handleSort('price')}
                    className="flex items-center gap-2 font-poppins text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Price
                    {getSortIcon('price')}
                  </button>
                </th>
                <th className="px-6 py-4 text-left font-poppins text-sm font-semibold text-gray-300">
                  Status
                </th>
                <th className="px-6 py-4 text-right font-poppins text-sm font-semibold text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {products.map((product, index) => {
                  const stockStatus = getStockStatus(product.stock);
                  return (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 group transition-colors"
                    >
                      {/* Product */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 shrink-0 rounded-lg overflow-hidden group-hover:scale-110 transition-transform">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-anton text-sm text-white truncate group-hover:text-primary-400 transition-colors">
                              {product.name}
                            </p>
                            <p className="font-opensans text-xs text-gray-500 truncate">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* SKU */}
                      <td className="px-6 py-4">
                        <code className="font-roboto text-sm text-gray-300 bg-white/5 px-2 py-1 rounded">
                          {product.sku}
                        </code>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-3 py-1 font-poppins text-xs text-primary-300">
                          {product.category}
                        </span>
                      </td>

                      {/* Stock */}
                      <td className="px-6 py-4">
                        {editingStock === product.id ? (
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              value={stockInput}
                              onChange={(e) => setStockInput(e.target.value)}
                              className="glass-input w-20 rounded-lg px-2 py-1 font-roboto text-sm text-white"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleStockUpdate(product.id);
                                if (e.key === 'Escape') handleStockCancel();
                              }}
                            />
                            <button
                              onClick={() => handleStockUpdate(product.id)}
                              className="text-green-400 hover:text-green-300"
                            >
                              <LucideIcons.Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={handleStockCancel}
                              className="text-red-400 hover:text-red-300"
                            >
                              <LucideIcons.X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleStockEdit(product)}
                            className="font-roboto text-sm font-semibold text-white hover:text-primary-400 transition-colors"
                          >
                            {product.stock}
                          </button>
                        )}
                      </td>

                      {/* Cost */}
                      <td className="px-6 py-4">
                        <p className="font-roboto text-sm text-gray-400">
                          {formatCurrency(product.cost)}
                        </p>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4">
                        <p className="font-roboto text-sm font-semibold text-white">
                          {formatCurrency(product.price)}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-poppins text-xs ${
                          stockStatus.color === 'green' 
                            ? 'bg-green-500/20 text-green-400'
                            : stockStatus.color === 'yellow'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          <div className={`h-1.5 w-1.5 rounded-full ${
                            stockStatus.color === 'green'
                              ? 'bg-green-400'
                              : stockStatus.color === 'yellow'
                              ? 'bg-yellow-400'
                              : 'bg-red-400'
                          }`} />
                          {stockStatus.label}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setSelectedProduct(product)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg glass-panel hover:bg-primary-500/20 transition-colors group/btn"
                            title="Edit Product"
                          >
                            <LucideIcons.Edit2 className="h-4 w-4 text-gray-400 group-hover/btn:text-primary-400 transition-colors" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDeleteClick(product)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg glass-panel hover:bg-red-500/20 transition-colors group/btn"
                            title="Delete Product"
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
          {products.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16"
            >
              <LucideIcons.PackageOpen className="h-16 w-16 text-gray-600 mb-4" />
              <p className="font-poppins text-lg text-gray-400 mb-2">No products found</p>
              <p className="font-opensans text-sm text-gray-500">
                Try adjusting your filters or search query
              </p>
            </motion.div>
          )}
        </div>
      </GlassCard>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && productToDelete && (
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
                      Delete Product
                    </h3>
                    <p className="font-opensans text-sm text-gray-400">
                      This action cannot be undone
                    </p>
                  </div>
                </div>
                <p className="font-opensans text-sm text-gray-300 mb-6">
                  Are you sure you want to delete <span className="font-semibold text-white">"{productToDelete.name}"</span>?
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
    </div>
  );
};

export default ProductTable;
