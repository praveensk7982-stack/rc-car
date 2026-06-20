import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Flame, ShieldAlert } from 'lucide-react';

const Home = ({ setCurrentPage, setActiveCategory }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState([]);

  // Handle mouse move to calculate parallax offsets
  const handleMouseMove = (e) => {
    const { clientWidth, clientHeight } = e.currentTarget;
    const x = (e.clientX / clientWidth - 0.5) * 24; // Parallax offset [-12, 12] px
    const y = (e.clientY / clientHeight - 0.5) * 24; // Parallax offset [-12, 12] px
    setMousePos({ x, y });
  };

  // Reset offset when mouse leaves container
  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  // Initialize randomized particles for the ember system
  useEffect(() => {
    const generatedParticles = Array.from({ length: 35 }).map((_, i) => {
      const size = Math.random() * 4 + 2; // 2px to 6px
      const color = Math.random() > 0.5 ? '#FF5E00' : '#00E5FF'; // Orange (#FF5E00) or Blue (#00E5FF)
      const left = Math.random() * 100; // 0% to 100%
      const duration = Math.random() * 8 + 6; // 6s to 14s
      const delay = Math.random() * -12; // negative delay to spawn immediately
      const drift = Math.random() * 80 - 40; // horizontal drift offset
      return { id: i, size, color, left, duration, delay, drift };
    });
    setParticles(generatedParticles);
  }, []);

  const handleExploreClick = () => {
    if (setActiveCategory) setActiveCategory('all');
    if (setCurrentPage) setCurrentPage('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      className="relative w-full h-[100vh] overflow-hidden bg-carbon-950 flex flex-col justify-center items-center text-center px-6 select-none cursor-default"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* CSS STYLES FOR ZOOM, EMBER SYSTEM & SMOKE DRIFT */}
      <style>{`
        @keyframes bg-slow-zoom {
          0% { transform: scale(1.05); }
          50% { transform: scale(1.12); }
          100% { transform: scale(1.05); }
        }

        @keyframes smoke-slow-1 {
          0% { transform: translate(-10%, -10%) scale(1) rotate(0deg); opacity: 0.15; }
          50% { transform: translate(15%, 10%) scale(1.4) rotate(180deg); opacity: 0.35; }
          100% { transform: translate(-10%, -10%) scale(1) rotate(360deg); opacity: 0.15; }
        }

        @keyframes smoke-slow-2 {
          0% { transform: translate(15%, 15%) scale(1.3) rotate(360deg); opacity: 0.2; }
          50% { transform: translate(-15%, -10%) scale(0.95) rotate(180deg); opacity: 0.4; }
          100% { transform: translate(15%, 15%) scale(1.3) rotate(0deg); opacity: 0.2; }
        }

        @keyframes float-ember-up {
          0% { transform: translateY(10vh) translateX(0) scale(1); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { transform: translateY(-110vh) translateX(var(--drift-offset, 40px)) scale(0.3); opacity: 0; }
        }

        .animate-slow-zoom {
          animation: bg-slow-zoom 25s infinite ease-in-out;
        }

        .animate-smoke-1 {
          animation: smoke-slow-1 30s infinite ease-in-out;
        }

        .animate-smoke-2 {
          animation: smoke-slow-2 24s infinite ease-in-out;
        }

        .animate-ember-up {
          animation: float-ember-up var(--ember-duration) infinite linear;
          animation-delay: var(--ember-delay);
        }

        .neon-shadow-orange {
          text-shadow: 0 0 10px rgba(255, 94, 0, 0.4), 0 0 30px rgba(255, 94, 0, 0.2);
        }

        .neon-shadow-blue {
          text-shadow: 0 0 10px rgba(0, 229, 255, 0.5), 0 0 30px rgba(0, 229, 255, 0.25);
        }

        .neon-border-glow-button {
          box-shadow: 0 0 15px rgba(255, 94, 0, 0.2), inset 0 0 10px rgba(255, 94, 0, 0.2);
          border-color: rgba(255, 94, 0, 0.4);
        }

        .neon-border-glow-button:hover {
          box-shadow: 0 0 25px rgba(0, 229, 255, 0.5), inset 0 0 15px rgba(0, 229, 255, 0.3);
          border-color: rgba(0, 229, 255, 0.7);
        }
      `}</style>

      {/* BACKGROUND IMAGE LAYER (Slow Zoom & Mouse Parallax) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none animate-slow-zoom"
        style={{
          transform: `scale(1.08) translate(${mousePos.x}px, ${mousePos.y}px)`,
          transition: 'transform 0.3s cubic-bezier(0.1, 0.8, 0.2, 1)',
        }}
      >
        <img
          src="/king_of_power.png"
          alt="Off-road RC Buggy"
          className="w-full h-full object-cover filter brightness-[0.4] saturate-[0.8]"
        />
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/45 to-carbon-950/80"></div>
        <div className="absolute inset-0 bg-radial-gradient(at center, transparent 30%, rgba(5, 7, 11, 0.8) 80%)"></div>
      </div>

      {/* ATMOSPHERIC SMOKE LAYERS (Smooth Drift & Blur) */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {/* Neon Orange Smoke Clouds */}
        <div 
          className="absolute -top-1/4 -left-1/4 w-[70vw] h-[70vw] rounded-full bg-nitro-orange/5 filter blur-[120px] animate-smoke-1"
          style={{ mixBlendMode: 'screen' }}
        ></div>
        
        {/* Neon Blue Smoke Clouds */}
        <div 
          className="absolute -bottom-1/4 -right-1/4 w-[85vw] h-[85vw] rounded-full bg-neon-cyan/5 filter blur-[140px] animate-smoke-2"
          style={{ mixBlendMode: 'screen' }}
        ></div>
      </div>

      {/* FLOATING PARTICLES LAYER (Orange & Blue Ember System) */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute bottom-0 rounded-full animate-ember-up"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 8px ${p.color}, 0 0 16px ${p.color}`,
              '--ember-duration': `${p.duration}s`,
              '--ember-delay': `${p.delay}s`,
              '--drift-offset': `${p.drift}px`,
            }}
          />
        ))}
      </div>

      {/* IMMERSIVE FOREGROUND CONTENT LAYER (Counter-Parallax Offset) */}
      <div 
        className="relative z-30 max-w-4xl mx-auto flex flex-col items-center space-y-8 select-text"
        style={{
          transform: `translate(${-mousePos.x * 0.4}px, ${-mousePos.y * 0.4}px)`,
          transition: 'transform 0.3s cubic-bezier(0.1, 0.8, 0.2, 1)',
        }}
      >
        {/* Neon Accent Tagline */}
        <div className="flex">
          <span className="bg-carbon-900/90 backdrop-blur-md border border-nitro-orange/30 text-white font-extrabold tracking-[0.2em] text-[10px] md:text-xs px-5 py-2.5 rounded-full uppercase flex items-center gap-2 shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-nitro-orange animate-ping"></span>
            <span className="text-nitro-orange">AGILE</span> & THE FURIOUS
          </span>
        </div>

        {/* Large Cinematic Title */}
        <h1 className="text-5xl sm:text-7xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9] flex flex-col uppercase">
          <span className="text-slate-200 text-3xl sm:text-5xl font-black tracking-widest block mb-2 neon-shadow-blue">
            KING OF
          </span>
          <span className="bg-gradient-to-r from-nitro-orange via-nitro-orange to-nitro-yellow bg-clip-text text-transparent font-black neon-shadow-orange">
            POWER
          </span>
          <span className="text-neon-cyan text-4xl sm:text-6xl font-black tracking-[0.1em] mt-2 block neon-shadow-blue">
            RC BUGGIES
          </span>
        </h1>

        {/* Cinematic Description */}
        <p className="text-slate-300 text-sm md:text-lg leading-relaxed max-w-2xl text-center mx-auto tracking-wide backdrop-blur-[2px] py-1 px-4 rounded-lg bg-carbon-950/20">
          Command the ultimate 4WD crawler engine built for maximum jumps and heavy terrain. Parallax precision meets real exhaust aesthetics in a dark, neon-fueled racing design.
        </p>

        {/* Micro Specification Indicators */}
        <div className="flex gap-6 justify-center text-[10px] sm:text-xs font-extrabold text-slate-400">
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4 text-neon-cyan" /> <span>60+ MPH SPEED</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-nitro-orange" /> <span>4WD HEAVY DRIVE</span>
          </div>
        </div>

        {/* Large Explore Button */}
        <div className="pt-4">
          <button
            onClick={handleExploreClick}
            className="neon-border-glow-button px-10 py-5 bg-carbon-900/80 backdrop-blur-md border border-t-2 text-white hover:text-carbon-950 hover:bg-gradient-to-r hover:from-neon-cyan hover:to-neon-blue font-black rounded-2xl text-base md:text-lg uppercase tracking-wider transition-all duration-300 transform active:scale-95 flex items-center gap-3 cursor-pointer group shadow-2xl"
          >
            Explore Collection 
            <ArrowRight className="w-5 h-5 text-nitro-orange group-hover:text-carbon-950 group-hover:translate-x-1.5 transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Decorative Interactive Corner Accents */}
      <div className="absolute top-8 left-8 hidden md:block text-slate-500 font-extrabold text-[9px] uppercase tracking-[0.25em] z-30">
        SYSTEM DEPOT // <span className="text-neon-cyan">CONNECTED</span>
      </div>
      <div className="absolute bottom-8 right-8 hidden md:block text-slate-500 font-extrabold text-[9px] uppercase tracking-[0.25em] z-30">
        MODEL SERIES // <span className="text-nitro-orange">KOP-2026</span>
      </div>
    </div>
  );
};

export default Home;
