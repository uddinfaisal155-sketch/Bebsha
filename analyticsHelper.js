/**
 * Analytics Helper Utilities
 * CRITICAL: Pure functions only - designed for unit testing in Phase 29
 * All percentage calculations use 2 decimal precision
 * Phase 5: Analytics & Visualization
 */

/**
 * Calculate month-over-month growth percentage
 * @param {number} currentMonth - Current month value
 * @param {number} prevMonth - Previous month value
 * @returns {number} Growth percentage (positive or negative)
 */
export const calculateMonthlyGrowth = (currentMonth, prevMonth) => {
  if (typeof currentMonth !== 'number' || typeof prevMonth !== 'number') {
    return 0;
  }

  // Handle edge cases
  if (prevMonth === 0) {
    return currentMonth > 0 ? 100 : 0;
  }

  const growth = ((currentMonth - prevMonth) / prevMonth) * 100;
  
  // Round to 2 decimal places
  return Math.round(growth * 100) / 100;
};

/**
 * Calculate year-over-year growth
 * @param {number} currentYear - Current year value
 * @param {number} prevYear - Previous year value
 * @returns {number} Growth percentage
 */
export const calculateYearlyGrowth = (currentYear, prevYear) => {
  return calculateMonthlyGrowth(currentYear, prevYear);
};

/**
 * Format raw data for Recharts consumption
 * Transforms API/Database data into Recharts-compatible format
 * @param {Array} rawData - Raw data from API
 * @param {string} xKey - Key for X-axis (e.g., 'month', 'date')
 * @param {string} yKey - Key for Y-axis (e.g., 'revenue', 'sales')
 * @returns {Array} Formatted data for Recharts
 */
export const formatChartData = (rawData, xKey = 'month', yKey = 'value') => {
  if (!Array.isArray(rawData) || rawData.length === 0) {
    return [];
  }

  return rawData.map(item => ({
    name: item[xKey] || 'N/A',
    value: typeof item[yKey] === 'number' ? item[yKey] : 0,
    ...item, // Preserve all original data
  }));
};

/**
 * Get top selling items from sales data
 * Sorts by quantity or revenue and returns top N items
 * @param {Array} salesData - Array of sales items
 * @param {number} limit - Number of top items to return
 * @param {string} sortBy - Sort by 'quantity' or 'revenue'
 * @returns {Array} Top selling items
 */
export const getTopSellingItems = (salesData, limit = 10, sortBy = 'revenue') => {
  if (!Array.isArray(salesData) || salesData.length === 0) {
    return [];
  }

  const sorted = [...salesData].sort((a, b) => {
    const aValue = a[sortBy] || 0;
    const bValue = b[sortBy] || 0;
    return bValue - aValue;
  });

  return sorted.slice(0, limit);
};

/**
 * Calculate average order value
 * @param {number} totalRevenue - Total revenue
 * @param {number} totalOrders - Total number of orders
 * @returns {number} Average order value
 */
export const calculateAverageOrderValue = (totalRevenue, totalOrders) => {
  if (typeof totalRevenue !== 'number' || typeof totalOrders !== 'number') {
    return 0;
  }

  if (totalOrders === 0) return 0;

  const average = totalRevenue / totalOrders;
  
  // Round to 2 decimal places
  return Math.round(average * 100) / 100;
};

/**
 * Calculate profit margin percentage
 * @param {number} revenue - Total revenue
 * @param {number} cost - Total cost
 * @returns {number} Profit margin percentage
 */
export const calculateProfitMargin = (revenue, cost) => {
  if (typeof revenue !== 'number' || typeof cost !== 'number') {
    return 0;
  }

  if (revenue === 0) return 0;

  const profit = revenue - cost;
  const margin = (profit / revenue) * 100;

  // Round to 2 decimal places
  return Math.round(margin * 100) / 100;
};

/**
 * Calculate total from array of objects
 * @param {Array} data - Array of data objects
 * @param {string} key - Key to sum
 * @returns {number} Total sum
 */
export const calculateTotal = (data, key) => {
  if (!Array.isArray(data) || data.length === 0) {
    return 0;
  }

  return data.reduce((sum, item) => {
    const value = item[key] || 0;
    return sum + (typeof value === 'number' ? value : 0);
  }, 0);
};

/**
 * Calculate percentage distribution
 * @param {Array} data - Array of data objects
 * @param {string} valueKey - Key containing values
 * @returns {Array} Data with percentage field added
 */
export const calculatePercentageDistribution = (data, valueKey = 'value') => {
  if (!Array.isArray(data) || data.length === 0) {
    return [];
  }

  const total = calculateTotal(data, valueKey);

  if (total === 0) {
    return data.map(item => ({
      ...item,
      percentage: 0,
    }));
  }

  return data.map(item => {
    const value = item[valueKey] || 0;
    const percentage = (value / total) * 100;
    
    return {
      ...item,
      percentage: Math.round(percentage * 100) / 100,
    };
  });
};

