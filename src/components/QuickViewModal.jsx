import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, ShoppingCart, Heart, Star, ShieldCheck, Truck } from 'lucide-react';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const discount = product.originalPrice > product.price 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 bg-carbon-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
    >
      <div className="bg-carbon-900 border border-carbon-800 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative animate-scale-up my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2.5 bg-carbon-950/80 border border-carbon-800 text-slate-400 hover:text-white rounded-full transition-colors"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image Area */}
          <div className="bg-carbon-950 p-6 flex flex-col justify-center items-center relative border-r border-carbon-800">
            {discount > 0 && (
              <span className="absolute top-6 left-6 bg-nitro-red text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-md">
                Save {discount}%
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[300px] md:max-h-[400px] object-cover rounded-2xl filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]"
            />
            {/* Warranty Info badge */}
            <div className="flex gap-4 mt-6 text-xs text-slate-400 font-bold justify-center w-full">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-neon-green" /> RTR Tested</span>
              <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-neon-cyan" /> Free Shipping</span>
            </div>
          </div>

          {/* Right Column: Spec Details */}
          <div className="p-8 flex flex-col justify-between text-left space-y-6 max-h-[90vh] md:max-h-[600px] overflow-y-auto">
            
            {/* Headers */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-neon-cyan font-black uppercase tracking-widest">
                  {product.scale || 'Hobby Upgrade'}
                </span>
                <span className="flex items-center gap-1 text-sm text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  {product.rating} <span className="text-slate-500 text-xs font-normal">({product.reviewsCount} reviews)</span>
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white">{product.name}</h2>
              
              {/* Price display */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-3xl font-black text-white">${product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-slate-500 line-through font-bold text-base">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Overview</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Technical Specs Checklist */}
            {product.specs && (
              <div className="space-y-2">
                <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider">Technical Specifications</h4>
                <div className="bg-carbon-950 p-4 rounded-xl border border-carbon-800 grid grid-cols-2 gap-3 text-xs">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex flex-col border-b border-carbon-900 pb-1.5 last:border-0 last:pb-0">
                      <span className="text-slate-500 uppercase font-semibold text-[9px] tracking-wider">{key.replace(/Req|req/, ' Required').replace(/esc|ESC/, 'ESC')}</span>
                      <span className="text-slate-200 font-black truncate" title={val}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector, Add to Cart & Wishlist actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 border-t border-carbon-800">
              
              {/* Quantity Changer */}
              <div className="flex items-center justify-between border border-carbon-700 bg-carbon-950 rounded-xl px-2 py-1 h-12 w-full sm:w-32">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white font-extrabold text-lg"
                >
                  -
                </button>
                <span className="text-white font-black text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white font-extrabold text-lg"
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-grow h-12 bg-gradient-to-r from-neon-cyan to-neon-blue hover:neon-glow-cyan text-carbon-950 font-black rounded-xl transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" /> Add {quantity > 1 ? `${quantity} Items` : 'to Cart'}
              </button>

              {/* Wishlist Icon */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3.5 border rounded-xl flex items-center justify-center transition-all active:scale-95 ${
                  isWishlisted 
                    ? 'border-nitro-red/50 bg-nitro-red/10 text-nitro-red' 
                    : 'border-carbon-700 text-slate-400 hover:text-white hover:border-slate-500'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-nitro-red' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
