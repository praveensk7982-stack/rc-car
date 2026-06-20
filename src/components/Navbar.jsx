import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Heart, Search, Menu, X, User, ShieldCheck } from 'lucide-react';

const Navbar = ({ searchQuery, setSearchQuery, activeCategory, setActiveCategory, currentPage, setCurrentPage }) => {
  const { setIsCartOpen, cartCount, wishlist } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', cat: 'all', page: 'home' },
    { name: 'Drift Kings', href: '#products', cat: 'drift', page: 'collection' },
    { name: 'Crawlers', href: '#products', cat: 'crawler', page: 'collection' },
    { name: 'Offers', href: '#products', cat: 'basher', page: 'collection' },
    { name: 'Car Parts', href: '#products', cat: 'upgrades', page: 'collection' },
    { name: 'Contact', href: '#contact', cat: 'all', page: 'contact' }
  ];

  const handleNavClick = (link) => {
    if (setActiveCategory) setActiveCategory(link.cat);
    if (setCurrentPage) setCurrentPage(link.page);
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (setCurrentPage) setCurrentPage('home');
    if (setActiveCategory) setActiveCategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCartClick = () => {
    if (setCurrentPage) {
      setCurrentPage('cart');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsCartOpen(true);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Promo Ticker Banner */}
      <div className="bg-gradient-to-r from-nitro-red via-nitro-orange to-nitro-yellow text-carbon-950 text-xs md:text-sm font-extrabold py-2 px-4 text-center tracking-wider uppercase select-none flex items-center justify-center gap-2">
        <span className="inline-block animate-pulse">⚡</span>
        <span>Flash Sale Active: Use Code <strong className="underline">NITRO20</strong> for 20% Off!</span>
        <span className="inline-block animate-pulse">⚡</span>
      </div>

      {/* Main Glassmorphic Header */}
      <nav className="glass-panel py-4 px-6 md:px-12 flex items-center justify-between shadow-2xl">
        {/* Logo */}
        <a href="#home" onClick={handleLogoClick} className="flex items-center gap-2 group select-none">
          <span className="bg-gradient-to-r from-nitro-red to-nitro-orange p-2 rounded-lg text-white font-black tracking-tighter text-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all">
            N
          </span>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-black tracking-wider text-white flex items-center gap-1">
              NITRO<span className="text-neon-green neon-text-green font-bold">RC</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-slate-400 font-semibold leading-tight">
              High Performance Cars
            </span>
          </div>
        </a>

        {/* Desktop Search Bar */}
        <div className="hidden lg:flex items-center relative w-1/3 group">
          <input
            type="text"
            placeholder="Search hyper buggies, mini crawlers, motors..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (setCurrentPage && currentPage !== 'collection') {
                setCurrentPage('collection');
              }
            }}
            className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 text-white rounded-full py-2.5 pl-5 pr-12 text-sm outline-none transition-all duration-300 shadow-inner"
          />
          <Search className="absolute right-4 text-slate-400 group-focus-within:text-neon-cyan transition-colors cursor-pointer w-5 h-5" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-11 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 font-medium text-sm">
          {navLinks.map((link) => {
            const isActive = link.page === 'collection'
              ? (currentPage === 'collection' && activeCategory === link.cat)
              : (currentPage === link.page);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className={`hover:text-white hover:neon-text-cyan relative py-2 transition-all duration-200 group ${
                  isActive ? 'text-neon-cyan font-bold' : 'text-slate-300'
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-neon-cyan transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </a>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Wishlist Button */}
          <button 
            onClick={() => {
              if (setCurrentPage) {
                setCurrentPage('collection');
                if (setActiveCategory) setActiveCategory('all');
              }
            }}
            className="relative p-2 text-slate-300 hover:text-nitro-red transition-all transform hover:scale-110 active:scale-95"
            title="View Wishlist products in Catalog"
          >
            <Heart className={`w-6 h-6 ${wishlist.length > 0 ? 'fill-nitro-red text-nitro-red' : ''}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-nitro-red text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-carbon-900 animate-pulse">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={handleCartClick}
            className="relative p-2.5 bg-carbon-800 border border-carbon-700 hover:border-neon-green text-slate-300 hover:text-neon-green rounded-full transition-all transform hover:scale-110 active:scale-95 shadow-md flex items-center"
            title="Open Cart Page"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-neon-green text-carbon-950 text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-carbon-900 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Profile */}
          <button className="hidden sm:flex p-2 text-slate-300 hover:text-neon-cyan transition-all transform hover:scale-110">
            <User className="w-6 h-6" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-carbon-800 animate-fade-in py-4 px-6 absolute top-full left-0 w-full shadow-2xl flex flex-col gap-4">
          {/* Mobile Search */}
          <div className="flex items-center relative w-full mt-2">
            <input
              type="text"
              placeholder="Search RC cars..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (setCurrentPage && currentPage !== 'collection') {
                  setCurrentPage('collection');
                }
              }}
              className="w-full bg-carbon-850 border border-carbon-700 text-white rounded-full py-2 pl-4 pr-10 text-sm outline-none"
            />
            <Search className="absolute right-3.5 text-slate-400 w-4 h-4" />
          </div>

          <div className="flex flex-col gap-3 font-semibold text-base py-2">
            {navLinks.map((link) => {
              const isActive = link.page === 'collection'
                ? (currentPage === 'collection' && activeCategory === link.cat)
                : (currentPage === link.page);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link);
                  }}
                  className={`hover:text-neon-cyan py-2 border-b border-carbon-800 transition-colors ${
                    isActive ? 'text-neon-cyan font-bold' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 border-t border-carbon-800 pt-4">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-neon-green" /> Official Warranty Included</span>
            <span className="underline cursor-pointer hover:text-white" onClick={() => setCurrentPage('contact')}>Track Order</span>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
