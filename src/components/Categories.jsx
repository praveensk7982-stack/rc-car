import React from 'react';
import { CATEGORIES } from '../data/mockData';
import { ArrowUpRight } from 'lucide-react';

const Categories = ({ activeCategory, setActiveCategory }) => {
  
  const handleCategorySelect = (id) => {
    setActiveCategory(id);
    // Smooth scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="categories" className="py-20 px-6 md:px-12 bg-carbon-900 border-b border-carbon-800">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="text-left space-y-2 max-w-xl">
            <span className="text-xs text-neon-green font-extrabold uppercase tracking-widest block">Classifications</span>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
              Select Your Racing <span className="bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent">Discipline</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              Explore specialized remote control builds designed for speed runs, offroad scaling, slide drift control, or custom hobbyist builds.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <button
              onClick={() => handleCategorySelect('all')}
              className="text-sm font-bold text-neon-cyan hover:text-white transition-colors flex items-center gap-1 group"
            >
              View All Categories <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <div
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`group relative rounded-2xl overflow-hidden h-72 cursor-pointer transition-all duration-500 hover:scale-[1.03] shadow-lg flex flex-col justify-end p-5 border ${
                  isActive 
                    ? 'border-neon-cyan neon-glow-cyan' 
                    : 'border-carbon-800 hover:border-carbon-600'
                }`}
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
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
