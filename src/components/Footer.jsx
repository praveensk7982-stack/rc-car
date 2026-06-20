import React from 'react';
import { Facebook, Instagram, Youtube, ShieldCheck, HelpCircle } from 'lucide-react';

const Footer = ({ setCurrentPage, setActiveCategory }) => {
  const handleCategoryClick = (e, catId) => {
    e.preventDefault();
    if (setActiveCategory && setCurrentPage) {
      setActiveCategory(catId);
      setCurrentPage('collection');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePageClick = (e, pageId) => {
    e.preventDefault();
    if (setCurrentPage) {
      setCurrentPage(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-carbon-950 text-slate-400 text-xs md:text-sm py-16 px-6 md:px-12 border-t border-carbon-850">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Middle Section: Footer Links Directory */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left">
          {/* Shop */}
          <div className="space-y-4">
            <h4 className="text-xs text-white font-extrabold uppercase tracking-widest">Shop Categories</h4>
            <ul className="space-y-2.5">
              <li><a href="#products" onClick={(e) => handleCategoryClick(e, 'drift')} className="hover:text-neon-cyan transition-colors">Pro Drifters</a></li>
              <li><a href="#products" onClick={(e) => handleCategoryClick(e, 'crawler')} className="hover:text-neon-cyan transition-colors">Mini Crawlers</a></li>
              <li><a href="#products" onClick={(e) => handleCategoryClick(e, 'basher')} className="hover:text-neon-cyan transition-colors">Monster Bashers</a></li>
              <li><a href="#products" onClick={(e) => handleCategoryClick(e, 'nitro')} className="hover:text-neon-cyan transition-colors">Nitro Gas Engines</a></li>
              <li><a href="#products" onClick={(e) => handleCategoryClick(e, 'upgrades')} className="hover:text-neon-cyan transition-colors">Parts & Upgrades</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-xs text-white font-extrabold uppercase tracking-widest">Support & Help</h4>
            <ul className="space-y-2.5">
              <li><a href="#contact" onClick={(e) => handlePageClick(e, 'contact')} className="hover:text-neon-cyan transition-colors">Contact Support</a></li>
              <li><a href="#contact" onClick={(e) => handlePageClick(e, 'contact')} className="hover:text-neon-cyan transition-colors">Track Your Order</a></li>
              <li><a href="#contact" onClick={(e) => handlePageClick(e, 'contact')} className="hover:text-neon-cyan transition-colors">Warranty & Repairs</a></li>
              <li><a href="#products" onClick={(e) => handleCategoryClick(e, 'upgrades')} className="hover:text-neon-cyan transition-colors">Parts Finder Directory</a></li>
              <li><a href="#contact" onClick={(e) => handlePageClick(e, 'contact')} className="hover:text-neon-cyan transition-colors">Shipping & Returns</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-xs text-white font-extrabold uppercase tracking-widest">About Nitro RC</h4>
            <ul className="space-y-2.5">
              <li><a href="#home" onClick={(e) => handlePageClick(e, 'home')} className="hover:text-neon-cyan transition-colors">Our Story</a></li>
              <li><a href="#contact" onClick={(e) => handlePageClick(e, 'contact')} className="hover:text-neon-cyan transition-colors">Retail Locations</a></li>
              <li><a href="#contact" onClick={(e) => handlePageClick(e, 'contact')} className="hover:text-neon-cyan transition-colors">Careers (Join Us)</a></li>
              <li><a href="#home" onClick={(e) => handlePageClick(e, 'home')} className="hover:text-neon-cyan transition-colors">Hobbyist Blog</a></li>
              <li><a href="#home" onClick={(e) => handlePageClick(e, 'home')} className="hover:text-neon-cyan transition-colors">Local Track Events</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xs text-white font-extrabold uppercase tracking-widest">Hobby HQ Office</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="font-bold text-white">Nitro RC Industries Inc.</li>
              <li>700 Apex Track Way</li>
              <li>Indianapolis, IN 46204</li>
              <li className="pt-2">Phone: <a href="tel:18005557223" className="hover:text-neon-cyan">1-800-555-RC-RACE</a></li>
              <li>Email: <a href="mailto:support@nitrorc.com" className="hover:text-neon-cyan">support@nitrorc.com</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Socials, Guarantees & Payments */}
        <div className="border-t border-carbon-850 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start space-y-1">
            <div className="text-sm font-black text-white tracking-widest">NITRO<span className="text-neon-cyan">RC</span></div>
            <p className="text-[10px] text-slate-500">© 2026 Nitro RC Industries. All rights reserved.</p>
          </div>

          {/* Core assurances */}
          <div className="flex gap-4 text-[10px] text-slate-500">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-neon-green" /> 100% Authorized Products</span>
            <span className="flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5 text-neon-cyan" /> 24/7 Expert Setup Hotline</span>
          </div>

          {/* Social media connections */}
          <div className="flex items-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-carbon-900 border border-carbon-800 hover:border-slate-500 hover:text-white rounded-lg transition-all" title="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-carbon-900 border border-carbon-800 hover:border-slate-500 hover:text-white rounded-lg transition-all" title="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-carbon-900 border border-carbon-800 hover:border-slate-500 hover:text-white rounded-lg transition-all" title="YouTube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
