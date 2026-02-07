/**
 * POS Calculation Utilities
 * CRITICAL: Pure functions only - designed for unit testing in Phase 29
 * All financial calculations use precise decimal arithmetic to avoid floating-point errors
 * Phase 3: Point of Sale Engine
 */

/**
 * Convert to cents to avoid floating-point arithmetic errors
 * @param {number} amount - Dollar amount
 * @returns {number} Amount in cents
 */
const toCents = (amount) => {
  return Math.round(amount * 100);
};

/**
 * Convert cents back to dollars
 * @param {number} cents - Amount in cents
 * @returns {number} Dollar amount
 */
const toDollars = (cents) => {
  return cents / 100;
};

/**
 * Calculate subtotal from cart items
 * Uses cent-based arithmetic for precision
 * @param {Array} items - Array of cart items { price, quantity }
 * @returns {number} Subtotal in dollars
 */
export const calculateSubtotal = (items) => {
  if (!Array.isArray(items) || items.length === 0) {
    return 0;
  }

  const subtotalCents = items.reduce((total, item) => {
    const priceCents = toCents(item.price || 0);
    const quantity = parseInt(item.quantity, 10) || 0;
    return total + (priceCents * quantity);
  }, 0);

  return toDollars(subtotalCents);
};

/**
 * Calculate tax amount based on subtotal and tax rate
 * @param {number} subtotal - Subtotal amount in dollars
 * @param {number} taxRate - Tax rate as decimal (e.g., 0.15 for 15%)
 * @returns {number} Tax amount in dollars
 */
export const calculateTax = (subtotal, taxRate = 0.15) => {
  if (typeof subtotal !== 'number' || subtotal < 0) {
    return 0;
  }
  
  if (typeof taxRate !== 'number' || taxRate < 0 || taxRate > 1) {
    throw new Error('Tax rate must be a number between 0 and 1');
  }

  const subtotalCents = toCents(subtotal);
  const taxCents = Math.round(subtotalCents * taxRate);

  return toDollars(taxCents);
};

/**
 * Apply discount to subtotal
 * Supports both percentage and fixed amount discounts
 * @param {number} subtotal - Subtotal amount in dollars
 * @param {string} discountType - 'percentage' or 'fixed'
 * @param {number} discountValue - Discount value (0-100 for percentage, dollar amount for fixed)
 * @returns {number} Discount amount in dollars
 */
export const applyDiscount = (subtotal, discountType, discountValue) => {
  if (typeof subtotal !== 'number' || subtotal < 0) {
    return 0;
  }

  if (typeof discountValue !== 'number' || discountValue < 0) {
    return 0;
  }

  const subtotalCents = toCents(subtotal);
  let discountCents = 0;

  switch (discountType) {
    case 'percentage':
      if (discountValue > 100) {
        throw new Error('Percentage discount cannot exceed 100%');
      }
      // Convert percentage to decimal and calculate
      discountCents = Math.round(subtotalCents * (discountValue / 100));
      break;

    case 'fixed':
      discountCents = toCents(discountValue);
      // Discount cannot exceed subtotal
      if (discountCents > subtotalCents) {
        discountCents = subtotalCents;
      }
      break;

    default:
      return 0;
  }

  return toDollars(discountCents);
};

/**
 * Calculate grand total
 * Formula: (Subtotal + Tax) - Discount
 * @param {number} subtotal - Subtotal amount
 * @param {number} tax - Tax amount
 * @param {number} discount - Discount amount
 * @returns {number} Grand total in dollars
 */
export const calculateGrandTotal = (subtotal, tax, discount = 0) => {
  const subtotalCents = toCents(subtotal || 0);
  const taxCents = toCents(tax || 0);
  const discountCents = toCents(discount || 0);

  const totalCents = subtotalCents + taxCents - discountCents;

  // Ensure total is never negative
  return Math.max(0, toDollars(totalCents));
};

/**
 * Format currency for display
 * @param {number} amount - Amount in dollars
 * @param {string} currency - Currency code (default: USD)
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD', decimals = 2) => {
  if (typeof amount !== 'number') {
    amount = 0;
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
};

/**
 * Calculate change due
 * @param {number} total - Total amount due
 * @param {number} amountPaid - Amount paid by customer
 * @returns {number} Change due in dollars
 */
