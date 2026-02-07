import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { formatCurrency, calculateItemTotal } from '../../utils/posCalculations';
import GlassCard from '../ui/GlassCard';

/**
 * CartSidebar Component
 * Receipt view with totals and checkout
 * Phase 3: Point of Sale Engine
 */

const CartSidebar = ({
  cartItems,
  cartTotals,
  discountType,
  discountValue,
  taxRate,
  notes,
  onIncrement,
  onDecrement,
  onRemove,
  onUpdateQuantity,
  onSetDiscount,
  onSetNotes,
  onCheckout,
  onHoldOrder,
  onClearCart,
}) => {
  const [discountInputType, setDiscountInputType] = useState(discountType);
  const [discountInputValue, setDiscountInputValue] = useState(discountValue);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [amountPaid, setAmountPaid] = useState('');

  // Handle discount application
  const applyDiscount = () => {
    onSetDiscount(discountInputType, parseFloat(discountInputValue) || 0);
  };

  // Handle checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setShowPaymentModal(true);
  };

  // Process payment
  const processPayment = () => {
    const result = onCheckout(paymentMethod, parseFloat(amountPaid) || cartTotals.total);
    
    if (result.success) {
      setShowPaymentModal(false);
      setAmountPaid('');
      // TODO: Play 'beep' sound on successful checkout
      // TODO: Print receipt
    }
  };

  // Calculate change
  const calculateChange = () => {
    const paid = parseFloat(amountPaid) || 0;
    return Math.max(0, paid - cartTotals.total);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-anton text-2xl tracking-wide text-white">
          CURRENT SALE
        </h2>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onHoldOrder}
            className="flex items-center gap-2 rounded-lg glass-panel px-3 py-2 font-poppins text-xs text-white hover:bg-white/10 transition-colors"
            disabled={cartItems.length === 0}
          >
            <LucideIcons.Clock className="h-4 w-4" />
            Hold
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClearCart}
            className="flex items-center gap-2 rounded-lg glass-panel px-3 py-2 font-poppins text-xs text-white hover:bg-red-500/20 transition-colors"
            disabled={cartItems.length === 0}
          >
            <LucideIcons.Trash2 className="h-4 w-4" />
            Clear
          </motion.button>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto pr-2 mb-4">
        <AnimatePresence mode="popLayout">
          {cartItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-16"
            >
              <LucideIcons.ShoppingCart className="h-16 w-16 text-gray-600 mb-4" />
              <p className="font-poppins text-lg text-gray-400 mb-2">
                Cart is empty
              </p>
              <p className="font-opensans text-sm text-gray-500 text-center">
                Scan or select products to add them to the cart
              </p>
            </motion.div>
          ) : (
            <div className="space-y-2">
              {cartItems.map((item, index) => (
                <CartItem
                  key={item.id}
                  item={item}
                  index={index}
                  onIncrement={() => onIncrement(item.id)}
                  onDecrement={() => onDecrement(item.id)}
                  onRemove={() => onRemove(item.id)}
                  onUpdateQuantity={(qty) => onUpdateQuantity(item.id, qty)}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Notes Section */}
      {cartItems.length > 0 && (
        <div className="mb-4">
          <GlassCard className="p-3">
            <label className="font-poppins text-xs text-gray-400 mb-2 block">
              Order Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => onSetNotes(e.target.value)}
              placeholder="Add special instructions..."
              className="glass-input w-full rounded-lg px-3 py-2 font-opensans text-sm text-white placeholder-gray-500 resize-none"
              rows={2}
            />
          </GlassCard>
        </div>
      )}

      {/* Discount Section */}
      {cartItems.length > 0 && (
        <div className="mb-4">
          <GlassCard className="p-4">
            <label className="font-poppins text-xs text-gray-400 mb-3 block">
              Apply Discount
            </label>
            <div className="flex gap-2 mb-3">
              <select
                value={discountInputType}
                onChange={(e) => setDiscountInputType(e.target.value)}
                className="glass-input rounded-lg px-3 py-2 font-poppins text-sm text-white"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed ($)</option>
              </select>
              <input
                type="number"
                value={discountInputValue}
                onChange={(e) => setDiscountInputValue(e.target.value)}
                placeholder="0"
                className="glass-input flex-1 rounded-lg px-3 py-2 font-roboto text-sm text-white"
                min="0"
                max={discountInputType === 'percentage' ? '100' : undefined}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={applyDiscount}
                className="rounded-lg gradient-primary px-4 py-2 font-poppins text-sm font-semibold text-white"
              >
                Apply
              </motion.button>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Totals Section */}
      <GlassCard className="p-4 mb-4">
        <div className="space-y-3">
          {/* Subtotal */}
          <div className="flex items-center justify-between">
            <span className="font-poppins text-sm text-gray-400">Subtotal</span>
            <span className="font-roboto text-sm font-semibold text-white">
              {formatCurrency(cartTotals.subtotal)}
            </span>
          </div>

          {/* Tax */}
          <div className="flex items-center justify-between">
            <span className="font-poppins text-sm text-gray-400">
              Tax ({(taxRate * 100).toFixed(0)}%)
            </span>
            <span className="font-roboto text-sm font-semibold text-white">
              {formatCurrency(cartTotals.tax)}
            </span>
          </div>

          {/* Discount */}
          {cartTotals.discount > 0 && (
            <div className="flex items-center justify-between">
              <span className="font-poppins text-sm text-green-400">Discount</span>
              <span className="font-roboto text-sm font-semibold text-green-400">
                -{formatCurrency(cartTotals.discount)}
              </span>
            </div>
          )}

          <div className="border-t border-white/10 pt-3">
            {/* Grand Total */}
            <div className="flex items-center justify-between">
              <span className="font-anton text-xl tracking-wide text-white">
                TOTAL
              </span>
              <span className="font-anton text-2xl tracking-wide text-primary-400 neon-text">
                {formatCurrency(cartTotals.total)}
              </span>
            </div>
          </div>

          {/* Item Count */}
          <div className="text-center">
            <span className="font-opensans text-xs text-gray-500">
              {cartTotals.itemCount} {cartTotals.itemCount === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>
      </GlassCard>

      {/* Checkout Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCheckout}
        disabled={cartItems.length === 0}
        className="w-full rounded-xl gradient-primary py-4 font-anton text-xl tracking-wider text-white shadow-neon-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300"
      >
        <div className="flex items-center justify-center gap-3">
          <LucideIcons.CreditCard className="h-6 w-6" />
          CHECKOUT
        </div>
      </motion.button>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowPaymentModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-md"
            >
              <GlassCard className="p-6">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
                    <LucideIcons.DollarSign className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-anton text-xl tracking-wide text-white">
                      PAYMENT
                    </h3>
                    <p className="font-opensans text-sm text-gray-400">
                      Complete the transaction
                    </p>
                  </div>
                </div>

                {/* Total Due */}
                <div className="mb-6 glass-panel rounded-lg p-4 text-center">
                  <p className="font-poppins text-sm text-gray-400 mb-2">Total Due</p>
                  <p className="font-anton text-3xl tracking-wide text-primary-400 neon-text">
                    {formatCurrency(cartTotals.total)}
                  </p>
                </div>

                {/* Payment Method */}
                <div className="mb-4">
                  <label className="font-poppins text-sm text-gray-400 mb-2 block">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['cash', 'card', 'mobile'].map((method) => (
                      <button
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                        className={`rounded-lg py-3 font-poppins text-sm capitalize transition-all ${
                          paymentMethod === method
                            ? 'gradient-primary text-white'
                            : 'glass-panel text-gray-400 hover:text-white'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Paid (for cash) */}
                {paymentMethod === 'cash' && (
                  <div className="mb-4">
                    <label className="font-poppins text-sm text-gray-400 mb-2 block">
                      Amount Received
                    </label>
                    <input
                      type="number"
                      value={amountPaid}
                      onChange={(e) => setAmountPaid(e.target.value)}
                      placeholder="0.00"
                      className="glass-input w-full rounded-lg px-4 py-3 font-roboto text-lg text-white"
                      step="0.01"
                      min={cartTotals.total}
                      autoFocus
                    />
                    {amountPaid && parseFloat(amountPaid) >= cartTotals.total && (
                      <div className="mt-2 flex items-center justify-between glass-panel rounded-lg p-3">
                        <span className="font-poppins text-sm text-gray-400">Change Due</span>
                        <span className="font-roboto text-lg font-bold text-green-400">
                          {formatCurrency(calculateChange())}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowPaymentModal(false)}
                    className="flex-1 rounded-lg glass-panel px-4 py-3 font-poppins text-sm text-white hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={processPayment}
                    disabled={paymentMethod === 'cash' && (!amountPaid || parseFloat(amountPaid) < cartTotals.total)}
                    className="flex-1 rounded-lg gradient-primary px-4 py-3 font-poppins text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Complete Sale
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * CartItem Component
 */
const CartItem = ({ item, index, onIncrement, onDecrement, onRemove, onUpdateQuantity }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [qtyInput, setQtyInput] = useState(item.quantity.toString());

  const handleSaveQuantity = () => {
    const newQty = parseInt(qtyInput, 10);
    if (!isNaN(newQty) && newQty > 0) {
      onUpdateQuantity(newQty);
    }
    setIsEditing(false);
  };

  const itemTotal = calculateItemTotal(item.price, item.quantity);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ delay: index * 0.05 }}
    >
      <GlassCard className="p-3 group hover:bg-white/5">
        <div className="flex items-start gap-3">
          {/* Product Image */}
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <p className="font-anton text-sm text-white truncate mb-1">
              {item.name}
            </p>
            <p className="font-roboto text-xs text-gray-400 mb-2">
              {formatCurrency(item.price)} × {item.quantity}
            </p>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onDecrement}
                className="flex h-7 w-7 items-center justify-center rounded glass-panel hover:bg-white/10 transition-colors"
              >
                <LucideIcons.Minus className="h-3 w-3 text-white" />
              </motion.button>
              
              {isEditing ? (
                <input
                  type="number"
                  value={qtyInput}
                  onChange={(e) => setQtyInput(e.target.value)}
                  onBlur={handleSaveQuantity}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveQuantity();
                    if (e.key === 'Escape') setIsEditing(false);
                  }}
                  className="glass-input w-12 rounded px-2 py-1 text-center font-roboto text-sm text-white"
                  autoFocus
                />
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="font-roboto text-sm font-semibold text-white min-w-[2rem] text-center hover:text-primary-400 transition-colors"
                >
                  {item.quantity}
                </button>
              )}

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onIncrement}
                className="flex h-7 w-7 items-center justify-center rounded glass-panel hover:bg-white/10 transition-colors"
              >
                <LucideIcons.Plus className="h-3 w-3 text-white" />
              </motion.button>
            </div>
          </div>

          {/* Item Total and Remove */}
          <div className="text-right">
            <p className="font-roboto text-base font-bold text-white mb-2">
              {formatCurrency(itemTotal)}
            </p>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onRemove}
              className="text-gray-400 hover:text-red-400 transition-colors"
            >
              <LucideIcons.X className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        {/* Stock Warning */}
        {item.quantity > item.stock - 5 && (
          <div className="mt-2 flex items-center gap-2 rounded bg-yellow-500/20 px-2 py-1">
            <LucideIcons.AlertTriangle className="h-3 w-3 text-yellow-400" />
            <span className="font-opensans text-xs text-yellow-400">
              Low stock: {item.stock} remaining
            </span>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
};

export default CartSidebar;
