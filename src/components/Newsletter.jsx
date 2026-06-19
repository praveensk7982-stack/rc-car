import React, { useState } from 'react';
import { Mail, Send, Check, Sparkles, Trophy, Zap } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (emailStr) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(emailStr);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubscribed(true);
    setEmail('');
  };

  return (
    <section id="newsletter" className="py-20 px-6 md:px-12 bg-carbon-900 border-b border-carbon-850 relative overflow-hidden">
      {/* Decorative Racing Grids / Carbon Patterns */}
      <div className="absolute inset-0 carbon-pattern opacity-10 pointer-events-none"></div>
      
      {/* Neon glowing tracks */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] bg-neon-green/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Speed Lines graphic accent */}
      <div className="absolute left-0 right-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-40"></div>
      <div className="absolute left-0 right-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-neon-green to-transparent opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="bg-carbon-950/80 backdrop-blur-xl border border-carbon-800 rounded-3xl p-8 md:p-14 shadow-2xl relative glowing-card overflow-hidden">
          
          {/* Carbon Fiber corner accents */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-carbon-800 rotate-45 opacity-50 border border-carbon-700"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="flex">
                <span className="bg-carbon-850 border border-carbon-750 text-neon-cyan text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-md">
                  <Trophy className="w-3.5 h-3.5" /> VIP PIT PASS
                </span>
              </div>
              
              <h2 className="text-3xl md:text-5.5xl font-black text-white uppercase tracking-tight leading-none font-sans">
                Join the <br />
                <span className="bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-green bg-clip-text text-transparent">
                  Ultimate Pit Crew
                </span>
              </h2>
              
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
                Get high-octane deals delivered straight to your inbox. Subscribe to receive 
                <strong className="text-white"> exclusive VIP discounts</strong>, first access to new scale drops, 
                and professional building & tuning manuals.
              </p>

              {/* Core Perks checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs md:text-sm text-slate-400 font-bold">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-neon-cyan/10 rounded-md border border-neon-cyan/20">
                    <Zap className="w-3.5 h-3.5 text-neon-cyan" />
                  </div>
                  <span>10% Welcome Discount</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-neon-green/10 rounded-md border border-neon-green/20">
                    <Sparkles className="w-3.5 h-3.5 text-neon-green" />
                  </div>
                  <span>Limited Drop Alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-neon-cyan/10 rounded-md border border-neon-cyan/20">
                    <Trophy className="w-3.5 h-3.5 text-neon-cyan" />
                  </div>
                  <span>Local Race Event Passes</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-neon-green/10 rounded-md border border-neon-green/20">
                    <Mail className="w-3.5 h-3.5 text-neon-green" />
                  </div>
                  <span>Pro Tuning & Setup Guides</span>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-carbon-900 border border-carbon-800 p-6 md:p-8 rounded-2xl shadow-xl space-y-4 text-left">
                <h3 className="text-base md:text-lg font-extrabold text-white flex items-center gap-2 uppercase tracking-wide">
                  <Mail className="w-5 h-5 text-neon-cyan" /> Secure Your Pass
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  No spam, cancel anytime. We treat your email address with maximum security.
                </p>

                {subscribed ? (
                  <div className="bg-neon-green/10 border border-neon-green/30 text-neon-green p-6 rounded-xl text-left space-y-3 animate-scale-up">
                    <div className="flex items-center gap-2 font-black text-sm uppercase">
                      <Check className="w-5 h-5" /> Subscribed successfully!
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Welcome to the Nitro RC Pit Crew! We've sent a 10% coupon code and your VIP welcome pack to your email. Check your inbox!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        className={`w-full bg-carbon-950 border ${
                          error ? 'border-nitro-red focus:border-nitro-red' : 'border-carbon-700 focus:border-neon-cyan'
                        } text-white text-sm rounded-xl pl-4 pr-10 py-3.5 outline-none transition-all`}
                      />
                      <Mail className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>

                    {error && (
                      <p className="text-nitro-red text-left text-xs font-bold animate-fade-in pl-1">
                        ⚠️ {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 font-black rounded-xl text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group shadow-lg cursor-pointer"
                    >
                      Access Welcome Kit 
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </form>
                )}

                <div className="text-[10px] text-slate-500 text-left pt-2 border-t border-carbon-800">
                  By clicking, you agree to receive promotional updates. Terms of Service & Privacy Policy apply.
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Newsletter;
