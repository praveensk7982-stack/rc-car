import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { useProductFilter, FILTER_CATEGORIES } from '../hooks/useProductFilter';
import ProductCard from '../components/products/ProductCard';
import QuickViewModal from '../components/QuickViewModal';

const Collection = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [modalProduct, setModalProduct] = useState(null);
  const [priceRange, setPriceRange] = useState(700);
  const [sortBy, setSortBy] = useState('relevance');

  const searchQuery = searchParams.get('q') || '';
  const activeCategory = searchParams.get('category') || 'all';

  const { sortedProducts, totalCount } = useProductFilter({
    searchQuery,
    activeCategory,
    priceRange,
    sortBy,
  });

  const setActiveCategory = (cat) => {
    const params = new URLSearchParams(searchParams);
    if (cat === 'all') {
      params.delete('category');
    } else {
      params.set('category', cat);
    }
    setSearchParams(params);
  };

  const setSearchQuery = (query) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }
    setSearchParams(params);
  };

  const handleClearFilters = () => {
    setSearchParams({});
    setPriceRange(700);
    setSortBy('relevance');
  };

  return (
    <div className="min-h-screen bg-carbon-950 py-12 px-6 md:px-12 text-left animate-fade-in">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2 border-b border-carbon-800 pb-6">
          <span className="text-xs text-neon-cyan font-extrabold uppercase tracking-widest block">Race Deck catalog</span>
          <h1 className="text-3xl md:text-5xl font-black text-white">
            PRO-GRADE <span className="bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple bg-clip-text text-transparent">RC COLLECTION</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl">
            Filter, sort, and search through our high-performance machines. From pocket size micro crawlers to fire-breathing Nitro gas trucks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-28">
            <div className="glass-panel p-6 rounded-2xl border border-carbon-800 space-y-6">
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

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Discipline Category</label>
                <div className="flex flex-col gap-1.5">
                  {FILTER_CATEGORIES.map((cat) => (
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

          <main className="lg:col-span-9 space-y-6">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-400 bg-carbon-900 border border-carbon-800 px-4 py-3 rounded-xl">
              <span>Showing {totalCount} Results</span>
              {searchQuery && <span>Search: &quot;{searchQuery}&quot;</span>}
              {activeCategory !== 'all' && (
                <span className="text-neon-cyan capitalize">{activeCategory}</span>
              )}
            </div>

            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setModalProduct}
                  />
                ))}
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

      {modalProduct && (
        <QuickViewModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </div>
  );
};

export default Collection;
