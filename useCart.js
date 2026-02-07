import { useState, useCallback, useMemo } from 'react';
import { useInventory } from '../context/InventoryContext';
import {
  calculateSubtotal,
  calculateTax,
  applyDiscount,
  calculateGrandTotal,
  calculateItemTotal,
  validateCart,
  createCheckoutPayload,
} from '../utils/posCalculations';

/**
 * useCart Hook
 * The Brain of the POS - Manages cart state and operations
 * Phase 3: Point of Sale Engine
 */

export const useCart = () => {
  const { products, getProductById, updateStock } = useInventory();
  
  // Cart State
  const [cartItems, setCartItems] = useState([]);
  const [discountType, setDiscountType] = useState('percentage'); // 'percentage' or 'fixed'
  const [discountValue, setDiscountValue] = useState(0);
  const [taxRate, setTaxRate] = useState(0.15); // 15% default tax rate
  const [customerId, setCustomerId] = useState(null);
  const [notes, setNotes] = useState('');
  const [heldOrders, setHeldOrders] = useState([]);

  /**
   * Add product to cart
   * If product exists, increment quantity instead of duplicating
   * Checks stock levels before adding
   */
  const addToCart = useCallback((productId, quantity = 1) => {
    const product = getProductById(productId);
    
    if (!product) {
      console.error('Product not found:', productId);
      return { success: false, error: 'Product not found' };
    }

    // Check if product already exists in cart
    const existingItemIndex = cartItems.findIndex(item => item.id === productId);
    
    if (existingItemIndex !== -1) {
      // Product exists - increment quantity
      const existingItem = cartItems[existingItemIndex];
      const newQuantity = existingItem.quantity + quantity;
      
      // Check stock availability
      if (newQuantity > product.stock) {
        return {
          success: false,
          error: `Insufficient stock. Only ${product.stock} available.`,
        };
      }
      
      // Update quantity
      setCartItems(prev => {
        const updated = [...prev];
        updated[existingItemIndex] = {
          ...existingItem,
          quantity: newQuantity,
        };
        return updated;
      });
      
      return { success: true, action: 'updated' };
    } else {
      // New product - add to cart
      
      // Check stock availability
      if (quantity > product.stock) {
        return {
          success: false,
          error: `Insufficient stock. Only ${product.stock} available.`,
        };
      }

      if (product.stock === 0) {
        return {
          success: false,
          error: 'Product is out of stock.',
        };
      }
      
      const cartItem = {
        id: product.id,
        name: product.name,
        sku: product.sku,
        price: product.price,
        cost: product.cost,
        quantity: quantity,
        stock: product.stock,
        image: product.image,
        category: product.category,
      };
      
      setCartItems(prev => [...prev, cartItem]);
      
      return { success: true, action: 'added' };
    }
  }, [cartItems, getProductById]);

  /**
   * Remove product from cart
   */
  const removeFromCart = useCallback((productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  }, []);

  /**
   * Update quantity of item in cart
   */
  const updateQuantity = useCallback((productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return { success: true };
    }

    const product = getProductById(productId);
    
    if (!product) {
      return { success: false, error: 'Product not found' };
    }

    // Check stock availability
    if (newQuantity > product.stock) {
      return {
        success: false,
        error: `Insufficient stock. Only ${product.stock} available.`,
      };
    }

    setCartItems(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );

    return { success: true };
  }, [getProductById, removeFromCart]);

  /**
   * Increment quantity
   */
  const incrementQuantity = useCallback((productId) => {
    const item = cartItems.find(i => i.id === productId);
    if (item) {
      return updateQuantity(productId, item.quantity + 1);
    }
    return { success: false, error: 'Item not found in cart' };
  }, [cartItems, updateQuantity]);

  /**
   * Decrement quantity
   */
  const decrementQuantity = useCallback((productId) => {
    const item = cartItems.find(i => i.id === productId);
    if (item) {
      return updateQuantity(productId, item.quantity - 1);
    }
    return { success: false, error: 'Item not found in cart' };
  }, [cartItems, updateQuantity]);

  /**
   * Clear entire cart
   */
  const clearCart = useCallback(() => {
    setCartItems([]);
    setDiscountValue(0);
    setNotes('');
    setCustomerId(null);
  }, []);

  /**
   * Calculate cart totals
   */
  const cartTotals = useMemo(() => {
    const subtotal = calculateSubtotal(cartItems);
    const tax = calculateTax(subtotal, taxRate);
    const discount = applyDiscount(subtotal, discountType, discountValue);
    const total = calculateGrandTotal(subtotal, tax, discount);

    return {
      subtotal,
      tax,
      discount,
      total,
      itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    };
  }, [cartItems, taxRate, discountType, discountValue]);

  /**
   * Validate cart before checkout
   */
  const validateCartForCheckout = useCallback(() => {
    return validateCart(cartItems);
  }, [cartItems]);

  /**
   * Hold current order
   * Saves cart to held orders and clears current cart
   */
  const holdOrder = useCallback(() => {
    if (cartItems.length === 0) {
      return { success: false, error: 'Cart is empty' };
    }

    const order = {
      id: `HOLD-${Date.now()}`,
      items: [...cartItems],
      totals: { ...cartTotals },
      discount: { type: discountType, value: discountValue },
      customerId,
      notes,
      timestamp: new Date().toISOString(),
    };

    setHeldOrders(prev => [...prev, order]);
    clearCart();

    return { success: true, orderId: order.id };
  }, [cartItems, cartTotals, discountType, discountValue, customerId, notes, clearCart]);

  /**
   * Retrieve held order
   */
  const retrieveHeldOrder = useCallback((orderId) => {
    const order = heldOrders.find(o => o.id === orderId);
    
    if (!order) {
      return { success: false, error: 'Order not found' };
    }

    // Restore cart state
    setCartItems(order.items);
    setDiscountType(order.discount.type);
    setDiscountValue(order.discount.value);
    setCustomerId(order.customerId);
    setNotes(order.notes);

    // Remove from held orders
    setHeldOrders(prev => prev.filter(o => o.id !== orderId));

    return { success: true };
  }, [heldOrders]);

  /**
   * Delete held order
   */
  const deleteHeldOrder = useCallback((orderId) => {
    setHeldOrders(prev => prev.filter(o => o.id !== orderId));
  }, []);

  /**
   * Process checkout
   * Creates backend-ready payload and updates inventory
   */
  const checkout = useCallback((paymentMethod = 'cash', amountPaid = null) => {
    // Validate cart
    const validation = validateCartForCheckout();
    if (!validation.valid) {
      return {
        success: false,
        errors: validation.errors,
      };
    }

    // Create checkout payload (backend-ready structure)
    const payload = createCheckoutPayload(
      cartItems,
      cartTotals.total,
      {
        customerId,
        paymentMethod,
        discount: cartTotals.discount,
        tax: cartTotals.tax,
        subtotal: cartTotals.subtotal,
        notes,
        amountPaid,
      }
    );

    // Update inventory stock levels
    try {
      cartItems.forEach(item => {
        updateStock(item.id, item.stock - item.quantity);
      });
    } catch (error) {
      console.error('Error updating stock:', error);
      return {
        success: false,
        error: 'Failed to update inventory',
      };
    }

    // Clear cart after successful checkout
    clearCart();

    return {
      success: true,
      payload,
      transactionId: payload.transactionId,
    };
  }, [cartItems, cartTotals, customerId, notes, validateCartForCheckout, updateStock, clearCart]);

  /**
   * Quick add by barcode/SKU
   */
  const addByBarcode = useCallback((barcode) => {
    const product = products.find(p => 
      p.sku.toLowerCase() === barcode.toLowerCase() ||
      p.id.toLowerCase() === barcode.toLowerCase()
    );

    if (!product) {
      return { success: false, error: 'Product not found' };
    }

    return addToCart(product.id, 1);
  }, [products, addToCart]);

  /**
   * Apply coupon code
   */
  const applyCoupon = useCallback((code) => {
    // TODO: Implement coupon logic in future phase
    // For now, placeholder for predefined coupons
    const coupons = {
      'SAVE10': { type: 'percentage', value: 10 },
      'SAVE20': { type: 'percentage', value: 20 },
      'FLAT50': { type: 'fixed', value: 50 },
    };

    const coupon = coupons[code.toUpperCase()];
    
    if (!coupon) {
      return { success: false, error: 'Invalid coupon code' };
    }

    setDiscountType(coupon.type);
    setDiscountValue(coupon.value);

    return { success: true, coupon };
  }, []);

  /**
   * Get cart item by product ID
   */
  const getCartItem = useCallback((productId) => {
    return cartItems.find(item => item.id === productId);
  }, [cartItems]);

  /**
   * Check if product is in cart
   */
  const isInCart = useCallback((productId) => {
    return cartItems.some(item => item.id === productId);
  }, [cartItems]);

  return {
    // State
    cartItems,
    cartTotals,
    discountType,
    discountValue,
    taxRate,
    customerId,
    notes,
    heldOrders,

    // Cart Operations
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    addByBarcode,

    // Setters
    setDiscountType,
    setDiscountValue,
    setTaxRate,
    setCustomerId,
    setNotes,

    // Order Management
    holdOrder,
    retrieveHeldOrder,
    deleteHeldOrder,

    // Checkout
    checkout,
    validateCartForCheckout,

    // Coupons
    applyCoupon,

    // Queries
    getCartItem,
    isInCart,
  };
};

export default useCart;
