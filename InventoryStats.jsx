import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useInventory } from '../../context/InventoryContext';
import GlassCard from '../ui/GlassCard';

/**
 * InventoryStats Component
 * Dashboard strip with 4 animated stat cards
 * Phase 2: Inventory Management
 */

const InventoryStats = () => {
  const { getInventoryStats } = useInventory();
  const stats = getInventoryStats();

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const statsCards = [
    {
      id: 'total-products',
      title: 'Total Products',
      value: stats.totalProducts,
      icon: 'Package',
      color: 'primary',
      trend: stats.activeProducts > stats.draftProducts ? 'up' : 'neutral',
      subtitle: `${stats.activeProducts} active`,
      bgGradient: 'from-primary-500/20 to-primary-600/20',
    },
    {
      id: 'total-value',
      title: 'Total Value',
      value: stats.totalValue,
      icon: 'DollarSign',
      color: 'accent',
      trend: 'up',
      subtitle: `Profit: ${formatCurrency(stats.profitPotential)}`,
      bgGradient: 'from-accent-500/20 to-accent-600/20',
      isCurrency: true,
    },
    {
      id: 'low-stock',
      title: 'Low Stock Alerts',
      value: stats.lowStockCount,
      icon: 'AlertTriangle',
      color: stats.lowStockCount > 5 ? 'warning' : 'success',
      trend: stats.lowStockCount > 0 ? 'down' : 'neutral',
      subtitle: `${stats.outOfStockCount} out of stock`,
      bgGradient: stats.lowStockCount > 5 
        ? 'from-yellow-500/20 to-orange-500/20' 
        : 'from-green-500/20 to-emerald-500/20',
    },
    {
      id: 'top-category',
      title: 'Top Category',
      value: stats.topCategory?.name || 'N/A',
      icon: 'TrendingUp',
      color: 'primary',
      trend: 'up',
      subtitle: `${stats.topCategory?.count || 0} products`,
      bgGradient: 'from-blue-500/20 to-indigo-500/20',
      isText: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsCards.map((stat, index) => (
        <AnimatedStatCard key={stat.id} stat={stat} index={index} />
      ))}
    </div>
  );
};

/**
 * AnimatedStatCard Component
 * Individual stat card with number counting animation
 */
const AnimatedStatCard = ({ stat, index }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const controls = useAnimation();

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Animate number counting up
  useEffect(() => {
    if (stat.isCurrency || (!stat.isText && typeof stat.value === 'number')) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = stat.value / steps;
      let current = 0;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        current += increment;
        
        if (step >= steps) {
          setDisplayValue(stat.value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [stat.value, stat.isCurrency, stat.isText]);

  // Animate card entrance
  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1],
      },
    });
  }, [controls, index]);

  const Icon = LucideIcons[stat.icon] || LucideIcons.Package;

  // Get color classes
  const getColorClasses = () => {
    switch (stat.color) {
      case 'primary':
        return 'from-primary-500 to-primary-600';
      case 'accent':
        return 'from-accent-500 to-accent-600';
      case 'warning':
        return 'from-yellow-500 to-orange-500';
      case 'success':
        return 'from-green-500 to-emerald-500';
      default:
        return 'from-primary-500 to-primary-600';
    }
  };

  // Get trend icon
  const getTrendIcon = () => {
    switch (stat.trend) {
      case 'up':
        return <LucideIcons.TrendingUp className="h-4 w-4 text-green-400" />;
      case 'down':
        return <LucideIcons.TrendingDown className="h-4 w-4 text-red-400" />;
      default:
        return <LucideIcons.Minus className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
    >
      <GlassCard className="relative overflow-hidden group hover:scale-105">
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
        
        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            {/* Icon */}
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${getColorClasses()} shadow-lg`}
            >
              <Icon className="h-6 w-6 text-white" />
            </motion.div>

            {/* Trend Indicator */}
            <div className="flex items-center gap-1 rounded-full glass-panel px-2 py-1">
              {getTrendIcon()}
            </div>
          </div>

          {/* Title */}
          <h3 className="font-opensans text-sm text-gray-400 mb-2">
            {stat.title}
          </h3>

          {/* Value */}
          <div className="mb-2">
            {stat.isText ? (
              <p className="font-anton text-3xl text-white tracking-wide">
                {stat.value}
              </p>
            ) : stat.isCurrency ? (
              <p className="font-roboto text-3xl font-bold text-white">
                {formatCurrency(displayValue)}
              </p>
            ) : (
              <motion.p
                className="font-roboto text-3xl font-bold text-white"
                key={displayValue}
              >
                {displayValue.toLocaleString()}
              </motion.p>
            )}
          </div>

          {/* Subtitle */}
          <p className="font-opensans text-xs text-gray-500">
            {stat.subtitle}
          </p>

          {/* Progress Bar (for low stock) */}
          {stat.id === 'low-stock' && stat.value > 0 && (
            <div className="mt-3">
              <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((stat.value / 10) * 100, 100)}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className={`h-full bg-gradient-to-r ${
                    stat.value > 5 ? 'from-yellow-500 to-red-500' : 'from-green-500 to-emerald-500'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Shimmer Effect on Hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="shimmer absolute inset-0" />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default InventoryStats;
