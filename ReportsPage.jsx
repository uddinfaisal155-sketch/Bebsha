import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import { kpiSummary, previousKpiSummary, getMonthComparison } from '../../data/mockReports';
import { calculateMonthlyGrowth } from '../../utils/analyticsHelper';
import KPICard from '../../components/analytics/KPICard';
import SalesOverviewChart from '../../components/analytics/SalesOverviewChart';
import CategoryPieChart from '../../components/analytics/CategoryPieChart';

/**
 * ReportsPage Component
 * Business Intelligence dashboard with KPIs and charts
 * Phase 5: Analytics & Visualization
 */

const ReportsPage = () => {
  const { updateUiState } = useGlobal();

  useEffect(() => {
    updateUiState({
      pageTitle: 'Reports & Analytics',
      activeSection: 'analytics',
    });
  }, []);

  // Calculate growth percentages
  const revenueGrowth = calculateMonthlyGrowth(
    kpiSummary.totalRevenue,
    previousKpiSummary.totalRevenue
  );

  const profitGrowth = calculateMonthlyGrowth(
    kpiSummary.netProfit,
    previousKpiSummary.netProfit
  );

  const ordersGrowth = calculateMonthlyGrowth(
    kpiSummary.totalOrders,
    previousKpiSummary.totalOrders
  );

  const aovGrowth = calculateMonthlyGrowth(
    kpiSummary.averageOrderValue,
    previousKpiSummary.averageOrderValue
  );

  // Get month comparison
  const monthComparison = getMonthComparison();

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
            BUSINESS INTELLIGENCE
          </h1>
          <p className="font-opensans text-gray-400">
            Comprehensive analytics and performance metrics
          </p>
        </div>

        {/* Export Actions */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl glass-panel px-4 py-3 font-poppins text-sm text-white hover:bg-white/10 transition-colors"
          >
            <LucideIcons.Download className="h-4 w-4" />
            Export PDF
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl gradient-primary px-4 py-3 font-poppins text-sm font-semibold text-white shadow-glow-md"
          >
            <LucideIcons.FileSpreadsheet className="h-4 w-4" />
            Export Excel
          </motion.button>
        </div>
      </motion.div>

      {/* KPI Cards Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <KPICard
          title="Total Revenue"
          value={kpiSummary.totalRevenue}
          trend={revenueGrowth}
          trendLabel="vs previous period"
          icon="DollarSign"
          format="currency"
          color="primary"
        />
        <KPICard
          title="Net Profit"
          value={kpiSummary.netProfit}
          trend={profitGrowth}
          trendLabel="vs previous period"
          icon="TrendingUp"
          format="currency"
          color="success"
        />
        <KPICard
          title="Total Orders"
          value={kpiSummary.totalOrders}
          trend={ordersGrowth}
          trendLabel="vs previous period"
          icon="ShoppingCart"
          format="number"
          color="accent"
        />
        <KPICard
          title="Avg Order Value"
          value={kpiSummary.averageOrderValue}
          trend={aovGrowth}
          trendLabel="vs previous period"
          icon="Receipt"
          format="currency"
          color="info"
        />
      </motion.div>

      {/* Charts Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {/* Sales Overview Chart - 70% width */}
        <div className="lg:col-span-8">
          <SalesOverviewChart />
        </div>

        {/* Category Pie Chart - 30% width */}
        <div className="lg:col-span-4">
          <CategoryPieChart />
        </div>
      </motion.div>

      {/* Additional Metrics Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <KPICard
          title="Conversion Rate"
          value={kpiSummary.conversionRate}
          trend={calculateMonthlyGrowth(
            kpiSummary.conversionRate,
            previousKpiSummary.conversionRate
          )}
          trendLabel="vs previous period"
          icon="Target"
          format="percentage"
          color="info"
        />
        <KPICard
          title="Customer Lifetime Value"
          value={kpiSummary.customerLifetimeValue}
          trend={calculateMonthlyGrowth(
            kpiSummary.customerLifetimeValue,
            previousKpiSummary.customerLifetimeValue
          )}
          trendLabel="vs previous period"
          icon="Users"
          format="currency"
          color="primary"
        />
        <KPICard
          title="Return Rate"
          value={kpiSummary.returnRate}
          trend={-calculateMonthlyGrowth(
            kpiSummary.returnRate,
            previousKpiSummary.returnRate
          )}
          trendLabel="vs previous period"
          icon="RotateCcw"
          format="percentage"
          color="warning"
        />
        <KPICard
          title="Inventory Turnover"
          value={kpiSummary.inventoryTurnover}
          trend={calculateMonthlyGrowth(
            kpiSummary.inventoryTurnover,
            previousKpiSummary.inventoryTurnover
          )}
          trendLabel="vs previous period"
          icon="Package"
          format="number"
          color="accent"
        />
      </motion.div>

      {/* Insights Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Key Insights */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
              <LucideIcons.Lightbulb className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-poppins text-xl font-semibold text-white">
                Key Insights
              </h3>
              <p className="font-opensans text-sm text-gray-400">
                AI-powered business recommendations
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: 'TrendingUp',
                color: 'text-green-400',
                bg: 'bg-green-500/20',
                title: 'Revenue Growth',
                description: `Revenue increased by ${revenueGrowth.toFixed(2)}% compared to previous period. Strong performance in Q4.`,
              },
              {
                icon: 'Users',
                color: 'text-blue-400',
                bg: 'bg-blue-500/20',
                title: 'Customer Retention',
                description: 'Customer lifetime value is trending upward. Focus on loyalty programs to maximize growth.',
              },
              {
                icon: 'Package',
                color: 'text-yellow-400',
                bg: 'bg-yellow-500/20',
                title: 'Inventory Optimization',
                description: 'Electronics category performing best. Consider expanding product range in this segment.',
              },
            ].map((insight, index) => {
              const Icon = LucideIcons[insight.icon];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="flex items-start gap-3 glass-panel rounded-lg p-4"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${insight.bg}`}>
                    <Icon className={`h-5 w-5 ${insight.color}`} />
                  </div>
                  <div>
                    <p className="font-poppins text-sm font-semibold text-white mb-1">
                      {insight.title}
                    </p>
                    <p className="font-opensans text-xs text-gray-400">
                      {insight.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Performance Summary */}
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-accent">
              <LucideIcons.BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-poppins text-xl font-semibold text-white">
                Performance Summary
              </h3>
              <p className="font-opensans text-sm text-gray-400">
                Current period highlights
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="glass-panel rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-opensans text-sm text-gray-400">Profit Margin</span>
                <span className="font-roboto text-lg font-bold text-white">
                  {kpiSummary.profitMargin.toFixed(2)}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${kpiSummary.profitMargin}%` }}
                  transition={{ delay: 1, duration: 1 }}
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                />
              </div>
            </div>

            <div className="glass-panel rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-opensans text-sm text-gray-400">Month-over-Month Growth</span>
                <span className="font-roboto text-lg font-bold text-white">
                  {monthComparison.revenueGrowth}%
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <LucideIcons.TrendingUp className="h-3 w-3 text-green-400" />
                <span className="font-opensans text-gray-400">
                  {monthComparison.current.month} vs {monthComparison.previous.month}
                </span>
              </div>
            </div>

            <div className="glass-panel rounded-lg p-4">
              <p className="font-opensans text-sm text-gray-400 mb-3">
                Top Performing Month
              </p>
              <div className="flex items-center justify-between">
                <span className="font-poppins text-lg font-semibold text-white">
                  December 2025
                </span>
                <span className="font-roboto text-sm text-primary-400">
                  $85,430.75
                </span>
              </div>
            </div>

            <div className="glass-panel rounded-lg p-4">
              <p className="font-opensans text-sm text-gray-400 mb-3">
                Total Customers Served
              </p>
              <div className="flex items-center justify-between">
                <span className="font-roboto text-2xl font-bold text-white">
                  {kpiSummary.totalCustomers.toLocaleString()}
                </span>
                <div className="flex items-center gap-1 text-green-400">
                  <LucideIcons.TrendingUp className="h-4 w-4" />
                  <span className="font-roboto text-sm font-semibold">
                    +{calculateMonthlyGrowth(
                      kpiSummary.totalCustomers,
                      previousKpiSummary.totalCustomers
                    ).toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ReportsPage;
