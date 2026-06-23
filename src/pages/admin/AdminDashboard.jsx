import React from 'react';
import { DollarSign, ShoppingBag, Users, Package, TrendingUp, TrendingDown } from 'lucide-react';
import { DASHBOARD_STATS, ORDERS } from '../../data/adminData';
import { formatPrice } from '../../utils/formatPrice';

const StatCard = ({ icon: Icon, label, value, change, color }) => {
  const isPositive = change >= 0;
  return (
    <div className="glass-panel p-6 rounded-2xl border border-carbon-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-xl bg-${color}/10 border border-${color}/20`}>
          <Icon className={`w-5 h-5 text-${color}`} style={{ color: color === 'neon-green' ? '#00FF66' : color === 'neon-cyan' ? '#00E5FF' : color === 'nitro-orange' ? '#FF5E00' : '#BD00FF' }} />
        </div>
        <span className={`flex items-center gap-0.5 text-xs font-bold ${isPositive ? 'text-neon-green' : 'text-nitro-red'}`}>
          {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {Math.abs(change)}%
        </span>
      </div>
      <div>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-black text-white mt-1">{value}</p>
      </div>
    </div>
  );
};

const statusColors = {
  delivered: 'text-neon-green bg-neon-green/10 border-neon-green/30',
  shipped: 'text-neon-cyan bg-neon-cyan/10 border-neon-cyan/30',
  processing: 'text-nitro-orange bg-nitro-orange/10 border-nitro-orange/30',
  pending: 'text-slate-300 bg-carbon-800 border-carbon-700',
  cancelled: 'text-nitro-red bg-nitro-red/10 border-nitro-red/30',
};

const AdminDashboard = () => {
  const recentOrders = ORDERS.slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Overview of your Nitro RC store performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={DollarSign}
          label="Total Revenue"
          value={formatPrice(DASHBOARD_STATS.totalRevenue)}
          change={DASHBOARD_STATS.revenueChange}
          color="neon-green"
        />
        <StatCard
          icon={ShoppingBag}
          label="Total Orders"
          value={DASHBOARD_STATS.totalOrders}
          change={DASHBOARD_STATS.ordersChange}
          color="neon-cyan"
        />
        <StatCard
          icon={Users}
          label="Customers"
          value={DASHBOARD_STATS.totalCustomers}
          change={DASHBOARD_STATS.customersChange}
          color="nitro-orange"
        />
        <StatCard
          icon={Package}
          label="Products"
          value={DASHBOARD_STATS.totalProducts}
          change={DASHBOARD_STATS.productsChange}
          color="neon-purple"
        />
      </div>

      <div className="glass-panel rounded-2xl border border-carbon-800 overflow-hidden">
        <div className="p-6 border-b border-carbon-800">
          <h2 className="text-lg font-extrabold text-white">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-carbon-900 text-xs uppercase text-slate-400 font-bold">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4 hidden md:table-cell">Date</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-800">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-carbon-850/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-neon-cyan">{order.id}</td>
                  <td className="px-6 py-4 text-white">{order.customer}</td>
                  <td className="px-6 py-4 text-slate-400 hidden md:table-cell">{order.date}</td>
                  <td className="px-6 py-4 font-bold text-white">{formatPrice(order.total)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-md border ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
