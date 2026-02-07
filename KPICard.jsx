import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import PropTypes from 'prop-types';
import { formatNumber } from '../../utils/analyticsHelper';
import GlassCard from '../ui/GlassCard';

/**
 * KPICard Component
 * Reusable card for displaying key performance indicators
 * Phase 5: Analytics & Visualization
 */

const KPICard = ({
  title,
  value,
  trend,
  trendLabel,
  icon,
  format = 'number',
  color = 'primary',
  showTrend = true,
  loading = false,
}) => {
  // Get icon component
  const Icon = LucideIcons[icon] || LucideIcons.TrendingUp;

  // Get trend icon and color
  const getTrendIcon = () => {
    if (trend > 0) {
      return {
        Icon: LucideIcons.TrendingUp,
        color: 'text-green-400',
        bgColor: 'bg-green-500/20',
      };
    } else if (trend < 0) {
      return {
        Icon: LucideIcons.TrendingDown,
        color: 'text-red-400',
        bgColor: 'bg-red-500/20',
      };
    } else {
      return {
        Icon: LucideIcons.Minus,
        color: 'text-gray-400',
        bgColor: 'bg-gray-500/20',
      };
    }
  };

  const trendInfo = getTrendIcon();
  const TrendIcon = trendInfo.Icon;

  // Get color classes
  const getColorClasses = () => {
    const colors = {
      primary: 'from-primary-500 to-primary-600',
      accent: 'from-accent-500 to-accent-600',
      success: 'from-green-500 to-emerald-600',
      warning: 'from-yellow-500 to-orange-600',
      info: 'from-blue-500 to-indigo-600',
    };
    return colors[color] || colors.primary;
  };

  // Format value based on type
  const formatValue = (val) => {
    if (loading) return '---';
    
    switch (format) {
      case 'currency':
        return formatNumber(val, 'currency');
      case 'percentage':
        return formatNumber(val, 'percentage');
      case 'compact':
        return formatNumber(val, 'compact');
      default:
        return formatNumber(val, 'number');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="relative overflow-hidden group">
        {/* Background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative p-6">
          {/* Icon */}
          <div className="flex items-center justify-between mb-4">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${getColorClasses()} shadow-lg`}
            >
              <Icon className="h-6 w-6 text-white" />
            </motion.div>

            {/* Trend Badge */}
            {showTrend && typeof trend === 'number' && (
              <div className={`flex items-center gap-1 rounded-full ${trendInfo.bgColor} px-2 py-1`}>
                <TrendIcon className={`h-3 w-3 ${trendInfo.color}`} />
                <span className={`font-roboto text-xs font-semibold ${trendInfo.color}`}>
                  {Math.abs(trend).toFixed(2)}%
                </span>
              </div>
            )}
          </div>

          {/* Title */}
          <p className="font-opensans text-sm text-gray-400 mb-2">
            {title}
          </p>

          {/* Value */}
          {loading ? (
            <div className="h-8 w-24 rounded bg-white/10 animate-pulse" />
          ) : (
            <p className="font-roboto text-3xl font-bold text-white mb-1">
              {formatValue(value)}
            </p>
          )}

          {/* Trend Label */}
          {showTrend && trendLabel && (
            <p className="font-opensans text-xs text-gray-500">
              {trendLabel}
            </p>
          )}

          {/* Shimmer effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="shimmer absolute inset-0" />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};

KPICard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  trend: PropTypes.number,
  trendLabel: PropTypes.string,
  icon: PropTypes.string.isRequired,
  format: PropTypes.oneOf(['number', 'currency', 'percentage', 'compact']),
  color: PropTypes.oneOf(['primary', 'accent', 'success', 'warning', 'info']),
  showTrend: PropTypes.bool,
  loading: PropTypes.bool,
};

export default KPICard;
