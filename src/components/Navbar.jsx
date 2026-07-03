import React, { useState } from 'react';
import { useNavigate, useLocation, useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Heart, Search, Menu, X, User, ShieldCheck, LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { cartCount, wishlistCount } = useCart();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const searchQuery = searchParams.get('q') || '';
  const activeCategory = searchParams.get('category') || 'all';

  const navLinks = [
    { name: 'Home', path: '/', cat: 'all' },
    { name: 'Drift Kings', path: '/collection', cat: 'drift' },
    { name: 'Crawlers', path: '/collection', cat: 'crawler' },
    { name: 'Offers', path: '/collection', cat: 'basher' },
    { name: 'Car Parts', path: '/collection', cat: 'upgrades' },
    { name: 'Custom Build', path: '/custom-build', cat: 'all' },
    { name: 'Contact', path: '/contact', cat: 'all' },
  ];

  const handleSearchChange = (value) => {
    if (location.pathname === '/collection') {
      const params = new URLSearchParams(searchParams);
      if (value) {
        params.set('q', value);
      } else {
        params.delete('q');
      }
      setSearchParams(params);
    } else {
      navigate(value ? `/collection?q=${encodeURIComponent(value)}` : '/collection');
    }
  };

  const handleNavClick = (link) => {
    if (link.path === '/collection') {
      navigate(`/collection?category=${link.cat}`);
    } else {
      navigate(link.path);
    }
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLinkActive = (link) => {
    if (link.path === '/collection') {
      return location.pathname === '/collection' && activeCategory === link.cat;
    }
    return location.pathname === link.path;
  };

  const handleCartClick = () => {
    navigate('/cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      <div className="bg-gradient-to-r from-nitro-red via-nitro-orange to-nitro-yellow text-carbon-950 text-xs md:text-sm font-extrabold py-2 px-4 text-center tracking-wider uppercase select-none flex items-center justify-center gap-2">
        <span className="inline-block animate-pulse">⚡</span>
        <span>Flash Sale Active: Use Code <strong className="underline">NITRO20</strong> for 20% Off!</span>
        <span className="inline-block animate-pulse">⚡</span>
      </div>

      <nav className="glass-panel py-4 px-6 md:px-12 flex items-center justify-between shadow-2xl">
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 group select-none">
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
        </Link>

        <div className="hidden lg:flex items-center relative w-1/3 group">
          <input
            type="text"
            placeholder="Search hyper buggies, mini crawlers, motors..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full bg-carbon-850 border border-carbon-700 hover:border-carbon-600 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan/30 text-white rounded-full py-2.5 pl-5 pr-12 text-sm outline-none transition-all duration-300 shadow-inner"
          />
          <Search className="absolute right-4 text-slate-400 group-focus-within:text-neon-cyan transition-colors cursor-pointer w-5 h-5" />
          {searchQuery && (
            <button
              onClick={() => handleSearchChange('')}
              className="absolute right-11 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        <div className="hidden md:flex items-center gap-6 font-medium text-sm">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link)}
              className={`hover:text-white hover:neon-text-cyan relative py-2 transition-all duration-200 group ${
                isLinkActive(link) ? 'text-neon-cyan font-bold' : 'text-slate-300'
              }`}
            >
              {link.name}
              <span className={`absolute bottom-0 left-0 h-0.5 bg-neon-cyan transition-all duration-300 ${
                isLinkActive(link) ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              navigate('/wishlist');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`relative p-2 transition-all transform hover:scale-110 active:scale-95 ${
              location.pathname === '/wishlist' ? 'text-nitro-red' : 'text-slate-300 hover:text-nitro-red'
            }`}
            title="Wishlist"
          >
            <Heart className={`w-6 h-6 ${wishlistCount > 0 ? 'fill-nitro-red text-nitro-red' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-nitro-red text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-carbon-900 animate-pulse">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={handleCartClick}
            className="relative p-2.5 bg-carbon-800 border border-carbon-700 hover:border-neon-green text-slate-300 hover:text-neon-green rounded-full transition-all transform hover:scale-110 active:scale-95 shadow-md flex items-center"
            title="Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-neon-green text-carbon-950 text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-carbon-900 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            to="/admin/login"
            className="hidden sm:flex p-2 text-slate-300 hover:text-neon-cyan transition-all transform hover:scale-110"
            title="Admin Panel"
          >
            <ShieldCheck className="w-6 h-6" />
          </Link>

          <div className="relative hidden sm:block">
            <button
              onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
              className="flex items-center gap-2 p-2 text-slate-300 hover:text-neon-cyan transition-all transform hover:scale-110 outline-none"
              title="User Account"
            >
              <User className="w-6 h-6" />
              {user && (
                <span className="text-xs font-bold text-slate-200 max-w-[100px] truncate">
                  {user.user_metadata?.name || 'Racer'}
                </span>
              )}
            </button>
            {isUserDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-carbon-900 border border-carbon-800 shadow-2xl p-2 flex flex-col gap-1 z-50 animate-fade-in text-left">
                {user ? (
                  <>
                    <div className="px-4 py-2 border-b border-carbon-800 mb-1">
                      <p className="text-[10px] text-slate-500 font-bold uppercase">Logged in as</p>
                      <p className="text-xs font-black text-white truncate">
                        {user.user_metadata?.name || 'Racer'}
                      </p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-carbon-850 transition-all"
                    >
                      <User className="w-4 h-4 text-neon-cyan" />
                      Profile
                    </Link>
                    <button
                      onClick={async () => {
                        setIsUserDropdownOpen(false);
                        await logout();
                        navigate('/');
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-bold text-nitro-red hover:bg-nitro-red/10 transition-all text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Log Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-carbon-850 transition-all"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 hover:opacity-90 transition-all text-center justify-center"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-carbon-800 animate-fade-in py-4 px-6 absolute top-full left-0 w-full shadow-2xl flex flex-col gap-4">
          <div className="flex items-center relative w-full mt-2">
            <input
              type="text"
              placeholder="Search RC cars..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full bg-carbon-850 border border-carbon-700 text-white rounded-full py-2 pl-4 pr-10 text-sm outline-none"
            />
            <Search className="absolute right-3.5 text-slate-400 w-4 h-4" />
          </div>

          <div className="flex flex-col gap-3 font-semibold text-base py-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className={`hover:text-neon-cyan py-2 border-b border-carbon-800 transition-colors text-left ${
                  isLinkActive(link) ? 'text-neon-cyan font-bold' : 'text-slate-300'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => {
                navigate('/wishlist');
                setIsMobileMenuOpen(false);
              }}
              className="hover:text-nitro-red py-2 border-b border-carbon-800 transition-colors text-left text-slate-300 flex items-center gap-2"
            >
              <Heart className="w-4 h-4" /> Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
            </button>

            {user ? (
              <div className="border-t border-carbon-800 pt-3 mt-1 flex flex-col gap-2">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Driver Account</span>
                <Link
                  to="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-left text-slate-300 hover:text-white py-2 text-sm font-bold flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-neon-cyan" /> Profile ({user.user_metadata?.name || 'Racer'})
                </Link>
                <button
                  onClick={async () => {
                    setIsMobileMenuOpen(false);
                    await logout();
                    navigate('/');
                  }}
                  className="text-left text-nitro-red hover:bg-nitro-red/10 py-2 border-b border-carbon-800 transition-colors text-sm font-bold flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Log Out
                </button>
              </div>
            ) : (
              <div className="border-t border-carbon-800 pt-4 mt-2 flex flex-col gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 bg-carbon-800 hover:bg-carbon-700 text-white rounded-xl text-center text-sm font-bold transition-all"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full py-3 bg-carbon-800 hover:bg-carbon-700 text-white rounded-xl text-center text-sm font-bold transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 border-t border-carbon-800 pt-4">
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-neon-green" /> Official Warranty Included</span>
            <button className="underline cursor-pointer hover:text-white" onClick={() => navigate('/contact')}>Track Order</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
