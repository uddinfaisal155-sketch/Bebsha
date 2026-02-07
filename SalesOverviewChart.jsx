import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { monthlySales } from '../../data/mockReports';
import { formatNumber } from '../../utils/analyticsHelper';
import GlassCard from '../ui/GlassCard';

/**
 * SalesOverviewChart Component
 * Large area chart showing revenue and profit trends
 * Phase 5: Analytics & Visualization
 */

const SalesOverviewChart = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('year');
  const [showProfit, setShowProfit] = useState(true);
  const [showRevenue, setShowRevenue] = useState(true);

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;

    return (
      <div className="glass-panel rounded-lg p-4 border border-primary-500/30">
        <p className="font-poppins text-sm font-semibold text-white mb-3">
          {label} 2025
        </p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center justify-between gap-6 mb-2">
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="font-opensans text-xs text-gray-300">
                {entry.name}
              </span>
            </div>
            <span className="font-roboto text-sm font-bold text-white">
              {formatNumber(entry.value, 'currency')}
            </span>
          </div>
        ))}
        {payload[0] && payload[0].payload.orders && (
          <div className="mt-3 pt-3 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="font-opensans text-xs text-gray-400">Orders</span>
              <span className="font-roboto text-xs text-white">
                {payload[0].payload.orders}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Period options
  const periods = [
    { value: 'week', label: 'Week', icon: LucideIcons.Calendar },
    { value: 'month', label: 'Month', icon: LucideIcons.Calendar },
    { value: 'quarter', label: 'Quarter', icon: LucideIcons.Calendar },
    { value: 'year', label: 'Year', icon: LucideIcons.Calendar },
  ];

  return (
    <GlassCard className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-poppins text-xl font-semibold text-white mb-1">
            Sales Overview
          </h3>
          <p className="font-opensans text-sm text-gray-400">
            Revenue and profit trends over time
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Period Selector */}
          <div className="flex gap-1 glass-panel rounded-lg p-1">
            {periods.map((period) => {
              const Icon = period.icon;
              return (
                <button
                  key={period.value}
                  onClick={() => setSelectedPeriod(period.value)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 font-poppins text-xs transition-all ${
                    selectedPeriod === period.value
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {period.label}
                </button>
              );
            })}
          </div>

          {/* Date Range Picker (Mockup) */}
          <button className="flex items-center gap-2 glass-panel rounded-lg px-4 py-2 hover:bg-white/10 transition-colors">
            <LucideIcons.CalendarRange className="h-4 w-4 text-gray-400" />
            <span className="font-poppins text-sm text-white">Jan - Dec 2025</span>
            <LucideIcons.ChevronDown className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Legend Toggle */}
      <div className="mb-4 flex items-center gap-4">
        <button
          onClick={() => setShowRevenue(!showRevenue)}
          className="flex items-center gap-2"
        >
          <div className={`h-4 w-4 rounded transition-all ${
            showRevenue ? 'bg-primary-500' : 'bg-gray-600'
          }`} />
          <span className="font-opensans text-sm text-white">Revenue</span>
        </button>
        <button
          onClick={() => setShowProfit(!showProfit)}
          className="flex items-center gap-2"
        >
          <div className={`h-4 w-4 rounded transition-all ${
            showProfit ? 'bg-accent-500' : 'bg-gray-600'
          }`} />
          <span className="font-opensans text-sm text-white">Profit</span>
        </button>
      </div>

      {/* Chart */}
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={monthlySales}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="month"
              stroke="#9ca3af"
              style={{ fontSize: '12px', fontFamily: 'Poppins' }}
            />
            <YAxis
              stroke="#9ca3af"
              style={{ fontSize: '12px', fontFamily: 'Roboto' }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            {showRevenue && (
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorRevenue)"
                name="Revenue"
              />
            )}
            {showProfit && (
              <Area
                type="monotone"
                dataKey="profit"
                stroke="#f43f5e"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorProfit)"
                name="Profit"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
        <div>
          <p className="font-opensans text-xs text-gray-400 mb-1">Total Revenue</p>
          <p className="font-roboto text-lg font-bold text-white">
            {formatNumber(
              monthlySales.reduce((sum, m) => sum + m.revenue, 0),
              'currency'
            )}
          </p>
        </div>
        <div>
          <p className="font-opensans text-xs text-gray-400 mb-1">Total Profit</p>
          <p className="font-roboto text-lg font-bold text-white">
            {formatNumber(
              monthlySales.reduce((sum, m) => sum + m.profit, 0),
              'currency'
            )}
          </p>
        </div>
        <div>
          <p className="font-opensans text-xs text-gray-400 mb-1">Profit Margin</p>
          <p className="font-roboto text-lg font-bold text-white">
            {(
              (monthlySales.reduce((sum, m) => sum + m.profit, 0) /
                monthlySales.reduce((sum, m) => sum + m.revenue, 0)) *
              100
            ).toFixed(2)}%
          </p>
        </div>
      </div>
    </GlassCard>
  );
};

export default SalesOverviewChart;
