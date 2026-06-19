import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ArrowRight, ArrowLeft, Zap, Flame, Shield, Compass } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'p4',
    name: 'ARRMA Kraton 6S BLX',
    title: 'Extreme 1:8 Scale Speed Monster',
    tagline: 'TERRAIN CONQUEROR',
    description: 'Designed to blast through extreme terrain, take massive air jumps, and reach speeds over 70 MPH on 6S power. Complete with Spektrum Smart electronics and an anodized aluminum chassis.',
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=1000&q=80',
    price: 579.99,
    themeColor: 'from-nitro-orange to-nitro-yellow',
    accentText: 'text-nitro-orange',
    accentBorder: 'border-nitro-orange',
    specs: [
      { label: 'TOP SPEED', value: '70+ MPH', icon: Zap },
      { label: 'SCALE', value: '1:8 Scale', icon: Compass },
      { label: 'BATTERY', value: '6S LiPo', icon: Flame },
      { label: 'WARRANTY', value: '2 Year', icon: Shield }
    ],
    itemData: {
      id: 'p4',
      name: 'ARRMA Kraton 6S BLX Speed Monster',
      price: 579.99,
      image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=1000&q=80',
      scale: '1:8 Scale',
      power: 'Electric Brushless (6S)',
      speed: '70+ MPH',
      drive: '4WD Metal Gears'
    }
  },
  {
    id: 'p1',
    name: 'Traxxas Slash 4X4 VXL',
    title: 'The Short-Course Racing Legend',
    tagline: 'OFFROAD CHAMPION',
    description: 'The standard for short-course RC trucks. Equipped with a Velineon brushless motor system, heavy-duty driveshafts, and TSM stability management to handle speed and dirt with absolute control.',
    image: 'https://images.unsplash.com/photo-1606577924046-27d05b0f6ea9?auto=format&fit=crop&w=1000&q=80',
    price: 399.99,
    themeColor: 'from-neon-cyan to-neon-blue',
    accentText: 'text-neon-cyan',
    accentBorder: 'border-neon-cyan',
    specs: [
      { label: 'TOP SPEED', value: '60+ MPH', icon: Zap },
      { label: 'SCALE', value: '1:10 Scale', icon: Compass },
      { label: 'BATTERY', value: '3S LiPo', icon: Flame },
      { label: 'WARRANTY', value: 'Lifetime Support', icon: Shield }
    ],
    itemData: {
      id: 'p1',
      name: 'Traxxas Slash 4X4 VXL',
      price: 399.99,
      image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=600&q=80',
      scale: '1:10 Scale',
      power: 'Electric Brushless',
      speed: '60+ MPH',
      drive: '4WD Shaft Drive'
    }
  },
  {
    id: 'p2',
    name: 'Axial SCX24 Deadbolt',
    title: 'Unstoppable Pocket Rock Crawler',
    tagline: 'MICRO SCALE CRAWLING',
    description: 'Compact yet extremely capable rock crawler. Fully assembled and ready to run. Features realistic steel chassis frame rails, full-time 4WD, and dynamic suspension that crawls over obstacles with ease.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
    price: 124.99,
    themeColor: 'from-neon-green to-neon-blue',
    accentText: 'text-neon-green',
    accentBorder: 'border-neon-green',
    specs: [
      { label: 'DRIVE TIME', value: '45+ Min', icon: Zap },
      { label: 'SCALE', value: '1:24 Scale', icon: Compass },
      { label: 'DRIVE', value: '4WD Worm Gear', icon: Flame },
      { label: 'SUSPENSION', value: '3-Link Front/4-Link Rear', icon: Shield }
    ],
    itemData: {
      id: 'p2',
      name: 'Axial SCX24 Deadbolt 4WD',
      price: 124.99,
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
      scale: '1:24 Scale',
      power: 'Electric Brushed',
      speed: '5+ MPH (High Torque)',
      drive: '4WD Worm Gear'
    }
  }
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 8000); // Rotate slide every 8s

    return () => clearInterval(slideInterval);
  }, []);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const slide = HERO_SLIDES[activeSlide];

  return (
    <section id="home" className="relative carbon-pattern py-12 md:py-24 px-6 md:px-16 overflow-hidden min-h-[85vh] flex items-center border-b border-carbon-800">
      {/* Light Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-carbon-950 via-carbon-950/90 to-transparent z-0"></div>
      
      {/* Interactive slider content wrapper */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Specs Text Content */}
        <div className="flex flex-col text-left space-y-6 animate-fade-in">
          {/* Animated tagline badge */}
          <div className="flex">
            <span className={`bg-carbon-800 border-l-2 ${slide.accentBorder} text-white font-extrabold tracking-widest text-xs px-3.5 py-1.5 rounded-r-md uppercase flex items-center gap-1.5 shadow-md`}>
              <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${slide.themeColor} animate-ping`}></span>
              {slide.tagline}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
            {slide.title.split(slide.name)[0]}
            <span className={`bg-gradient-to-r ${slide.themeColor} bg-clip-text text-transparent`}>
              {slide.name}
            </span>
          </h1>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-lg">
            {slide.description}
          </p>

          {/* Detailed Spec Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
            {slide.specs.map((spec, i) => {
              const Icon = spec.icon;
              return (
                <div key={i} className="bg-carbon-800/80 border border-carbon-700/60 p-3 rounded-xl hover:border-slate-500 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${slide.accentText}`} />
                    <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">{spec.label}</span>
                  </div>
                  <span className="text-sm md:text-base font-black text-white">{spec.value}</span>
                </div>
              );
            })}
          </div>

          {/* Pricing and Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">MSRP Price</span>
              <span className="text-3xl font-black text-white">${slide.price}</span>
            </div>
            
            <button
              onClick={() => addToCart(slide.itemData)}
              className={`px-8 py-4 bg-gradient-to-r ${slide.themeColor} text-carbon-950 font-black rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group`}
            >
              Order Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <a
              href="#products"
              className="px-6 py-4 bg-carbon-800 hover:bg-carbon-700 border border-carbon-700 text-white font-bold rounded-xl transition-all hover:scale-105"
            >
              Browse Catalog
            </a>
          </div>
        </div>

        {/* Right Slider Image Side */}
        <div className="relative flex justify-center items-center h-full min-h-[300px] md:min-h-[450px]">
          {/* Floating background glowing circles */}
          <div className={`absolute w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] bg-gradient-to-tr ${slide.themeColor} opacity-[0.12] rounded-full blur-[60px] animate-float`}></div>
          <div className="absolute w-[200px] h-[200px] bg-neon-cyan opacity-[0.06] rounded-full blur-[40px] animate-float-delayed"></div>
          
          {/* Large floating car container */}
          <div className="relative group w-full max-w-lg hover:scale-[1.03] transition-transform duration-500">
            <div className="glass-panel p-4 rounded-3xl relative overflow-hidden flex justify-center items-center bg-carbon-800/40 border border-carbon-700/50 shadow-2xl">
              <img
                src={slide.image}
                alt={slide.name}
                className="w-full h-[220px] sm:h-[320px] object-cover rounded-2xl filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.7)] group-hover:rotate-1 transition-transform duration-500"
              />
              {/* Bottom Tag overlay */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center glass-panel-light p-3 rounded-xl text-xs font-bold text-white border border-white/10">
                <span>RTR (Ready-to-Run)</span>
                <span className={`${slide.accentText} uppercase tracking-wider`}>★ 4.9 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation Buttons */}
      <div className="absolute bottom-6 left-6 md:left-16 right-6 md:right-16 flex justify-between items-center z-20">
        {/* Progress bar pagination indicator */}
        <div className="flex gap-2.5">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeSlide === idx 
                  ? `w-10 bg-gradient-to-r ${slide.themeColor}` 
                  : 'w-2 bg-carbon-700 hover:bg-carbon-600'
              }`}
              title={`Go to slide ${idx + 1}`}
            ></button>
          ))}
        </div>

        {/* Prev & Next arrows */}
        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            className="p-3 bg-carbon-850 hover:bg-carbon-800 border border-carbon-700 hover:border-slate-500 rounded-xl text-white transition-all transform active:scale-95 shadow-lg"
            title="Previous Slide"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-3 bg-carbon-850 hover:bg-carbon-800 border border-carbon-700 hover:border-slate-500 rounded-xl text-white transition-all transform active:scale-95 shadow-lg"
            title="Next Slide"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
