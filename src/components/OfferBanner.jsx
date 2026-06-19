import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, Clock } from 'lucide-react';

const OfferBanner = () => {
  const [copied, setCopied] = useState(false);
  
  // Setup countdown timer (12 hours from initial render)
  const [timeLeft, setTimeLeft] = useState({
    hours: 11,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to 12 hours once reached zero to keep the homepage demo alive
          return { hours: 11, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('NITRO20');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500); // Reset after 2.5s
  };

  return (
    <section id="offers" className="py-12 px-6 md:px-12 bg-carbon-950 border-b border-carbon-800">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-carbon-900 via-carbon-850 to-carbon-900 border border-carbon-800 p-8 md:p-12 shadow-2xl">
          
          {/* Neon Radial Lights */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-nitro-red/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-neon-green/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Promo Info */}
            <div className="lg:col-span-6 text-left space-y-4">
              <span className="bg-gradient-to-r from-nitro-red to-nitro-orange text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Limited Time Event
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                Mid-Summer Nitro <br />
                <span className="bg-gradient-to-r from-nitro-red via-nitro-orange to-nitro-yellow bg-clip-text text-transparent">Madness Sale</span>
              </h2>
              <p className="text-slate-300 text-sm md:text-base max-w-md">
                Get an extra 20% off all ready-to-run models, build kits, tires, batteries, and performance brushless motors.
              </p>
            </div>

            {/* Countdown & Action */}
            <div className="lg:col-span-6 flex flex-col md:flex-row items-center justify-around gap-6 lg:border-l lg:border-carbon-800 lg:pl-8">
              
              {/* Countdown Layout */}
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center justify-center md:justify-start gap-1">
                  <Clock className="w-3.5 h-3.5 text-nitro-red" /> Offer Expires In
                </span>
                
                <div className="flex gap-3 text-white font-black select-none">
                  {/* Hours */}
                  <div className="flex flex-col items-center">
                    <span className="bg-carbon-950 px-4 py-3 border border-carbon-800 rounded-2xl text-2xl md:text-3xl shadow-inner min-w-[65px]">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">Hours</span>
                  </div>
                  <span className="text-2xl md:text-3xl self-center text-carbon-700 animate-pulse">:</span>
                  
                  {/* Minutes */}
                  <div className="flex flex-col items-center">
                    <span className="bg-carbon-950 px-4 py-3 border border-carbon-800 rounded-2xl text-2xl md:text-3xl shadow-inner min-w-[65px]">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">Min</span>
                  </div>
                  <span className="text-2xl md:text-3xl self-center text-carbon-700 animate-pulse">:</span>
                  
                  {/* Seconds */}
                  <div className="flex flex-col items-center">
                    <span className="bg-carbon-950 px-4 py-3 border border-carbon-800 rounded-2xl text-2xl md:text-3xl shadow-inner min-w-[65px] text-nitro-red neon-text-red">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">Sec</span>
                  </div>
                </div>
              </div>

              {/* Coupon Copy Button */}
              <div className="bg-carbon-950 border border-carbon-800/80 p-5 rounded-2xl flex flex-col items-center gap-3 w-full max-w-[250px] shadow-lg">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">COUPON CODE</span>
                <span className="text-lg font-black text-white tracking-widest bg-carbon-900 border border-carbon-800 px-4 py-1.5 rounded-lg select-all">
                  NITRO20
                </span>
                
                <button
                  onClick={handleCopyCode}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    copied 
                      ? 'bg-neon-green text-carbon-950 font-black shadow-md' 
                      : 'bg-carbon-800 text-white hover:bg-carbon-700 border border-carbon-700'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" /> Code Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Claim Code
                    </>
                  )}
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default OfferBanner;
