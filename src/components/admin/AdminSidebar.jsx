import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  MessageSquare,
  LogOut,
  ChevronLeft,
  Menu,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/products', icon: Package, label: 'Products' },
  { to: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { to: '/admin/customers', icon: Users, label: 'Customers' },
  { to: '/admin/reviews', icon: MessageSquare, label: 'Reviews' },
];

const AdminSidebar = ({ isOpen, onClose }) => {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const sidebarContent = (
    <>
      <div className="p-6 border-b border-carbon-800">
        <div className="flex items-center gap-2">
          <span className="bg-gradient-to-r from-nitro-red to-nitro-orange p-2 rounded-lg text-white font-black text-lg">
            N
          </span>
          <div>
            <span className="text-lg font-black text-white">
              NITRO<span className="text-neon-green">RC</span>
            </span>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="flex-grow p-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-neon-cyan/20 to-neon-blue/10 text-neon-cyan border border-neon-cyan/30'
                  : 'text-slate-400 hover:text-white hover:bg-carbon-850'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-carbon-800 space-y-2">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-400 hover:text-white hover:bg-carbon-850 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Store
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-nitro-red hover:bg-nitro-red/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-carbon-900 border-r border-carbon-800 min-h-screen fixed left-0 top-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-carbon-950/80 backdrop-blur-sm" onClick={onClose} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-carbon-900 border-r border-carbon-800 flex flex-col animate-slide-left">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export const AdminMobileHeader = ({ onMenuOpen }) => (
  <div className="lg:hidden flex items-center justify-between p-4 bg-carbon-900 border-b border-carbon-800 sticky top-0 z-20">
    <button onClick={onMenuOpen} className="p-2 text-slate-400 hover:text-white">
      <Menu className="w-6 h-6" />
    </button>
    <span className="text-sm font-black text-white">
      NITRO<span className="text-neon-green">RC</span> Admin
    </span>
    <div className="w-10" />
  </div>
);

export default AdminSidebar;
