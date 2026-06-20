import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, CheckCircle2, ShieldCheck, Truck, BatteryCharging } from 'lucide-react';

const FAQ_DATA = [
  {
    question: "Do these RC cars come with batteries and chargers?",
    answer: "Most of our models are Ready-to-Run (RTR), which means the vehicle and radio controller are included, but battery requirements vary. Smaller scales (1:24) often include a LiPo battery and USB charger in the box. High-performance brushless models (like the 6S speed monsters) require separate 2S, 3S, or 6S LiPo battery packs and a dedicated balance charger. Check the specifications table on each product's details page."
  },
  {
    question: "What is your warranty policy for crashes?",
    answer: "Our vehicles feature official manufacturer warranties covering defects in materials and craftsmanship (ranging from 1 year to lifetime support). However, high-speed crash damage, water submersion beyond limits, and normal wear-and-tear (worn tires, stripped gears, scratched bodies) are not covered. We stock a full catalog of upgrade parts and replacement alloy suspension sets to help you repair and upgrade your model."
  },
  {
    question: "How long does shipping take and is there trackable support?",
    answer: "Standard shipping takes 3-5 business days across the country, and we offer free shipping on all orders over $150! You will receive a tracking link via email as soon as your package leaves our fulfillment center. We also offer expedited overnight shipping options if you need your buggy before a weekend race."
  },
  {
    question: "Is battery safety important for high-power LiPo packs?",
    answer: "Absolutely. Lithium Polymer (LiPo) batteries deliver incredible power but require care. Always charge them using a compatible balance charger inside a fire-resistant LiPo safety bag. Never leave batteries charging unattended, never overcharge beyond 4.2V per cell, and never store them fully discharged. Store them at a storage voltage of roughly 3.8V per cell in a cool, dry place."
  }
];

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-carbon-950 py-12 px-6 md:px-12 text-left animate-fade-in">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Page Header */}
        <div className="space-y-2 border-b border-carbon-800 pb-6 text-center lg:text-left">
          <span className="text-xs text-neon-cyan font-extrabold uppercase tracking-widest block">Get in touch</span>
          <h1 className="text-3xl md:text-5xl font-black text-white">
            CONTACT <span className="bg-gradient-to-r from-neon-cyan via-neon-green to-neon-blue bg-clip-text text-transparent">NITRO SUPPORT</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl">
            Have questions about battery compatibility, custom upgrades, or order tracking? Drop us a line and our racing specialists will get right back to you.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-carbon-800 flex gap-4 items-start">
            <div className="bg-carbon-850 p-3.5 rounded-xl border border-neon-cyan/20 text-neon-cyan shadow-lg shadow-neon-cyan/5">
              <Mail className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-slate-300 uppercase tracking-wide">Support Email</h3>
              <p className="text-white font-bold text-sm">support@nitrorc.com</p>
              <p className="text-xs text-slate-400">Response within 24 hours</p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-carbon-800 flex gap-4 items-start">
            <div className="bg-carbon-850 p-3.5 rounded-xl border border-neon-green/20 text-neon-green shadow-lg shadow-neon-green/5">
              <Phone className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-slate-300 uppercase tracking-wide">Racing Hotline</h3>
              <p className="text-white font-bold text-sm">+1 (800) 555-RC-RACE</p>
              <p className="text-xs text-slate-400">Mon - Fri • 9 AM - 6 PM EST</p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-carbon-800 flex gap-4 items-start">
            <div className="bg-carbon-850 p-3.5 rounded-xl border border-neon-blue/20 text-neon-blue shadow-lg shadow-neon-blue/5">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-extrabold text-slate-300 uppercase tracking-wide">HQ & Showroom</h3>
              <p className="text-white font-bold text-sm">700 Apex Track Way</p>
              <p className="text-xs text-slate-400">Indianapolis, IN 46204</p>
            </div>
          </div>
        </div>

        {/* Form and FAQ Section split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: FAQ ACCORDION */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs text-neon-green font-extrabold uppercase tracking-widest block">Common Questions</span>
              <h2 className="text-2xl md:text-3xl font-black text-white">
                Frequently Asked <span className="bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent">Queries</span>
              </h2>
            </div>

            <div className="space-y-4">
              {FAQ_DATA.map((faq, idx) => (
                <div 
                  key={idx}
                  className="bg-carbon-900 border border-carbon-800 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-white hover:text-neon-cyan transition-colors"
                  >
                    <span className="text-sm md:text-base flex items-center gap-2.5">
                      <HelpCircle className="w-5 h-5 text-neon-cyan flex-shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-neon-cyan' : ''}`} />
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      openFaq === idx ? 'max-h-60 border-t border-carbon-800/50' : 'max-h-0'
                    }`}
                  >
                    <p className="p-6 text-slate-400 text-xs md:text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick trust badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-carbon-800/60">
              <div className="flex flex-col items-center text-center p-3">
                <Truck className="w-6 h-6 text-neon-cyan mb-2" />
                <span className="text-[10px] font-black text-white uppercase tracking-wider">Free Shipping</span>
                <span className="text-[9px] text-slate-400">On orders over $150</span>
              </div>
              <div className="flex flex-col items-center text-center p-3">
                <ShieldCheck className="w-6 h-6 text-neon-green mb-2" />
                <span className="text-[10px] font-black text-white uppercase tracking-wider">Full Warranty</span>
                <span className="text-[9px] text-slate-400">Official vendor support</span>
              </div>
              <div className="flex flex-col items-center text-center p-3">
                <BatteryCharging className="w-6 h-6 text-neon-purple mb-2" />
                <span className="text-[10px] font-black text-white uppercase tracking-wider">Safety Advice</span>
                <span className="text-[9px] text-slate-400">LiPo care guidelines</span>
              </div>
            </div>
          </div>

          {/* RIGHT: CONTACT FORM */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-8 rounded-3xl border border-carbon-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan opacity-[0.03] rounded-full blur-2xl"></div>
              
              <h3 className="text-xl font-extrabold text-white mb-6 text-left">
                Send a Message
              </h3>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-neon-green/10 border border-neon-green/30 rounded-xl text-neon-green text-xs font-bold flex items-center gap-2.5 animate-pulse-glow">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Your message has been dispatched successfully! Our team will contact you shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wide block">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Alex Mercer"
                      className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/20 text-white rounded-xl py-2.5 px-4 text-sm outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wide block">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="alex@example.com"
                      className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/20 text-white rounded-xl py-2.5 px-4 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide block">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Battery compatibility query / Custom upgrades"
                    className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/20 text-white rounded-xl py-2.5 px-4 text-sm outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide block">Message Content</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="How can our technicians help with your RC build setup?"
                    className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/20 text-white rounded-xl py-3 px-4 text-sm outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-neon-cyan to-neon-blue disabled:opacity-50 text-carbon-950 font-black rounded-xl shadow-lg hover:shadow-neon-cyan/20 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-5 h-5 border-2 border-carbon-950 border-t-transparent rounded-full animate-spin"></span>
                      Dispatching Message...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
