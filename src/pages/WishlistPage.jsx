import { Heart, ShoppingCart, Trash2, ArrowLeft, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/mockData';
import EmptyState from '../components/ui/EmptyState';

const WishlistPage = () => {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist, moveToCartFromWishlist } = useCart();

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleMoveAllToCart = () => {
    wishlistProducts.forEach((product) => moveToCartFromWishlist(product));
  };

  return (
    <div className="min-h-screen bg-carbon-950 py-12 px-6 md:px-12 text-left animate-fade-in">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-carbon-800 pb-6 gap-4">
          <div className="space-y-1">
            <span className="text-xs text-nitro-red font-extrabold uppercase tracking-widest block">
              Saved Gear
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white">
              MY{' '}
              <span className="bg-gradient-to-r from-nitro-red via-nitro-orange to-nitro-yellow bg-clip-text text-transparent">
                WISHLIST
              </span>
            </h1>
            <p className="text-slate-400 text-sm">
              {wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''} saved for later
            </p>
          </div>
          <div className="flex gap-3">
            {wishlistProducts.length > 0 && (
              <button
                onClick={handleMoveAllToCart}
                className="text-xs font-bold text-carbon-950 bg-gradient-to-r from-neon-green to-neon-cyan py-2.5 px-4 rounded-xl transition-all hover:scale-105 flex items-center gap-1.5"
              >
                <ShoppingCart className="w-4 h-4" /> Move All to Cart
              </button>
            )}
            <button
              onClick={() => navigate('/collection')}
              className="text-xs font-bold text-neon-cyan hover:text-white flex items-center gap-1 bg-carbon-900 border border-carbon-800 hover:border-carbon-700 py-2.5 px-4 rounded-xl transition-all"
            >
              <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </button>
          </div>
        </div>

        {wishlistProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistProducts.map((product) => (
              <div
                key={product.id}
                className="glass-panel p-5 rounded-2xl border border-carbon-800 flex flex-col sm:flex-row gap-5 hover:border-carbon-700 transition-colors"
              >
                <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-carbon-950 border border-carbon-800 flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-grow space-y-3">
                  <div>
                    <span className="text-[10px] bg-carbon-800 text-slate-400 px-2 py-0.5 rounded font-black uppercase">
                      {product.scale || 'Parts'}
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-1">{product.name}</h3>
                    <div className="flex items-center gap-1 text-amber-400 text-xs mt-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {product.rating}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {product.originalPrice > product.price && (
                      <span className="text-xs text-slate-500 line-through">${product.originalPrice}</span>
                    )}
                    <span className="text-lg font-black text-white">${product.price}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => moveToCartFromWishlist(product)}
                      className="flex-grow py-2 bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 hover:scale-105 transition-all"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Move to Cart
                    </button>
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="p-2 bg-carbon-850 border border-carbon-700 hover:border-nitro-red/30 text-slate-400 hover:text-nitro-red rounded-xl transition-all"
                      title="Remove from wishlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Heart className="w-6 h-6" />}
            title="Your Wishlist is Empty"
            description="Save your favorite RC cars and parts by clicking the heart icon on any product."
            actionLabel="Browse Collection"
            onAction={() => navigate('/collection')}
          />
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
