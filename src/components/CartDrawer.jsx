import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, ShoppingBag, CreditCard, Sparkles, CheckCircle } from 'lucide-react';

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoError, setPromoError] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  // Free shipping thresholds
  const shippingThreshold = 150;
  const isFreeShipping = cartTotal >= shippingThreshold;
  const shippingLeft = shippingThreshold - cartTotal;
  const progressPercent = Math.min((cartTotal / shippingThreshold) * 100, 100);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'NITRO20') {
      setDiscountPercent(20);
      setAppliedPromo('NITRO20');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try NITRO20');
      setDiscountPercent(0);
      setAppliedPromo('');
    }
  };

  const calculatedDiscount = (cartTotal * discountPercent) / 100;
  const finalTotal = cartTotal - calculatedDiscount;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      setTimeout(() => {
        clearCart();
        setCheckoutSuccess(false);
        setDiscountPercent(0);
        setAppliedPromo('');
        setPromoCode('');
        setIsCartOpen(false);
      }, 3000);
    }, 2000); // Simulate transaction loading
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop overlay */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-carbon-950/80 backdrop-blur-sm"
      ></div>

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        {/* Drawer Panel */}
        <div className="w-screen max-w-md bg-carbon-900 border-l border-carbon-800 text-left flex flex-col justify-between shadow-2xl animate-slide-left">
          
          {/* Header */}
          <div className="p-6 border-b border-carbon-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-neon-green" />
              <h2 className="text-lg font-black text-white uppercase tracking-wider">Shopping Cart</h2>
              <span className="bg-carbon-800 text-slate-300 text-xs px-2.5 py-0.5 rounded-full font-bold">
                {cartCount}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-carbon-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body content */}
          <div className="flex-grow p-6 overflow-y-auto space-y-6">
            
            {/* Free Shipping Meter */}
            {cartItems.length > 0 && !checkoutSuccess && (
              <div className="bg-carbon-950 p-4 rounded-2xl border border-carbon-800 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  {isFreeShipping ? (
                    <span className="text-neon-green flex items-center gap-1">⚡ Free Shipping Qualified!</span>
                  ) : (
                    <span className="text-slate-400">Add <strong className="text-white">${shippingLeft.toFixed(2)}</strong> for Free Shipping</span>
                  )}
                  <span className="text-slate-500">{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full bg-carbon-800 h-2 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${progressPercent}%` }}
                    className="h-full bg-gradient-to-r from-neon-green to-neon-cyan rounded-full transition-all duration-500"
                  ></div>
                </div>
              </div>
            )}

            {/* Success checkout panel */}
            {checkoutSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-16">
                <CheckCircle className="w-16 h-16 text-neon-green animate-bounce" />
                <h3 className="text-2xl font-black text-white">Order Confirmed!</h3>
                <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
                  Thank you for shopping at Nitro RC. Your engines are warming up and we're preparing your shipment.
                </p>
                <div className="text-[10px] text-slate-500 tracking-widest uppercase">Clearing cart in seconds...</div>
              </div>
            ) : cartItems.length > 0 ? (
              // Items List
              <div className="space-y-4 divide-y divide-carbon-800/50">
                {cartItems.map((item, i) => (
                  <div key={item.id} className={`flex gap-4 pt-4 first:pt-0`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover bg-carbon-950 rounded-xl border border-carbon-850"
                    />
                    
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-sm font-extrabold text-white line-clamp-1">{item.name}</h4>
                          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{item.scale || 'Upgrade Part'}</span>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-500 hover:text-nitro-red p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-carbon-700 bg-carbon-950 rounded-lg h-8 px-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 text-slate-400 hover:text-white font-extrabold text-sm"
                          >
                            -
                          </button>
                          <span className="text-white font-bold text-xs px-2">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 text-slate-400 hover:text-white font-extrabold text-sm"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-sm font-black text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Empty Cart State
              <div className="h-[45vh] flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 bg-carbon-850 border border-carbon-800 rounded-full flex items-center justify-center text-2xl text-slate-400">
                  🛒
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">Your cart is empty</h3>
                  <p className="text-slate-400 text-xs mt-1">Looks like you haven't added any RC gears yet.</p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 bg-carbon-800 hover:bg-carbon-700 border border-carbon-700 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Start Browsing
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer controls */}
          {cartItems.length > 0 && !checkoutSuccess && (
            <div className="p-6 border-t border-carbon-800 bg-carbon-950 space-y-4">
              
              {/* Promo Coupon Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="PROMO CODE"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={appliedPromo !== ''}
                  className="flex-grow bg-carbon-900 border border-carbon-800 focus:border-neon-cyan text-white text-xs rounded-xl px-4 py-2.5 outline-none tracking-widest uppercase disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={appliedPromo !== ''}
                  className="px-4 py-2.5 bg-carbon-800 hover:bg-carbon-700 disabled:bg-neon-cyan/15 disabled:text-neon-green border border-carbon-700 rounded-xl text-xs font-bold text-white transition-colors"
                >
                  {appliedPromo ? 'Applied' : 'Apply'}
                </button>
              </form>
              
              {promoError && <p className="text-nitro-red text-[10px] font-bold text-left">{promoError}</p>}
              {appliedPromo && (
                <p className="text-neon-green text-[10px] font-bold text-left flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Coupon NITRO20 applied! (20% off)
                </p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs font-bold border-b border-carbon-800 pb-3">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-white">${cartTotal.toFixed(2)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-neon-green">
                    <span>Discount (20% off)</span>
                    <span>-${calculatedDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Shipping</span>
                  <span className="text-white">{isFreeShipping ? 'FREE' : '$15.00'}</span>
                </div>
              </div>

              {/* Total display */}
              <div className="flex justify-between items-end">
                <span className="text-sm font-black text-slate-300">TOTAL</span>
                <span className="text-2xl font-black text-white">
                  ${(finalTotal + (isFreeShipping ? 0 : 15)).toFixed(2)}
                </span>
              </div>

              {/* Action checkout button */}
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full h-12 bg-gradient-to-r from-neon-green to-neon-cyan text-carbon-950 font-black rounded-xl hover:neon-glow-green transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 disabled:opacity-75 disabled:scale-100"
              >
                {isCheckingOut ? (
                  <>
                    <span className="w-4 h-4 border-2 border-carbon-950 border-t-transparent rounded-full animate-spin"></span>
                    Processing Transaction...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" /> Secure Checkout
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