export const calculateChange = (total, amountPaid) => {
  const totalCents = toCents(total || 0);
  const paidCents = toCents(amountPaid || 0);
  
  const changeCents = paidCents - totalCents;
  
  // Return 0 if underpaid (no negative change)
  return Math.max(0, toDollars(changeCents));
};

/**
 * Calculate item total (price × quantity)
 * @param {number} price - Unit price
 * @param {number} quantity - Quantity
 * @returns {number} Item total in dollars
 */
export const calculateItemTotal = (price, quantity) => {
  const priceCents = toCents(price || 0);
  const qty = parseInt(quantity, 10) || 0;
  
  return toDollars(priceCents * qty);
};

/**
 * Validate cart for checkout
 * Ensures all items have valid prices and quantities
 * @param {Array} items - Cart items
 * @returns {Object} { valid: boolean, errors: Array }
 */
export const validateCart = (items) => {
  const errors = [];

  if (!Array.isArray(items) || items.length === 0) {
    errors.push('Cart is empty');
    return { valid: false, errors };
  }

  items.forEach((item, index) => {
    if (!item.price || item.price <= 0) {
      errors.push(`Item ${index + 1}: Invalid price`);
    }
    if (!item.quantity || item.quantity <= 0) {
      errors.push(`Item ${index + 1}: Invalid quantity`);
    }
    if (item.quantity > (item.stock || 0)) {
      errors.push(`Item ${index + 1}: Insufficient stock`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Calculate profit margin
 * @param {number} sellingPrice - Selling price
 * @param {number} costPrice - Cost price
 * @returns {number} Profit margin as percentage
 */
export const calculateProfitMargin = (sellingPrice, costPrice) => {
  if (sellingPrice <= 0 || costPrice <= 0) {
    return 0;
  }

  const profit = sellingPrice - costPrice;
  const margin = (profit / sellingPrice) * 100;

  return Math.round(margin * 100) / 100; // Round to 2 decimal places
};

/**
 * Create checkout payload for API
 * Backend-ready structure for Phase 28 integration
 * @param {Array} items - Cart items
 * @param {number} total - Grand total
 * @param {Object} options - Additional options (customerId, paymentMethod, etc.)
 * @returns {Object} Checkout payload
 */
export const createCheckoutPayload = (items, total, options = {}) => {
  const {
    customerId = null,
    paymentMethod = 'cash',
    discount = 0,
    tax = 0,
    subtotal = 0,
    notes = '',
  } = options;

  return {
    items: items.map(item => ({
      productId: item.id,
      name: item.name,
      sku: item.sku,
      quantity: item.quantity,
      price: item.price,
      total: calculateItemTotal(item.price, item.quantity),
    })),
    subtotal: subtotal,
    tax: tax,
    discount: discount,
    total: total,
    customerId: customerId,
    paymentMethod: paymentMethod,
    notes: notes,
    timestamp: new Date().toISOString(),
    transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
  };
};

/**
 * Round to nearest cent (for payment splitting scenarios)
 * @param {number} amount - Amount to round
 * @returns {number} Rounded amount
 */
export const roundToCent = (amount) => {
  return Math.round(amount * 100) / 100;
};

/**
 * Calculate split payment amounts
 * @param {number} total - Total amount
 * @param {number} splits - Number of ways to split
 * @returns {Array} Array of split amounts
 */
export const calculateSplitPayment = (total, splits) => {
  if (splits <= 0) {
    return [total];
  }

  const totalCents = toCents(total);
  const splitCents = Math.floor(totalCents / splits);
  const remainder = totalCents % splits;

  const amounts = Array(splits).fill(toDollars(splitCents));
  
  // Add remainder to first payment
  if (remainder > 0) {
    amounts[0] = toDollars(splitCents + remainder);
  }

  return amounts;
};

/**
 * Verify payment amount is sufficient
 * @param {number} total - Total amount due
 * @param {number} payment - Payment amount
 * @returns {boolean} True if payment is sufficient
 */
export const isPaymentSufficient = (total, payment) => {
  const totalCents = toCents(total || 0);
  const paymentCents = toCents(payment || 0);
  
  return paymentCents >= totalCents;
};

// Export all functions as named exports for testing
export default {
  calculateSubtotal,
  calculateTax,
  applyDiscount,
  calculateGrandTotal,
  formatCurrency,
  calculateChange,
  calculateItemTotal,
  validateCart,
  calculateProfitMargin,
  createCheckoutPayload,
  roundToCent,
  calculateSplitPayment,
  isPaymentSufficient,
};
