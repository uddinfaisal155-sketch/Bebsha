import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { categoryDistribution } from '../../data/mockReports';
import { formatNumber } from '../../utils/analyticsHelper';
import GlassCard from '../ui/GlassCard';

/**
 * CategoryPieChart Component
 * Inventory/Sales distribution by category
 * Phase 5: Analytics & Visualization
 */

const CategoryPieChart = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  // Custom label
  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        className="font-roboto text-xs font-bold"
      >
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    );
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || payload.length === 0) return null;

    const data = payload[0].payload;

    return (
      <div className="glass-panel rounded-lg p-4 border border-primary-500/30">
        <p className="font-poppins text-sm font-semibold text-white mb-3">
          {data.name}
        </p>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-6">
            <span className="font-opensans text-xs text-gray-300">Revenue</span>
            <span className="font-roboto text-sm font-bold text-white">
              {formatNumber(data.value, 'currency')}
            </span>
          </div>
          <div className="flex items-center justify-between gap-6">
            <span className="font-opensans text-xs text-gray-300">Products</span>
            <span className="font-roboto text-sm font-bold text-white">
              {data.products}
            </span>
          </div>
          <div className="flex items-center justify-between gap-6">
            <span className="font-opensans text-xs text-gray-300">Share</span>
            <span className="font-roboto text-sm font-bold text-white">
              {data.percentage.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    );
  };

  // Custom legend
  const CustomLegend = ({ payload }) => {
    return (
      <div className="space-y-2 mt-4">
        {payload.map((entry, index) => (
          <motion.div
            key={index}
            whileHover={{ x: 4 }}
            className="flex items-center justify-between glass-panel rounded-lg px-3 py-2 cursor-pointer"
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="flex items-center gap-3">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="font-roboto text-sm text-white">
                {entry.value}
              </span>
            </div>
            <span className="font-roboto text-sm font-bold text-white">
              {categoryDistribution[index].percentage.toFixed(1)}%
            </span>
          </motion.div>
        ))}
      </div>
    );
  };

  // Handle pie slice hover
  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    setActiveIndex(null);
  };

  return (
    <GlassCard className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="font-poppins text-xl font-semibold text-white mb-1">
          Category Distribution
        </h3>
        <p className="font-opensans text-sm text-gray-400">
          Sales breakdown by product category
        </p>
      </div>

      {/* Chart */}
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryDistribution}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={100}
              innerRadius={60}
              fill="#8884d8"
              dataKey="value"
              onMouseEnter={onPieEnter}
              onMouseLeave={onPieLeave}
            >
              {categoryDistribution.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  opacity={activeIndex === null || activeIndex === index ? 1 : 0.5}
                  style={{ transition: 'opacity 0.3s' }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <CustomLegend payload={categoryDistribution.map((item) => ({
        value: item.name,
        color: item.color,
      }))} />

      {/* Summary */}
      <div className="mt-6 border-t border-white/10 pt-4">
        <div className="flex items-center justify-between">
          <span className="font-opensans text-sm text-gray-400">
            Total Revenue
          </span>
          <span className="font-roboto text-lg font-bold text-white">
            {formatNumber(
              categoryDistribution.reduce((sum, cat) => sum + cat.value, 0),
              'currency'
            )}
          </span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="font-opensans text-sm text-gray-400">
            Total Products
          </span>
          <span className="font-roboto text-lg font-bold text-white">
            {categoryDistribution.reduce((sum, cat) => sum + cat.products, 0)}
          </span>
        </div>
      </div>
    </GlassCard>
  );
};

export default CategoryPieChart;
