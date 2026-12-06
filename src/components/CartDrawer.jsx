import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ArrowRight, ArrowLeft, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    cartTotal,
    removeItem,
    updateQuantity,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Dark Glass Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-[#1E1E1C]/50 backdrop-blur-md"
          />

          {/* Cart Drawer Panel (Sliding from Right) */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-[#F8F6F2] shadow-[0_0_50px_rgba(0,0,0,0.2)] flex flex-col border-l border-[#1E1E1C]/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-[#1E1E1C]/5 bg-gradient-to-b from-[#EFECE6]/30 to-transparent">
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl font-semibold text-[#1E1E1C]">
                  Shopping Bag
                </span>
                <span className="bg-[#6E7F29]/10 text-[#6E7F29] text-xs font-bold px-2.5 py-1 rounded-full">
                  {cartItems.length} items
                </span>
              </div>
              <button
                onClick={closeCart}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-[#1E1E1C]/5 hover:bg-[#1E1E1C] hover:text-white transition-all duration-300 shadow-sm"
              >
                <X size={18} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-[#EFECE6] rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag className="text-[#1E1E1C]/30" size={32} strokeWidth={1.5} />
                  </div>
                  <p className="font-serif text-xl text-[#1E1E1C] mb-2">Your bag is empty</p>
                  <p className="text-sm text-[#1E1E1C]/50 mb-8 max-w-[200px]">
                    Looks like you haven't added anything yet.
                  </p>
                  <button
                    onClick={closeCart}
                    className="px-8 py-3 rounded-full bg-[#1E1E1C] text-white text-sm font-medium hover:bg-[#6E7F29] transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-5 group">
                    {/* Image */}
                    <div className="w-24 h-32 rounded-2xl overflow-hidden bg-[#EFECE6] shrink-0 relative shadow-sm">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex flex-col flex-1 py-1">
                      <div className="flex justify-between items-start mb-1 gap-2">
                        <h3 className="font-medium text-[#1E1E1C] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#1E1E1C]/30 hover:text-[#B84A14] transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      <p className="text-[11px] uppercase tracking-wider text-[#1E1E1C]/50 mb-3 font-medium">
                        {item.color} <span className="mx-1">•</span> {item.size}
                      </p>

                      <div className="mt-auto flex items-end justify-between">
                        {/* Modern Quantity Selector */}
                        <div className="flex items-center bg-white border border-[#1E1E1C]/10 rounded-full shadow-sm">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#1E1E1C]/50 hover:text-[#1E1E1C] hover:bg-[#EFECE6] rounded-full transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold text-[#1E1E1C]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#1E1E1C]/50 hover:text-[#1E1E1C] hover:bg-[#EFECE6] rounded-full transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Price */}
                        <p className="font-serif text-lg font-semibold text-[#1E1E1C]">
                          R{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {cartItems.length > 0 && (
              <div className="px-6 py-6 border-t border-[#1E1E1C]/10 bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
                <div className="flex justify-between items-center mb-2 text-[#1E1E1C]">
                  <span className="text-sm font-medium text-[#1E1E1C]/60">Subtotal</span>
                  <span className="font-serif text-2xl font-semibold">
                    R{cartTotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-[#1E1E1C]/40 mb-6">
                  Shipping & taxes calculated at checkout.
                </p>
                
                <div className="space-y-3">
                  {/* Checkout Button */}
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-[#1E1E1C] text-white text-sm font-medium hover:bg-[#6E7F29] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                  >
                    Proceed to Checkout
                    <ArrowRight size={16} />
                  </Link>
                  
                  {/* Return to Shop Button */}
                  <button
                    onClick={closeCart}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-full bg-transparent border border-[#1E1E1C]/20 text-[#1E1E1C] text-sm font-medium hover:bg-[#EFECE6] transition-colors duration-300"
                  >
                    <ArrowLeft size={16} />
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}