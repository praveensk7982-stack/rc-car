import React from 'react';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { ArrowRight, Sparkles, Star, Zap, Flame, Compass, Shield } from 'lucide-react';
import OfferBanner from '../components/OfferBanner';
import Reviews from '../components/Reviews';
import Brands from '../components/Brands';
import Newsletter from '../components/Newsletter';

const Home = ({ setCurrentPage, setActiveCategory }) => {
  // Filter for featured categories (Drift, Crawler, Basher, Upgrades)
  const featuredCategories = CATEGORIES.filter(
    (cat) => ['drift', 'crawler', 'basher', 'upgrades'].includes(cat.id)
  );

  // Get only featured products
  const featuredProducts = PRODUCTS.filter((product) => product.featured);

  // Trending cars: we take a subset of products (e.g. p1, p2, p3, p4, p6) to show as image cards
  const trendingCars = PRODUCTS.slice(0, 5);

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    setCurrentPage('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-in text-left">
      {/* 1. Hero Banner Section */}
      <section className="relative carbon-pattern py-20 md:py-32 px-6 md:px-16 overflow-hidden min-h-[85vh] flex items-center border-b border-carbon-800">
        {/* Neon Blur Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-gradient-to-tr from-nitro-orange to-nitro-yellow opacity-10 rounded-full blur-[80px] animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-neon-cyan opacity-10 rounded-full blur-[60px] animate-float-delayed"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-carbon-950 via-carbon-950/80 to-transparent z-0"></div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left: Text & Call to Action */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="flex">
              <span className="bg-carbon-800 border-l-2 border-neon-cyan text-white font-extrabold tracking-widest text-xs px-3.5 py-1.5 rounded-r-md uppercase flex items-center gap-1.5 shadow-md">
                <span className="w-2 h-2 rounded-full bg-neon-cyan animate-ping"></span>
                NEW ARRIVAL 2026
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight leading-[1.05]">
              DOMINATE THE <br />
              <span className="bg-gradient-to-r from-neon-green via-neon-cyan to-neon-blue bg-clip-text text-transparent">
                OFF-ROAD FLEET
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-xl">
              Experience the pinnacle of speed and endurance. Equipped with brushless motor systems, waterproof speed controls, and heavy-duty chassis designs to conquer any terrain.
            </p>

            {/* Micro spec badges for hero banner */}
            <div className="grid grid-cols-3 gap-4 max-w-md pt-2">
              <div className="bg-carbon-800/60 border border-carbon-700/50 p-3 rounded-xl">
                <Zap className="w-4 h-4 text-neon-cyan mb-1" />
                <span className="text-[10px] text-slate-400 block font-bold">TOP SPEED</span>
                <span className="text-sm font-black text-white">70+ MPH</span>
              </div>
              <div className="bg-carbon-800/60 border border-carbon-700/50 p-3 rounded-xl">
                <Flame className="w-4 h-4 text-nitro-orange mb-1" />
                <span className="text-[10px] text-slate-400 block font-bold">POWER</span>
                <span className="text-sm font-black text-white">6S LiPo</span>
              </div>
              <div className="bg-carbon-800/60 border border-carbon-700/50 p-3 rounded-xl">
                <Compass className="w-4 h-4 text-neon-green mb-1" />
                <span className="text-[10px] text-slate-400 block font-bold">SYSTEM</span>
                <span className="text-sm font-black text-white">4WD Drive</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => handleCategoryClick('all')}
                className="px-8 py-4 bg-gradient-to-r from-neon-green to-neon-cyan text-carbon-950 font-black rounded-xl shadow-lg hover:shadow-neon-cyan/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group"
              >
                Shop Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => handleCategoryClick('upgrades')}
                className="px-6 py-4 bg-carbon-800 hover:bg-carbon-700 border border-carbon-700 text-white font-bold rounded-xl transition-all hover:scale-105"
              >
                Explore Parts
              </button>
            </div>
          </div>

          {/* Hero Right: Large Car Image Display */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Outer Glow */}
            <div className="absolute w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-gradient-to-tr from-neon-cyan to-neon-blue opacity-10 rounded-full blur-[70px] animate-pulse"></div>
            
            <div className="relative group w-full max-w-md hover:scale-[1.02] transition-transform duration-500">
              <div className="glass-panel p-4 rounded-3xl relative overflow-hidden flex justify-center items-center bg-carbon-800/40 border border-carbon-700/50 shadow-2xl">
                {/* Large Car Image */}
                <img
                  src="https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=800&q=80"
                  alt="ARRMA Kraton Speed Buggy"
                  className="w-full h-[250px] sm:h-[350px] object-cover rounded-2xl filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] transition-all duration-750"
                />
                
                {/* Visual Label */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center glass-panel-light p-3 rounded-xl text-xs font-bold text-white border border-white/10">
                  <span>ARRMA Kraton 6S BLX</span>
                  <span className="text-neon-cyan uppercase tracking-wider">⚡ Ready-to-Run</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Display Only Featured RC Car Images Gallery */}
      <section className="py-20 px-6 md:px-12 bg-carbon-950 border-b border-carbon-800">
        <div className="max-w-7xl mx-auto text-center space-y-3 mb-12">
          <span className="text-xs text-neon-green font-extrabold uppercase tracking-widest block">Premium Showcase</span>
          <h2 className="text-3xl md:text-5xl font-black text-white">
            Featured <span className="bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent">Power Builds</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Take a look at our professional-grade featured models. Designed for high performance, maximum speed, and off-road stability.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <div 
              key={product.id}
              className="glowing-card group rounded-3xl overflow-hidden bg-carbon-900 border border-carbon-800 hover:border-neon-cyan/50 hover:neon-glow-cyan transition-all duration-500 shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/20 to-transparent"></div>
                
                {/* Overlay details */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div className="text-left">
                    <span className="text-[10px] text-neon-cyan font-black uppercase tracking-wider bg-carbon-950/80 px-2 py-0.5 rounded border border-carbon-700/60 block w-max mb-1">
                      {product.scale}
                    </span>
                    <h3 className="text-lg font-extrabold text-white group-hover:text-neon-cyan transition-colors">
                      {product.name}
                    </h3>
                  </div>
                  <span className="bg-carbon-900/90 border border-white/10 text-slate-300 text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded">
                    {product.speed}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Categories: Drift Cars, Crawlers, Bashers, Upgrades */}
      <section className="py-20 px-6 md:px-12 bg-carbon-900 border-b border-carbon-800">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left space-y-2 max-w-xl">
              <span className="text-xs text-neon-cyan font-extrabold uppercase tracking-widest block">Classifications</span>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                Featured Racing <span className="bg-gradient-to-r from-neon-cyan to-neon-blue bg-clip-text text-transparent">Categories</span>
              </h2>
              <p className="text-slate-400 text-sm md:text-base">
                Explore specialized remote control builds designed for speed runs, offroad scaling, slide drift control, or custom hobbyist builds.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <button
                onClick={() => handleCategoryClick('all')}
                className="text-sm font-bold text-neon-cyan hover:text-white transition-colors flex items-center gap-1 group"
              >
                View All Categories <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="group relative rounded-2xl overflow-hidden h-72 cursor-pointer transition-all duration-500 hover:scale-[1.03] shadow-lg flex flex-col justify-end p-5 border border-carbon-800 hover:border-neon-cyan hover:neon-glow-cyan"
              >
                {/* Background Image & Overlay */}
                <div className="absolute inset-0 bg-carbon-950 z-0">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/40 to-transparent"></div>
                </div>

                {/* Badge Overlay */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="bg-carbon-900/90 backdrop-blur-md border border-white/10 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {cat.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-2 text-left">
                  <span className="text-[10px] text-neon-cyan font-bold tracking-widest uppercase">
                    {cat.count}
                  </span>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-neon-cyan transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {cat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trending Cars Section: Image Cards Only (No Prices) */}
      <section className="py-20 px-6 md:px-12 bg-carbon-950 border-b border-carbon-800">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs text-nitro-orange font-extrabold uppercase tracking-widest block">Trending Now</span>
            <h2 className="text-3xl md:text-5xl font-black text-white">
              Popular <span className="bg-gradient-to-r from-nitro-orange to-nitro-yellow bg-clip-text text-transparent">Releases</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              The hottest remote control models flying off the shelves. Explore our top trending street racers and monster trucks.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {trendingCars.map((car) => (
              <div
                key={car.id}
                onClick={() => handleCategoryClick(car.category)}
                className="group cursor-pointer bg-carbon-900 border border-carbon-800 hover:border-carbon-700 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-md hover:shadow-xl relative"
              >
                {/* Image Grid Panel */}
                <div className="relative aspect-square overflow-hidden bg-carbon-950 flex justify-center items-center">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Badges overlay */}
                  {car.badge && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="bg-carbon-950/90 border border-neon-cyan/20 text-neon-cyan text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                        {car.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Details (No Price / No Add to Cart) */}
                <div className="p-4 text-left space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-extrabold uppercase">
                    <span>{car.scale}</span>
                    <span className="flex items-center gap-0.5 text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" />
                      {car.rating}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-white group-hover:text-neon-cyan transition-colors line-clamp-1">
                    {car.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 line-clamp-1">
                    {car.drive} • {car.power.split(' ')[0]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Homepage Sections */}
      <OfferBanner />
      <Reviews />
      <Brands />
      <Newsletter />
    </div>
  );
};

export default Home;
