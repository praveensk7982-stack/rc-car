import React from 'react';
import { ShoppingCart, Eye, Heart, Star, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { getDiscountPercent } from '../../utils/formatPrice';

const ProductCard = ({ product, onQuickView, compact = false }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const isWishlisted = isInWishlist(product.id);
  const discount = getDiscountPercent(product.originalPrice, product.price);

  return (
    <div className="group bg-carbon-900 border border-carbon-800 hover:border-carbon-700 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl relative">
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
        {product.badge && (
          <span className="bg-carbon-950/95 border border-neon-cyan/20 text-neon-cyan text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 shadow-md animate-pulse-slow">
            <Sparkles className="w-2.5 h-2.5" /> {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="bg-nitro-red text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-md">
            {discount}% OFF
          </span>
        )}
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product.id);
        }}
        className="absolute top-4 right-4 z-10 p-2 bg-carbon-950/80 backdrop-blur-md border border-white/5 text-slate-400 hover:text-nitro-red rounded-full transition-all hover:scale-110 shadow-md"
        title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-nitro-red text-nitro-red' : ''}`} />
      </button>

      <div
        className={`relative ${compact ? 'aspect-video sm:aspect-square' : 'aspect-square'} overflow-hidden bg-carbon-950 flex justify-center items-center cursor-pointer`}
        onClick={() => onQuickView?.(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-carbon-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(product);
            }}
            className="p-3 bg-white text-carbon-950 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform"
            title="Quick View"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="p-3 bg-neon-cyan text-carbon-950 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform"
            title="Add to Cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
            <span>{product.scale || 'Upgrade'}</span>
            <span className="flex items-center gap-0.5 text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              {product.rating}
            </span>
          </div>
          <h3
            onClick={() => onQuickView?.(product)}
            className="text-lg font-extrabold text-white hover:text-neon-cyan cursor-pointer transition-colors line-clamp-1"
          >
            {product.name}
          </h3>
          <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {product.speed !== 'N/A' && (
          <div className="flex flex-wrap gap-2 py-1 border-t border-b border-carbon-800">
            <span className="text-[10px] font-black bg-carbon-800 text-slate-300 px-2.5 py-1 rounded-md uppercase">
              ⚡ {product.speed}
            </span>
            <span className="text-[10px] font-black bg-carbon-800 text-slate-300 px-2.5 py-1 rounded-md uppercase">
              ⚙️ {product.drive}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <div className="flex flex-col text-left">
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-500 line-through font-bold">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-xl font-black text-white">${product.price}</span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="bg-carbon-800 hover:bg-neon-cyan border border-carbon-700 hover:border-neon-cyan hover:text-carbon-950 text-white font-extrabold py-2 px-4 rounded-xl text-xs transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5 shadow"
          >
            <ShoppingCart className="w-3.5 h-3.5" /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
