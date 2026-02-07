import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useInventory } from '../../context/InventoryContext';
import { formatCurrency } from '../../utils/posCalculations';
import GlassCard from '../ui/GlassCard';

/**
 * PosProductGrid Component
 * Visual product list with search and category filter
 * Phase 3: Point of Sale Engine
 */

const PosProductGrid = ({ onProductSelect, selectedProducts = [] }) => {
  const { products, getCategories } = useInventory();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const categories = getCategories();

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Only show active products with stock
    filtered = filtered.filter(product => 
      product.status === 'active' && product.stock > 0
    );

    return filtered;
  }, [products, searchQuery, selectedCategory]);

  // Handle barcode scan simulation (Enter key on search)
  const handleBarcodeSearch = (e) => {
    if (e.key === 'Enter' && searchQuery) {
      // Try to find exact SKU match
      const product = products.find(p => 
        p.sku.toLowerCase() === searchQuery.toLowerCase()
      );
      
      if (product && product.stock > 0) {
        onProductSelect(product);
        setSearchQuery('');
        // TODO: Play 'beep' sound on scan
      }
    }
  };

  return (
    <div className="flex h-full flex-col">
      {/* Search and Filter Bar */}
      <div className="mb-6 space-y-4">
        {/* Search Input */}
        <div className="relative">
          <LucideIcons.Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleBarcodeSearch}
            placeholder="Search by name, SKU, or scan barcode..."
            className="glass-input w-full rounded-xl py-4 pl-12 pr-12 font-poppins text-sm text-white placeholder-gray-500"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <LucideIcons.X className="h-5 w-5" />
            </button>
          )}
          {/* Barcode Icon */}
          <div className="absolute right-14 top-1/2 -translate-y-1/2 text-gray-500">
            <LucideIcons.Barcode className="h-5 w-5" />
          </div>
        </div>

        {/* Category Filter and View Toggle */}
        <div className="flex items-center gap-3">
          {/* Category Filter */}
          <div className="relative flex-1">
            <LucideIcons.Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="glass-input w-full rounded-lg py-2.5 pl-10 pr-4 font-poppins text-sm text-white appearance-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <LucideIcons.ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* View Mode Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-primary-500/30 text-primary-400'
                  : 'glass-panel text-gray-400 hover:text-white'
              }`}
            >
              <LucideIcons.Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-primary-500/30 text-primary-400'
                  : 'glass-panel text-gray-400 hover:text-white'
              }`}
            >
              <LucideIcons.List className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Results Count */}
        <p className="font-opensans text-sm text-gray-400">
          Showing <span className="font-roboto font-semibold text-white">{filteredProducts.length}</span> products
        </p>
      </div>

      {/* Product Grid/List */}
      <div className="flex-1 overflow-y-auto pr-2">
        <AnimatePresence mode="popLayout">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onSelect={onProductSelect}
                  isSelected={selectedProducts.includes(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredProducts.map((product, index) => (
                <ProductListItem
                  key={product.id}
                  product={product}
                  index={index}
                  onSelect={onProductSelect}
                  isSelected={selectedProducts.includes(product.id)}
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-16"
          >
            <LucideIcons.PackageOpen className="h-16 w-16 text-gray-600 mb-4" />
            <p className="font-poppins text-lg text-gray-400 mb-2">
              No products found
            </p>
            <p className="font-opensans text-sm text-gray-500">
              Try adjusting your search or filters
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

/**
 * ProductCard Component (Grid View)
 */
const ProductCard = ({ product, index, onSelect, isSelected }) => {
  const getStockStatus = (stock) => {
    if (stock === 0) return { color: 'red', label: 'Out' };
    if (stock < 5) return { color: 'yellow', label: 'Low' };
    return { color: 'green', label: 'In Stock' };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.02 }}
    >
      <GlassCard
        onClick={() => onSelect(product)}
        className={`group cursor-pointer overflow-hidden hover:scale-105 transition-all duration-300 ${
          isSelected ? 'ring-2 ring-primary-500 shadow-neon-primary' : ''
        }`}
      >
        {/* Product Image */}
        <div className="relative mb-3 aspect-square overflow-hidden rounded-lg">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {/* Stock Badge */}
          <div className={`absolute top-2 right-2 rounded-full px-2 py-1 ${
            stockStatus.color === 'green'
              ? 'bg-green-500/80'
              : stockStatus.color === 'yellow'
              ? 'bg-yellow-500/80'
              : 'bg-red-500/80'
          }`}>
            <span className="font-roboto text-xs font-semibold text-white">
              {product.stock}
            </span>
          </div>
          {/* Add Icon Overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-500">
              <LucideIcons.Plus className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div>
          <p className="font-anton text-sm text-white mb-1 truncate group-hover:text-primary-400 transition-colors">
            {product.name}
          </p>
          <p className="font-opensans text-xs text-gray-500 mb-2 truncate">
            {product.sku}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-roboto text-lg font-bold text-primary-400">
              {formatCurrency(product.price)}
            </span>
            <span className={`rounded-full px-2 py-0.5 font-opensans text-xs ${
              stockStatus.color === 'green'
                ? 'bg-green-500/20 text-green-400'
                : stockStatus.color === 'yellow'
                ? 'bg-yellow-500/20 text-yellow-400'
                : 'bg-red-500/20 text-red-400'
            }`}>
              {stockStatus.label}
            </span>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

/**
 * ProductListItem Component (List View)
 */
const ProductListItem = ({ product, index, onSelect, isSelected }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ delay: index * 0.02 }}
    >
      <GlassCard
        onClick={() => onSelect(product)}
        className={`group flex items-center gap-4 cursor-pointer hover:scale-[1.02] transition-all duration-300 ${
          isSelected ? 'ring-2 ring-primary-500 shadow-neon-primary' : ''
        }`}
      >
        {/* Product Image */}
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <p className="font-anton text-sm text-white mb-1 truncate group-hover:text-primary-400 transition-colors">
            {product.name}
          </p>
          <p className="font-opensans text-xs text-gray-500">
            {product.sku} • {product.category}
          </p>
        </div>

        {/* Price and Stock */}
        <div className="text-right">
          <p className="font-roboto text-lg font-bold text-primary-400 mb-1">
            {formatCurrency(product.price)}
          </p>
          <p className="font-roboto text-xs text-gray-400">
            Stock: {product.stock}
          </p>
        </div>

        {/* Add Button */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-primary opacity-0 transition-opacity group-hover:opacity-100">
          <LucideIcons.Plus className="h-5 w-5 text-white" />
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default PosProductGrid;
