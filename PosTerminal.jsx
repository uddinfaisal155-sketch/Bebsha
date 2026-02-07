import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import { InventoryProvider } from '../../context/InventoryContext';
import { useCart } from '../../hooks/useCart';
import PosProductGrid from '../../components/pos/PosProductGrid';
import CartSidebar from '../../components/pos/CartSidebar';
import toast from 'react-hot-toast';

/**
 * PosTerminal Component
 * Full-screen POS system with focus mode
 * Phase 3: Point of Sale Engine
 */

const PosTerminalContent = () => {
  const { updateUiState, toggleSidebar, uiState } = useGlobal();
  const [focusMode, setFocusMode] = useState(false);
  const [showHeldOrders, setShowHeldOrders] = useState(false);

  const {
    cartItems,
    cartTotals,
    discountType,
    discountValue,
    taxRate,
    notes,
    heldOrders,
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    setDiscountType,
    setDiscountValue,
    setNotes,
    holdOrder,
    retrieveHeldOrder,
    deleteHeldOrder,
    checkout,
    isInCart,
  } = useCart();

  useEffect(() => {
    updateUiState({
      pageTitle: 'POS Terminal',
      activeSection: 'pos',
    });
  }, []);

  // Toggle focus mode - hides main sidebar
  useEffect(() => {
    if (focusMode && uiState.sidebarOpen) {
      toggleSidebar();
    }
  }, [focusMode]);

  // Handle product selection from grid
  const handleProductSelect = (product) => {
    const result = addToCart(product.id, 1);
    
    if (result.success) {
      // TODO: Play 'beep' sound on scan
      toast.success(`Added ${product.name} to cart`, {
        duration: 2000,
        position: 'top-center',
        style: {
          background: 'rgba(26, 26, 46, 0.9)',
          color: '#fff',
          border: '1px solid rgba(99, 102, 241, 0.3)',
        },
      });
    } else {
      toast.error(result.error, {
        duration: 3000,
        position: 'top-center',
        style: {
          background: 'rgba(26, 26, 46, 0.9)',
          color: '#fff',
          border: '1px solid rgba(244, 63, 94, 0.3)',
        },
      });
    }
  };

  // Handle discount setting
  const handleSetDiscount = (type, value) => {
    setDiscountType(type);
    setDiscountValue(value);
    toast.success('Discount applied', {
      duration: 2000,
      position: 'top-center',
    });
  };

  // Handle hold order
  const handleHoldOrder = () => {
    const result = holdOrder();
    if (result.success) {
      toast.success('Order held successfully', {
        duration: 2000,
        position: 'top-center',
      });
    } else {
      toast.error(result.error, {
        duration: 3000,
        position: 'top-center',
      });
    }
  };

  // Handle checkout
  const handleCheckout = (paymentMethod, amountPaid) => {
    const result = checkout(paymentMethod, amountPaid);
    
    if (result.success) {
      // TODO: Play 'beep' sound on successful checkout
      // TODO: Print receipt
      toast.success(`Transaction ${result.transactionId} completed!`, {
        duration: 4000,
        position: 'top-center',
        icon: '✅',
      });
      
      console.log('Transaction Payload (Backend Ready):', result.payload);
      return result;
    } else {
      toast.error(result.error || 'Checkout failed', {
        duration: 3000,
        position: 'top-center',
      });
      return result;
    }
  };

  // Handle clear cart
  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear the cart?')) {
      clearCart();
      toast.success('Cart cleared', {
        duration: 2000,
        position: 'top-center',
      });
    }
  };

  // Get selected product IDs for highlighting
  const selectedProductIds = cartItems.map(item => item.id);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-dark-bg via-dark-panel to-dark-card">
      {/* POS Header */}
      <div className="glass-navbar flex items-center justify-between px-6 py-4 border-b border-primary-500/20">
        <div className="flex items-center gap-4">
          {/* Back Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.history.back()}
            className="flex h-10 w-10 items-center justify-center rounded-lg glass-panel hover:bg-white/10 transition-colors"
          >
            <LucideIcons.ArrowLeft className="h-5 w-5 text-white" />
          </motion.button>

          {/* Title */}
          <div>
            <h1 className="font-anton text-2xl tracking-wide text-white">
              POS TERMINAL
            </h1>
            <p className="font-opensans text-xs text-gray-400">
              Point of Sale System
            </p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          {/* Held Orders Badge */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowHeldOrders(true)}
            className="relative flex items-center gap-2 rounded-lg glass-panel px-4 py-2 font-poppins text-sm text-white hover:bg-white/10 transition-colors"
          >
            <LucideIcons.Clock className="h-4 w-4" />
            Held Orders
            {heldOrders.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white">
                {heldOrders.length}
              </span>
            )}
          </motion.button>

          {/* Focus Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFocusMode(!focusMode)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 font-poppins text-sm transition-colors ${
              focusMode
                ? 'bg-primary-500 text-white'
                : 'glass-panel text-white hover:bg-white/10'
            }`}
          >
            <LucideIcons.Maximize className="h-4 w-4" />
            Focus Mode
          </motion.button>
        </div>
      </div>

      {/* Main POS Layout - Split Screen */}
      <div className="flex h-[calc(100vh-73px)]">
        {/* Left: Product Grid (65%) */}
        <div className="w-[65%] p-6 overflow-hidden">
          <PosProductGrid
            onProductSelect={handleProductSelect}
            selectedProducts={selectedProductIds}
          />
        </div>

        {/* Right: Cart Sidebar (35%) */}
        <div className="w-[35%] border-l border-primary-500/20 glass-sidebar p-6 overflow-hidden">
          <CartSidebar
            cartItems={cartItems}
            cartTotals={cartTotals}
            discountType={discountType}
            discountValue={discountValue}
            taxRate={taxRate}
            notes={notes}
            onIncrement={incrementQuantity}
            onDecrement={decrementQuantity}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onSetDiscount={handleSetDiscount}
            onSetNotes={setNotes}
            onCheckout={handleCheckout}
            onHoldOrder={handleHoldOrder}
            onClearCart={handleClearCart}
          />
        </div>
      </div>

      {/* Held Orders Modal */}
      <AnimatePresence>
        {showHeldOrders && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowHeldOrders(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh]"
            >
              <div className="glass-card rounded-xl p-6 overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
                      <LucideIcons.Clock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-anton text-xl tracking-wide text-white">
                        HELD ORDERS
                      </h3>
                      <p className="font-opensans text-sm text-gray-400">
                        {heldOrders.length} orders on hold
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowHeldOrders(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <LucideIcons.X className="h-6 w-6" />
                  </button>
                </div>

                {/* Orders List */}
                <div className="flex-1 overflow-y-auto space-y-3">
                  {heldOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12">
                      <LucideIcons.Inbox className="h-16 w-16 text-gray-600 mb-4" />
                      <p className="font-poppins text-gray-400">No held orders</p>
                    </div>
                  ) : (
                    heldOrders.map((order) => (
                      <div
                        key={order.id}
                        className="glass-panel rounded-lg p-4 hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-poppins text-sm font-semibold text-white mb-1">
                              Order #{order.id.split('-')[1]}
                            </p>
                            <p className="font-opensans text-xs text-gray-400">
                              {new Date(order.timestamp).toLocaleString()}
                            </p>
                          </div>
                          <p className="font-roboto text-lg font-bold text-primary-400">
                            ${order.totals.total.toFixed(2)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="font-opensans text-xs text-gray-500">
                            {order.totals.itemCount} items
                          </p>
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => {
                                retrieveHeldOrder(order.id);
                                setShowHeldOrders(false);
                                toast.success('Order retrieved');
                              }}
                              className="rounded-lg gradient-primary px-4 py-1.5 font-poppins text-xs font-semibold text-white"
                            >
                              Retrieve
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => {
                                deleteHeldOrder(order.id);
                                toast.success('Order deleted');
                              }}
                              className="rounded-lg glass-panel px-4 py-1.5 font-poppins text-xs text-white hover:bg-red-500/20"
                            >
                              Delete
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Helper */}
      <div className="fixed bottom-6 left-6 z-10 glass-panel rounded-lg px-4 py-2">
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <div className="flex items-center gap-1">
            <kbd className="rounded bg-white/10 px-2 py-1 font-roboto">F1</kbd>
            <span>Hold Order</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="rounded bg-white/10 px-2 py-1 font-roboto">F2</kbd>
            <span>Clear Cart</span>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="rounded bg-white/10 px-2 py-1 font-roboto">F3</kbd>
            <span>Held Orders</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * PosTerminal Wrapper
 * Wraps content in InventoryProvider
 */
const PosTerminal = () => {
  return (
    <InventoryProvider>
      <PosTerminalContent />
    </InventoryProvider>
  );
};

export default PosTerminal;
