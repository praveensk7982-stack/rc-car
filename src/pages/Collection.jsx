import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye, Heart, Star, Sparkles, Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import QuickViewModal from '../components/QuickViewModal';

const Collection = ({ activeCategory, setActiveCategory, searchQuery, setSearchQuery }) => {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [modalProduct, setModalProduct] = useState(null);
  
  // Local filter states
  const [priceRange, setPriceRange] = useState(700); // max price filter limit
  const [sortBy, setSortBy] = useState('relevance'); // relevance, price-asc, price-desc, rating

  const filterCategories = [
    { id: 'all', name: 'All Gear' },
    { id: 'drift', name: 'Drift Kings' },
    { id: 'crawler', name: 'Crawlers' },
    { id: 'basher', name: 'Offers' },
    { id: 'nitro', name: 'Nitro Gas' },
    { id: 'upgrades', name: 'Car Parts' }
  ];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Category Filter
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;

      // 2. Search Query Filter
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.power.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.scale && product.scale.toLowerCase().includes(searchQuery.toLowerCase()));

      // 3. Price Filter
      const matchesPrice = product.price <= priceRange;

      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [activeCategory, searchQuery, priceRange]);

  // Sorting Logic
  const sortedProducts = useMemo(() => {
    const productsCopy = [...filteredProducts];
    if (sortBy === 'price-asc') {
      return productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      return productsCopy.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      return productsCopy.sort((a, b) => b.rating - a.rating);
    }
    return productsCopy; // default relevance
  }, [filteredProducts, sortBy]);

  const handleClearFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setPriceRange(700);
    setSortBy('relevance');
  };

  return (
    <div className="min-h-screen bg-carbon-950 py-12 px-6 md:px-12 text-left animate-fade-in">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Page Header */}
        <div className="space-y-2 border-b border-carbon-800 pb-6">
          <span className="text-xs text-neon-cyan font-extrabold uppercase tracking-widest block">Race Deck catalog</span>
          <h1 className="text-3xl md:text-5xl font-black text-white">
            PRO-GRADE <span className="bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple bg-clip-text text-transparent">RC COLLECTION</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl">
            Filter, sort, and search through our high-performance machines. From pocket size micro crawlers to fire-breathing Nitro gas trucks.
          </p>
        </div>

        {/* Filters and Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: FILTER CONTROLS */}
          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-28">
            <div className="glass-panel p-6 rounded-2xl border border-carbon-800 space-y-6">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-carbon-800 pb-4">
                <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-neon-cyan" /> Filters
                </h3>
                <button 
                  onClick={handleClearFilters}
                  className="text-xs text-slate-400 hover:text-white transition-colors underline"
                >
                  Clear All
                </button>
              </div>

              {/* Search Bar Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Search Collection</label>
                <input
                  type="text"
                  placeholder="Filter name, model, power..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/20 text-white rounded-xl py-2 px-4 text-sm outline-none transition-all"
                />
              </div>

              {/* Category selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Discipline Category</label>
                <div className="flex flex-col gap-1.5">
                  {filterCategories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`text-left w-full px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all flex justify-between items-center ${
                        activeCategory === cat.id
                          ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950'
                          : 'bg-carbon-900 border border-carbon-800 text-slate-400 hover:text-white hover:border-carbon-700'
                      }`}
                    >
                      <span>{cat.name}</span>
                      {activeCategory === cat.id && <span className="w-1.5 h-1.5 rounded-full bg-carbon-950"></span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                  <span>Max Budget</span>
                  <span className="text-neon-green neon-text-green">${priceRange}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="700"
                  step="10"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-1.5 bg-carbon-800 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>$0</span>
                  <span>$700+</span>
                </div>
              </div>

              {/* Sort By Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-neon-cyan" /> Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan text-slate-300 focus:text-white rounded-xl py-2 px-3.5 text-xs font-bold outline-none transition-all cursor-pointer"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

            </div>
          </aside>

          {/* RIGHT COLUMN: PRODUCTS GRID */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Filter Stats */}
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-400 bg-carbon-900 border border-carbon-800 px-4 py-3 rounded-xl">
              <span>Showing {sortedProducts.length} Results</span>
              {searchQuery && <span>Search query: "{searchQuery}"</span>}
            </div>

            {/* Grid */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => {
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

                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-4 right-4 z-10 p-2 bg-carbon-950/80 backdrop-blur-md border border-white/5 text-slate-400 hover:text-nitro-red rounded-full transition-all hover:scale-110 shadow-md"
                        title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                      >
                        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-nitro-red text-nitro-red' : ''}`} />
                      </button>

                      {/* Product Image Panel */}
                      <div 
                        className="relative aspect-square overflow-hidden bg-carbon-950 flex justify-center items-center cursor-pointer" 
                        onClick={() => setModalProduct(product)}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {/* Hover Overlay */}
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
                          {/* Rating and Scale */}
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
                            className="bg-carbon-800 hover:bg-neon-cyan border border-carbon-700 hover:border-neon-cyan hover:text-carbon-950 text-white font-extrabold py-2 px-4 rounded-xl text-xs transition-all hover:scale-105 active:scale-95 flex items-center gap-1.5 shadow"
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
              <div className="py-20 text-center space-y-4 bg-carbon-900 border border-carbon-800 rounded-3xl">
                <div className="text-5xl">🔎</div>
                <h3 className="text-xl font-bold text-white">No products match your filters</h3>
                <p className="text-slate-400 max-w-sm mx-auto text-sm">
                  Try adjusting the price limit, selecting a different category, or resetting your queries.
                </p>
                <button
                  onClick={handleClearFilters}
                  className="px-5 py-2.5 bg-carbon-850 hover:bg-carbon-800 border border-carbon-700 text-white text-xs font-bold rounded-xl transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Render Quick View Modal */}
      {modalProduct && (
        <QuickViewModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
        />
      )}
    </div>
  );
};

export default Collection;