/**
 * Get date range for analytics
 * @param {string} period - Period type: 'today', 'week', 'month', 'year'
 * @returns {Object} Start and end dates
 */
export const getDateRange = (period) => {
  const now = new Date();
  const endDate = new Date(now);
  let startDate = new Date(now);

  switch (period) {
    case 'today':
      startDate.setHours(0, 0, 0, 0);
      endDate.setHours(23, 59, 59, 999);
      break;

    case 'week':
      startDate.setDate(now.getDate() - 7);
      break;

    case 'month':
      startDate.setMonth(now.getMonth() - 1);
      break;

    case 'quarter':
      startDate.setMonth(now.getMonth() - 3);
      break;

    case 'year':
      startDate.setFullYear(now.getFullYear() - 1);
      break;

    default:
      startDate.setMonth(now.getMonth() - 1);
  }

  return {
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
  };
};

/**
 * Format number for display
 * @param {number} value - Number to format
 * @param {string} type - Format type: 'currency', 'percentage', 'number'
 * @returns {string} Formatted number
 */
export const formatNumber = (value, type = 'number') => {
  if (typeof value !== 'number') {
    return '0';
  }

  switch (type) {
    case 'currency':
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);

    case 'percentage':
      return `${value.toFixed(2)}%`;

    case 'compact':
      return new Intl.NumberFormat('en-US', {
        notation: 'compact',
        compactDisplay: 'short',
      }).format(value);

    default:
      return new Intl.NumberFormat('en-US').format(value);
  }
};

/**
 * Calculate conversion rate
 * @param {number} conversions - Number of conversions
 * @param {number} total - Total number of attempts
 * @returns {number} Conversion rate percentage
 */
export const calculateConversionRate = (conversions, total) => {
  if (typeof conversions !== 'number' || typeof total !== 'number') {
    return 0;
  }

  if (total === 0) return 0;

  const rate = (conversions / total) * 100;
  
  // Round to 2 decimal places
  return Math.round(rate * 100) / 100;
};

/**
 * Group data by time period
 * @param {Array} data - Array of data with timestamps
 * @param {string} period - 'day', 'week', 'month', 'year'
 * @returns {Object} Grouped data
 */
export const groupByTimePeriod = (data, period = 'day') => {
  if (!Array.isArray(data) || data.length === 0) {
    return {};
  }

  const grouped = {};

  data.forEach(item => {
    if (!item.date && !item.timestamp) return;

    const date = new Date(item.date || item.timestamp);
    let key;

    switch (period) {
      case 'day':
        key = date.toISOString().split('T')[0];
        break;

      case 'week':
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split('T')[0];
        break;

      case 'month':
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        break;

      case 'year':
        key = String(date.getFullYear());
        break;

      default:
        key = date.toISOString().split('T')[0];
    }

    if (!grouped[key]) {
      grouped[key] = [];
    }

    grouped[key].push(item);
  });

  return grouped;
};

/**
 * Calculate moving average
 * @param {Array} data - Array of numbers
 * @param {number} window - Window size for moving average
 * @returns {Array} Moving averages
 */
export const calculateMovingAverage = (data, window = 7) => {
  if (!Array.isArray(data) || data.length < window) {
    return data;
  }

  const result = [];

  for (let i = 0; i < data.length; i++) {
    if (i < window - 1) {
      result.push(null);
    } else {
      const slice = data.slice(i - window + 1, i + 1);
      const sum = slice.reduce((acc, val) => acc + val, 0);
      result.push(Math.round((sum / window) * 100) / 100);
    }
  }

  return result;
};

/**
 * Validate analytics data
 * @param {Object} data - Analytics data object
 * @returns {Object} Validation result
 */
export const validateAnalyticsData = (data) => {
  const errors = [];

  if (!data) {
    errors.push('Data is required');
    return { valid: false, errors };
  }

  // Check for required fields
  const requiredFields = ['revenue', 'orders'];
  requiredFields.forEach(field => {
    if (data[field] === undefined || data[field] === null) {
      errors.push(`Missing required field: ${field}`);
    }
  });

  // Validate numeric fields
  const numericFields = ['revenue', 'profit', 'orders', 'customers'];
  numericFields.forEach(field => {
    if (data[field] !== undefined && typeof data[field] !== 'number') {
      errors.push(`${field} must be a number`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
};

// Export all functions as default for testing
export default {
  calculateMonthlyGrowth,
  calculateYearlyGrowth,
  formatChartData,
  getTopSellingItems,
  calculateAverageOrderValue,
  calculateProfitMargin,
  calculateTotal,
  calculatePercentageDistribution,
  getDateRange,
  formatNumber,
  calculateConversionRate,
  groupByTimePeriod,
  calculateMovingAverage,
  validateAnalyticsData,
};
