/**
 * Mock Analytics & Reports Data
 * Structure mimics MongoDB Aggregation Pipeline / PostgreSQL Group By results
 * Backend-ready for Phase 28 API integration
 * Phase 5: Analytics & Visualization
 */

/**
 * Monthly Sales Data
 * Aggregation: GROUP BY month, SUM(revenue), SUM(profit), COUNT(orders)
 */
export const monthlySales = [
  {
    month: 'Jan',
    monthNumber: 1,
    year: 2025,
    revenue: 45230.50,
    profit: 13569.15,
    cost: 31661.35,
    orders: 187,
    customers: 145,
    averageOrderValue: 241.88,
  },
  {
    month: 'Feb',
    monthNumber: 2,
    year: 2025,
    revenue: 52180.75,
    profit: 15654.23,
    cost: 36526.52,
    orders: 215,
    customers: 168,
    averageOrderValue: 242.70,
  },
  {
    month: 'Mar',
    monthNumber: 3,
    year: 2025,
    revenue: 48920.30,
    profit: 14676.09,
    cost: 34244.21,
    orders: 203,
    customers: 159,
    averageOrderValue: 240.99,
  },
  {
    month: 'Apr',
    monthNumber: 4,
    year: 2025,
    revenue: 56340.90,
    profit: 16902.27,
    cost: 39438.63,
    orders: 231,
    customers: 182,
    averageOrderValue: 243.90,
  },
  {
    month: 'May',
    monthNumber: 5,
    year: 2025,
    revenue: 61250.40,
    profit: 18375.12,
    cost: 42875.28,
    orders: 248,
    customers: 197,
    averageOrderValue: 247.00,
  },
  {
    month: 'Jun',
    monthNumber: 6,
    year: 2025,
    revenue: 58730.80,
    profit: 17619.24,
    cost: 41111.56,
    orders: 239,
    customers: 189,
    averageOrderValue: 245.73,
  },
  {
    month: 'Jul',
    monthNumber: 7,
    year: 2025,
    revenue: 64890.25,
    profit: 19467.08,
    cost: 45423.17,
    orders: 265,
    customers: 208,
    averageOrderValue: 244.87,
  },
  {
    month: 'Aug',
    monthNumber: 8,
    year: 2025,
    revenue: 69120.50,
    profit: 20736.15,
    cost: 48384.35,
    orders: 281,
    customers: 221,
    averageOrderValue: 245.98,
  },
  {
    month: 'Sep',
    monthNumber: 9,
    year: 2025,
    revenue: 66540.30,
    profit: 19962.09,
    cost: 46578.21,
    orders: 273,
    customers: 215,
    averageOrderValue: 243.74,
  },
  {
    month: 'Oct',
    monthNumber: 10,
    year: 2025,
    revenue: 72380.90,
    profit: 21714.27,
    cost: 50666.63,
    orders: 295,
    customers: 234,
    averageOrderValue: 245.36,
  },
  {
    month: 'Nov',
    monthNumber: 11,
    year: 2025,
    revenue: 78920.60,
    profit: 23676.18,
    cost: 55244.42,
    orders: 318,
    customers: 251,
    averageOrderValue: 248.24,
  },
  {
    month: 'Dec',
    monthNumber: 12,
    year: 2025,
    revenue: 85430.75,
    profit: 25629.23,
    cost: 59801.52,
    orders: 345,
    customers: 273,
    averageOrderValue: 247.61,
  },
];

/**
 * Category Distribution (Inventory/Sales by Category)
 * Aggregation: GROUP BY category, SUM(sales), COUNT(products)
 */
export const categoryDistribution = [
  {
    name: 'Electronics',
    value: 45680,
    products: 156,
    percentage: 32.5,
    color: '#6366f1',
  },
  {
    name: 'Footwear',
    value: 28940,
    products: 98,
    percentage: 20.6,
    color: '#8b5cf6',
  },
  {
    name: 'Apparel',
    value: 35720,
    products: 124,
    percentage: 25.4,
    color: '#ec4899',
  },
  {
    name: 'Accessories',
    value: 30160,
    products: 112,
    percentage: 21.5,
    color: '#f43f5e',
  },
];

/**
 * Daily Sales (Last 30 Days)
 * Aggregation: GROUP BY DATE(timestamp), SUM(revenue)
 */
export const dailySales = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  
  // Generate realistic daily revenue (with some variation)
  const baseRevenue = 2500;
  const variation = Math.random() * 1000 - 500;
  const weekendMultiplier = [0, 6].includes(date.getDay()) ? 1.3 : 1;
  
  return {
    date: date.toISOString().split('T')[0],
    revenue: Math.round((baseRevenue + variation) * weekendMultiplier * 100) / 100,
    orders: Math.floor(10 + Math.random() * 8),
    customers: Math.floor(8 + Math.random() * 6),
  };
});

/**
 * Top Selling Products
 * Aggregation: GROUP BY product_id, SUM(quantity), SUM(revenue) ORDER BY revenue DESC LIMIT 10
 */
