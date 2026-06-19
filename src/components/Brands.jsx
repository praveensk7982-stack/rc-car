import React from 'react';
import { BRANDS } from '../data/mockData';

const Brands = () => {
  return (
    <section id="brands" className="py-10 bg-carbon-950 border-b border-carbon-800 overflow-hidden relative select-none">
      {/* Visual fading overlays on left and right edges */}
      <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-carbon-950 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-carbon-950 to-transparent z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center space-y-4">
          <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-[0.25em]">Authorized Dealer of Top-Tier Brands</span>
          
          {/* Infinite Marquee Container */}
          <div className="w-full relative overflow-hidden flex gap-12 py-2">
            {/* Track 1 */}
            <div className="flex gap-16 min-w-full items-center justify-around animate-marquee whitespace-nowrap shrink-0">
              {BRANDS.map((brand, i) => (
                <span
                  key={`track1-${i}`}
                  className="text-lg md:text-2xl font-black text-slate-500 hover:text-neon-cyan hover:neon-text-cyan tracking-widest transition-all cursor-pointer select-none"
                >
                  // {brand.logo}
                </span>
              ))}
            </div>

            {/* Track 2 (for infinite loop) */}
            <div className="flex gap-16 min-w-full items-center justify-around animate-marquee whitespace-nowrap shrink-0" aria-hidden="true">
              {BRANDS.map((brand, i) => (
                <span
                  key={`track2-${i}`}
                  className="text-lg md:text-2xl font-black text-slate-500 hover:text-neon-cyan hover:neon-text-cyan tracking-widest transition-all cursor-pointer select-none"
                >
                  // {brand.logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
