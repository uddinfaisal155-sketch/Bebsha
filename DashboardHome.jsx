import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import GlassCard from '../../components/ui/GlassCard';

/**
 * DashboardHome Component
 * Main dashboard overview with analytics cards and recent activity
 */

const DashboardHome = () => {
  const { shop, updateUiState, recentActivity } = useGlobal();

  useEffect(() => {
    updateUiState({
      pageTitle: 'Dashboard',
      activeSection: 'dashboard',
    });
  }, []);

  // Mock dashboard data
  const statsCards = [
    {
      id: 'revenue',
      title: 'Total Revenue',
      value: `$${shop.metrics.totalRevenue.toLocaleString()}`,
      change: '+12.5%',
      changeType: 'increase',
      icon: 'DollarSign',
      color: 'primary',
      description: 'vs last month',
    },
    {
      id: 'orders',
      title: 'Total Orders',
      value: shop.metrics.totalOrders.toLocaleString(),
      change: '+8.2%',
      changeType: 'increase',
      icon: 'ShoppingCart',
      color: 'accent',
      description: 'vs last month',
    },
    {
      id: 'customers',
      title: 'Total Customers',
      value: shop.metrics.totalCustomers.toLocaleString(),
      change: '+15.3%',
      changeType: 'increase',
      icon: 'Users',
      color: 'primary',
      description: 'vs last month',
    },
    {
      id: 'products',
      title: 'Total Products',
      value: shop.metrics.totalProducts.toLocaleString(),
      change: '+23',
      changeType: 'increase',
      icon: 'Package',
      color: 'accent',
      description: 'this month',
    },
  ];

  const recentOrders = [
    {
      id: 'ORD-12834',
      customer: 'John Doe',
      product: 'Premium Sneakers',
      amount: 234.50,
      status: 'completed',
      time: '5 min ago',
    },
    {
      id: 'ORD-12833',
      customer: 'Alice Johnson',
      product: 'Designer Backpack',
      amount: 189.99,
      status: 'processing',
      time: '12 min ago',
    },
    {
      id: 'ORD-12832',
      customer: 'Mike Wilson',
      product: 'Wireless Headphones',
      amount: 299.00,
      status: 'completed',
      time: '23 min ago',
    },
    {
      id: 'ORD-12831',
      customer: 'Sarah Brown',
      product: 'Smart Watch',
      amount: 449.99,
      status: 'pending',
      time: '1 hour ago',
    },
  ];

  const topProducts = [
    {
      id: 1,
      name: 'Premium Sneakers',
      sales: 234,
      revenue: 32450,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
    },
    {
      id: 2,
      name: 'Designer Backpack',
      sales: 189,
      revenue: 28350,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop',
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      sales: 167,
      revenue: 24980,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
    },
    {
      id: 4,
      name: 'Smart Watch',
      sales: 145,
      revenue: 21750,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-500/20';
      case 'processing': return 'text-blue-400 bg-blue-500/20';
      case 'pending': return 'text-yellow-400 bg-yellow-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="neon-text text-4xl font-bold mb-2">
          Welcome Back, {shop.name.split(' ')[0]}!
        </h1>
        <p className="font-opensans text-gray-400">
          Here's what's happening with your store today.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {statsCards.map((stat, index) => {
          const Icon = LucideIcons[stat.icon];
          return (
            <motion.div key={stat.id} variants={itemVariants}>
              <GlassCard className="p-6 hover:scale-105 transition-transform duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    stat.color === 'primary' ? 'gradient-primary' : 'gradient-accent'
                  }`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 rounded-full px-2 py-1 ${
                    stat.changeType === 'increase' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    <LucideIcons.TrendingUp className="h-3 w-3" />
                    <span className="font-roboto text-xs font-semibold">
                      {stat.change}
                    </span>
                  </div>
                </div>
                <h3 className="font-opensans text-sm text-gray-400 mb-1">
                  {stat.title}
                </h3>
                <p className="data-number text-3xl font-bold mb-1">
                  {stat.value}
                </p>
                <p className="font-opensans text-xs text-gray-500">
                  {stat.description}
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <motion.div variants={itemVariants}>
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-poppins text-xl font-semibold text-white">
                Recent Orders
              </h2>
              <button className="glass-button px-4 py-2 rounded-lg font-poppins text-sm">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between glass-panel rounded-lg p-4 hover:bg-white/10 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-roboto text-sm font-semibold text-primary-400">
                        {order.id}
                      </span>
                      <span className={`rounded-full px-2 py-1 font-opensans text-xs ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="font-poppins text-sm text-white mb-1">
                      {order.customer}
                    </p>
                    <p className="font-opensans text-xs text-gray-400">
                      {order.product}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="data-number text-lg font-bold">
                      ${order.amount.toFixed(2)}
                    </p>
                    <p className="font-opensans text-xs text-gray-500">
                      {order.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Top Products */}
        <motion.div variants={itemVariants}>
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-poppins text-xl font-semibold text-white">
                Top Products
              </h2>
              <button className="glass-button px-4 py-2 rounded-lg font-poppins text-sm">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 glass-panel rounded-lg p-4 hover:bg-white/10 transition-colors"
                >
                  <div className="relative h-12 w-12 shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full rounded-lg object-cover"
                    />
                    <div className="absolute -top-1 -left-1 flex h-6 w-6 items-center justify-center rounded-full gradient-primary text-xs font-bold text-white">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-poppins text-sm text-white truncate mb-1">
                      {product.name}
                    </p>
                    <p className="font-opensans text-xs text-gray-400">
                      {product.sales} sales
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="data-number text-sm font-bold">
                      ${product.revenue.toLocaleString()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Activity Feed */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6">
          <h2 className="font-poppins text-xl font-semibold text-white mb-6">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const getActivityIcon = () => {
                switch (activity.type) {
                  case 'order': return LucideIcons.ShoppingCart;
                  case 'product': return LucideIcons.Package;
                  case 'customer': return LucideIcons.UserPlus;
                  default: return LucideIcons.Activity;
                }
              };
              const Icon = getActivityIcon();

              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg gradient-primary">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-poppins text-sm text-white">
                      {activity.description}
                    </p>
                    <p className="font-opensans text-xs text-gray-400 mt-1">
                      {new Date(activity.timestamp).toLocaleString()} • {activity.user}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default DashboardHome;