export const topSellingProducts = [
  {
    id: 'prod_001',
    name: 'Nike Air Max 270',
    category: 'Footwear',
    quantity: 342,
    revenue: 54671.58,
    profit: 16401.47,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_002',
    name: 'Sony WH-1000XM5 Headphones',
    category: 'Electronics',
    quantity: 289,
    revenue: 115596.11,
    profit: 44682.45,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_003',
    name: 'Samsung Galaxy Buds Pro 2',
    category: 'Electronics',
    quantity: 412,
    revenue: 94796.88,
    profit: 39206.42,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_004',
    name: 'Apple Watch Sport Band',
    category: 'Accessories',
    quantity: 567,
    revenue: 28334.33,
    profit: 18054.77,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_005',
    name: 'Levi\'s 501 Jeans',
    category: 'Apparel',
    quantity: 445,
    revenue: 40045.55,
    profit: 21323.83,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_006',
    name: 'Adidas Ultraboost 22',
    category: 'Footwear',
    quantity: 298,
    revenue: 56620.02,
    profit: 25179.01,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_007',
    name: 'North Face Thermoball Jacket',
    category: 'Apparel',
    quantity: 223,
    revenue: 55747.77,
    profit: 23413.66,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_008',
    name: 'iPhone 15 Pro Case',
    category: 'Electronics',
    quantity: 623,
    revenue: 31149.77,
    profit: 17420.38,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_009',
    name: 'Herschel Backpack',
    category: 'Accessories',
    quantity: 334,
    revenue: 40079.66,
    profit: 18336.75,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop',
  },
  {
    id: 'prod_010',
    name: 'Patagonia Better Sweater',
    category: 'Apparel',
    quantity: 267,
    revenue: 37376.33,
    profit: 15977.25,
    image: 'https://images.unsplash.com/photo-1520367745676-56196632073f?w=100&h=100&fit=crop',
  },
];

/**
 * Customer Acquisition by Source
 * Aggregation: GROUP BY source, COUNT(customers)
 */
export const customerAcquisition = [
  { source: 'Organic Search', customers: 1245, percentage: 35.2 },
  { source: 'Social Media', customers: 892, percentage: 25.2 },
  { source: 'Referral', customers: 634, percentage: 17.9 },
  { source: 'Direct', customers: 456, percentage: 12.9 },
  { source: 'Paid Ads', customers: 312, percentage: 8.8 },
];

/**
 * Sales Performance by Hour (for today)
 * Aggregation: GROUP BY HOUR(timestamp), SUM(revenue)
 */
export const hourlyPerformance = Array.from({ length: 24 }, (_, hour) => ({
  hour: `${String(hour).padStart(2, '0')}:00`,
  revenue: Math.round((500 + Math.random() * 1500) * 100) / 100,
  orders: Math.floor(2 + Math.random() * 15),
}));

/**
 * KPI Summary (Current Period)
 * Single document with aggregated metrics
 */
export const kpiSummary = {
  totalRevenue: 759936.95,
  netProfit: 227981.09,
  profitMargin: 30.0,
  totalOrders: 3100,
  totalCustomers: 2442,
  averageOrderValue: 245.14,
  conversionRate: 3.45,
  returnRate: 2.3,
  customerLifetimeValue: 311.25,
  inventoryTurnover: 4.8,
};

/**
 * Previous Period KPI Summary (for comparison)
 */
export const previousKpiSummary = {
  totalRevenue: 692845.50,
  netProfit: 207853.65,
  profitMargin: 30.0,
  totalOrders: 2847,
  totalCustomers: 2215,
  averageOrderValue: 243.36,
  conversionRate: 3.21,
  returnRate: 2.5,
  customerLifetimeValue: 312.78,
  inventoryTurnover: 4.5,
};

/**
 * Revenue Breakdown
 * Aggregation: GROUP BY revenue_type, SUM(amount)
 */
export const revenueBreakdown = [
  { type: 'Product Sales', amount: 682442.26, percentage: 89.8 },
  { type: 'Shipping', amount: 45597.34, percentage: 6.0 },
  { type: 'Gift Cards', amount: 22798.67, percentage: 3.0 },
  { type: 'Other', amount: 9098.68, percentage: 1.2 },
];

/**
 * Get aggregated statistics
 */
export const getAggregatedStats = () => {
  const totalRevenue = monthlySales.reduce((sum, m) => sum + m.revenue, 0);
  const totalProfit = monthlySales.reduce((sum, m) => sum + m.profit, 0);
  const totalOrders = monthlySales.reduce((sum, m) => sum + m.orders, 0);
  const totalCustomers = Math.max(...monthlySales.map(m => m.customers));

  return {
    totalRevenue,
    totalProfit,
    profitMargin: ((totalProfit / totalRevenue) * 100).toFixed(2),
    totalOrders,
    totalCustomers,
    averageOrderValue: (totalRevenue / totalOrders).toFixed(2),
  };
};

/**
 * Get current month vs previous month comparison
 */
export const getMonthComparison = () => {
  const currentMonth = monthlySales[monthlySales.length - 1];
  const previousMonth = monthlySales[monthlySales.length - 2];

  return {
    current: currentMonth,
    previous: previousMonth,
    revenueGrowth: ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue * 100).toFixed(2),
    profitGrowth: ((currentMonth.profit - previousMonth.profit) / previousMonth.profit * 100).toFixed(2),
    ordersGrowth: ((currentMonth.orders - previousMonth.orders) / previousMonth.orders * 100).toFixed(2),
  };
};

export default {
  monthlySales,
  categoryDistribution,
  dailySales,
  topSellingProducts,
  customerAcquisition,
  hourlyPerformance,
  kpiSummary,
  previousKpiSummary,
  revenueBreakdown,
  getAggregatedStats,
  getMonthComparison,
};
