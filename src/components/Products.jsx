import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye, Heart, Star, Sparkles } from 'lucide-react';
import QuickViewModal from './QuickViewModal';

const Products = ({ searchQuery, activeCategory, setActiveCategory }) => {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [modalProduct, setModalProduct] = useState(null);

  const filterTabs = [
    { id: 'all', name: 'All Gear' },
    { id: 'drift', name: 'Drift Kings' },
    { id: 'crawler', name: 'Crawlers' },
    { id: 'basher', name: 'Offers' },
    { id: 'nitro', name: 'Nitro Gas' },
    { id: 'upgrades', name: 'Car Parts' }
  ];

  // Memoized product filtering based on active category AND search queries
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.power.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.scale && product.scale.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="products" className="py-20 px-6 md:px-12 bg-carbon-950 border-b border-carbon-800">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs text-neon-cyan font-extrabold uppercase tracking-widest block">Pro-Shop Catalog</span>
          <h2 className="text-3xl md:text-5xl font-black text-white">
            Explore the <span className="bg-gradient-to-r from-neon-cyan to-neon-blue bg-clip-text text-transparent">Fleet</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Configure your dream RC machine. From entry-level builds to extreme 70+ MPH brushless monsters and heavy-duty parts.
          </p>
        </div>

        {/* Filter Tabs & Search Status */}
        <div className="flex flex-col items-center gap-6 mb-12">
          <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-carbon-900 border border-carbon-800 rounded-2xl max-w-3xl w-full sm:w-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all ${
                  activeCategory === tab.id
                    ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 shadow-lg'
                    : 'text-slate-400 hover:text-white hover:bg-carbon-800'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Search/Filter Helper Bar */}
          {searchQuery && (
            <div className="text-sm text-slate-400 flex items-center gap-2">
              <span>Showing matches for "<strong>{searchQuery}</strong>"</span>
              <button
                onClick={() => setActiveCategory('all')}
                className="text-xs text-neon-cyan hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              const discount = product.originalPrice > product.price 
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;

              return (
                <div
                  key={product.id}
                  className="group bg-carbon-900 border border-carbon-800 hover:border-carbon-700 rounded-3xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl relative"
                >
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                    {product.badge && (
                      <span className="bg-carbon-950/95 border border-neon-cyan/20 text-neon-cyan text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 shadow-md">
                        <Sparkles className="w-2.5 h-2.5" /> {product.badge}
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="bg-nitro-red text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-md">
                        {discount}% OFF
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                    className="absolute top-4 right-4 z-10 p-2 bg-carbon-950/80 backdrop-blur-md border border-white/5 text-slate-400 hover:text-nitro-red rounded-full transition-all hover:scale-110 shadow-md"
                    title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-nitro-red text-nitro-red' : ''}`} />
                  </button>

                  {/* Product Image Panel */}
                  <div className="relative aspect-video sm:aspect-square overflow-hidden bg-carbon-950 flex justify-center items-center cursor-pointer" onClick={() => setModalProduct(product)}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Hover Image Actions */}
                    <div className="absolute inset-0 bg-carbon-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalProduct(product);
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

                  {/* Product Content Details */}
                  <div className="p-5 flex-grow flex flex-col justify-between text-left space-y-4">
                    <div className="space-y-1">
                      {/* Rating stars & Category */}
                      <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                        <span>{product.scale || 'Upgrade'}</span>
                        <span className="flex items-center gap-0.5 text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          {product.rating}
                        </span>
                      </div>
                      <h3
                        onClick={() => setModalProduct(product)}
                        className="text-lg font-extrabold text-white hover:text-neon-cyan cursor-pointer transition-colors line-clamp-1"
                      >
                        {product.name}
                      </h3>
                      <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Specs Pills (Only show if speeds/drives are relevant) */}
                    {product.speed !== 'N/A' && (
                      <div className="flex flex-wrap gap-2 py-1 border-t border-b border-carbon-800">
                        <span className="text-[10px] font-black bg-carbon-800 text-slate-300 px-2.5 py-1 rounded-md uppercase">
                          ⚡ {product.speed}
                        </span>
                        <span className="text-[10px] font-black bg-carbon-800 text-slate-300 px-2.5 py-1 rounded-md uppercase">
                          ⚙️ {product.drive}
                        </span>
                        <span className="text-[10px] font-black bg-carbon-800 text-slate-300 px-2.5 py-1 rounded-md uppercase">
                          🔋 {product.power.split(' ')[0]}
                        </span>
                      </div>
                    )}

                    {/* Pricing and Cart Buttons */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex flex-col text-left">
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-slate-500 line-through font-bold">
                            ${product.originalPrice}
                          </span>
                        )}
                        <span className="text-xl font-black text-white">
                          ${product.price}
                        </span>
                      </div>
                      
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-carbon-800 hover:bg-neon-cyan border border-carbon-700 hover:border-neon-cyan hover:text-carbon-950 text-white font-extrabold py-2 px-4 rounded-xl text-xs transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center space-y-4">
            <div className="text-4xl">🔎</div>
            <h3 className="text-xl font-bold text-white">No products match your filters</h3>
            <p className="text-slate-400 max-w-sm mx-auto text-sm">
              We couldn't find matches for "{searchQuery}". Try selecting another category or search terms.
            </p>
            <button
              onClick={() => setActiveCategory('all')}
              className="px-5 py-2.5 bg-carbon-900 hover:bg-carbon-800 border border-carbon-700 text-white text-sm font-bold rounded-xl transition-colors"
            >
              Clear Category Filter
            </button>
          </div>
        )}
      </div>

      {/* Render Quick View Modal when selected */}
      {modalProduct && (
        <QuickViewModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
    </section>
  );
};

export default Products;
