import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, Percent, ShieldCheck, Truck, Check } from 'lucide-react';

const CartPage = ({ setCurrentPage, setActiveCategory }) => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    cartTotal 
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [checkoutStep, setCheckoutStep] = useState('cart'); // cart, success

  // Shipping logic: free shipping over $150
  const freeShippingThreshold = 150;
  const shippingCost = cartTotal >= freeShippingThreshold || cartTotal === 0 ? 0 : 15.00;
  
  // Tax: 7%
  const taxRate = 0.07;
  const taxCost = cartTotal * taxRate;

  // Apply promo discount
  const discountCost = cartTotal * (discountPercent / 100);
  
  // Final total
  const finalTotal = cartTotal - discountCost + shippingCost + taxCost;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    
    if (promoCode.trim().toUpperCase() === 'NITRO20') {
      setDiscountPercent(20);
      setPromoSuccess('Promo code NITRO20 applied! 20% Discount active.');
    } else if (promoCode.trim() === '') {
      setPromoError('Please enter a promo code.');
    } else {
      setPromoError('Invalid promo code. Try NITRO20.');
    }
  };

  const handleCheckout = () => {
    setCheckoutStep('success');
  };

  const handleResetCheckout = () => {
    clearCart();
    setCheckoutStep('cart');
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToShopping = () => {
    setActiveCategory('all');
    setCurrentPage('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (checkoutStep === 'success') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-carbon-950 px-6 py-12 animate-fade-in text-center">
        <div className="glass-panel max-w-md w-full p-8 rounded-3xl border border-carbon-800 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-neon-green opacity-[0.04] rounded-full blur-3xl"></div>
          
          <div className="w-16 h-16 bg-neon-green/10 border border-neon-green/30 text-neon-green rounded-full flex items-center justify-center mx-auto shadow-lg shadow-neon-green/10">
            <Check className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-white">ORDER PLACED!</h2>
            <p className="text-neon-green font-extrabold text-xs uppercase tracking-widest">TRANSACTION DISPATCHED</p>
          </div>

          <p className="text-slate-400 text-sm leading-relaxed">
            Your high-performance Nitro RC machine has been ordered and is preparing for departure at our Indianapolis showroom depot! You will receive confirmation and a live tracking link via email shortly.
          </p>

          <div className="bg-carbon-900 border border-carbon-800 p-4 rounded-2xl text-left space-y-1 text-xs text-slate-400">
            <div className="flex justify-between font-bold text-white">
              <span>Order Reference:</span>
              <span className="text-neon-cyan">#NRC-94812</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Est:</span>
              <span>3-4 Business Days</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Status:</span>
              <span className="text-neon-green font-bold flex items-center gap-1">✔ Authorized</span>
            </div>
          </div>

          <button
            onClick={handleResetCheckout}
            className="w-full py-4 bg-gradient-to-r from-neon-green to-neon-cyan text-carbon-950 font-black rounded-xl shadow-lg hover:shadow-neon-cyan/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            Continue Racing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-carbon-950 py-12 px-6 md:px-12 text-left animate-fade-in">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-carbon-800 pb-6 gap-4">
          <div className="space-y-1">
            <span className="text-xs text-nitro-orange font-extrabold uppercase tracking-widest block">Checkout desk</span>
            <h1 className="text-3xl md:text-5xl font-black text-white">
              YOUR <span className="bg-gradient-to-r from-nitro-orange via-nitro-yellow to-neon-green bg-clip-text text-transparent">SHOPPING CART</span>
            </h1>
          </div>
          <button
            onClick={handleBackToShopping}
            className="text-xs font-bold text-neon-cyan hover:text-white flex items-center gap-1 bg-carbon-900 border border-carbon-800 hover:border-carbon-700 py-2.5 px-4 rounded-xl transition-all self-start"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </button>
        </div>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: PRODUCTS LIST */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* Free shipping banner tracker */}
              {cartTotal < freeShippingThreshold ? (
                <div className="bg-carbon-900 border border-carbon-800 p-4 rounded-2xl flex items-center gap-3 text-xs md:text-sm text-slate-300">
                  <Truck className="w-5 h-5 text-nitro-orange animate-bounce" />
                  <div>
                    Add <strong className="text-white">${(freeShippingThreshold - cartTotal).toFixed(2)}</strong> more to your order to unlock <strong className="text-neon-green">FREE SHIPPING!</strong>
                  </div>
                </div>
              ) : (
                <div className="bg-neon-green/10 border border-neon-green/30 p-4 rounded-2xl flex items-center gap-3 text-xs md:text-sm text-neon-green animate-pulse-slow">
                  <Check className="w-5 h-5" />
                  <div>
                    Congratulations! Your order qualifies for <strong className="underline">FREE Standard Shipping</strong>.
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="glass-panel p-4 md:p-6 rounded-2xl border border-carbon-800 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-carbon-700 transition-colors"
                  >
                    {/* Left: Thumbnail & basic specs */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto text-center sm:text-left">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-carbon-950 border border-carbon-800 flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] bg-carbon-800 text-slate-400 px-2 py-0.5 rounded font-black uppercase tracking-wider">
                          {item.scale || 'Parts'}
                        </span>
                        <h3 className="text-base font-extrabold text-white line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {item.drive !== 'N/A' ? `${item.drive} • ${item.speed}` : 'Custom Hardware Component'}
                        </p>
                      </div>
                    </div>

                    {/* Right: Quantity modifiers, Price & Trash */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-carbon-800">
                      
                      {/* Quantity Modifier */}
                      <div className="flex items-center gap-1 bg-carbon-850 border border-carbon-700 rounded-xl p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-carbon-800 rounded text-slate-400 hover:text-white transition-colors"
                          title="Reduce Quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-extrabold text-white w-8 text-center select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-carbon-800 rounded text-slate-400 hover:text-white transition-colors"
                          title="Increase Quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Pricing */}
                      <div className="text-right min-w-[80px]">
                        <span className="text-sm text-slate-400 block">Unit: ${item.price}</span>
                        <span className="text-lg font-black text-white">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 bg-carbon-850/80 hover:bg-nitro-red/10 border border-carbon-700 hover:border-nitro-red/30 text-slate-400 hover:text-nitro-red rounded-xl transition-all"
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                    </div>
                  </div>
                ))}
              </div>

              {/* Clear Cart utility button */}
              <div className="flex justify-start">
                <button
                  onClick={clearCart}
                  className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 bg-carbon-900 border border-carbon-800 px-4 py-2.5 rounded-xl transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5 text-nitro-red" /> Clear Shopping Cart
                </button>
              </div>

            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Promo code panel */}
              <div className="glass-panel p-6 rounded-2xl border border-carbon-800 space-y-4">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Percent className="w-4 h-4 text-nitro-orange" /> Promo Code
                </h3>
                
                {promoSuccess && (
                  <div className="text-xs text-neon-green bg-neon-green/10 border border-neon-green/20 p-2.5 rounded-lg font-bold">
                    {promoSuccess}
                  </div>
                )}
                {promoError && (
                  <div className="text-xs text-nitro-red bg-nitro-red/10 border border-nitro-red/20 p-2.5 rounded-lg font-bold">
                    {promoError}
                  </div>
                )}

                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter NITRO20"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/20 text-white rounded-xl py-2 px-3 text-sm outline-none transition-all uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-carbon-800 hover:bg-carbon-700 border border-carbon-700 text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Apply
                  </button>
                </form>
              </div>

              {/* Bill Details */}
              <div className="glass-panel p-6 rounded-2xl border border-carbon-800 space-y-6">
                <h3 className="text-base font-extrabold text-white border-b border-carbon-800 pb-4">
                  Order Summary
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>Cart Subtotal:</span>
                    <span className="font-bold text-white">${cartTotal.toFixed(2)}</span>
                  </div>

                  {discountPercent > 0 && (
                    <div className="flex justify-between text-neon-green font-bold">
                      <span>Promo Discount ({discountPercent}%):</span>
                      <span>-${discountCost.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-400">
                    <span>Shipping Charges:</span>
                    <span className="font-bold text-white">
                      {shippingCost === 0 ? <span className="text-neon-green">FREE</span> : `$${shippingCost.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between text-slate-400">
                    <span>State Taxes (7.0%):</span>
                    <span className="font-bold text-white">${taxCost.toFixed(2)}</span>
                  </div>

                  <div className="border-t border-carbon-850 pt-4 flex justify-between text-base font-black text-white">
                    <span>Grand Total:</span>
                    <span className="text-xl text-neon-cyan neon-text-cyan">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-gradient-to-r from-neon-green to-neon-cyan text-carbon-950 font-black rounded-xl shadow-lg hover:shadow-neon-cyan/20 hover:scale-105 active:scale-95 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5" /> Secure Checkout
                </button>

                <div className="text-[10px] text-center text-slate-500 leading-normal">
                  Guaranteed safe checkout. We accept Visa, Mastercard, American Express, Apple Pay, and PayPal. 
                </div>
              </div>

            </div>

          </div>
        ) : (
          /* Empty Cart State */
          <div className="py-20 text-center space-y-5 bg-carbon-900 border border-carbon-800 rounded-3xl max-w-md mx-auto">
            <div className="w-16 h-16 bg-carbon-850 rounded-full flex items-center justify-center mx-auto text-slate-500 border border-carbon-800">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">Your Cart is Empty</h3>
              <p className="text-slate-400 text-xs max-w-xs mx-auto">
                Looks like you haven't added any racing rigs or alloy upgrade parts to your setup yet.
              </p>
            </div>
            <button
              onClick={handleBackToShopping}
              className="px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 font-black rounded-xl text-xs shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              Browse RC Catalog
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default CartPage;
