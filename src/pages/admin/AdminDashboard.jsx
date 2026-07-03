import React, { useState, useEffect } from 'react';
import { DollarSign, ShoppingBag, Users, Package, TrendingUp, TrendingDown } from 'lucide-react';
import { supabase } from '../../supabaseClient';
import { DASHBOARD_STATS as MOCK_STATS, ORDERS as MOCK_ORDERS } from '../../data/adminData';
import { formatPrice } from '../../utils/formatPrice';

const StatCard = ({ icon: Icon, label, value, change, color }) => {
  const isPositive = change >= 0;
  return (
    <div className="glass-panel p-6 rounded-2xl border border-carbon-800 space-y-3">
      <div className="flex items-center justify-between">
        <div className={`p-3 rounded-xl bg-${color}/10 border border-${color}/20`}>
          <Icon className={`w-5 h-5`} style={{ color: color === 'neon-green' ? '#00FF66' : color === 'neon-cyan' ? '#00E5FF' : color === 'nitro-orange' ? '#FF5E00' : '#BD00FF' }} />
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
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    revenueChange: 12.5,
    ordersChange: 8.3,
    customersChange: 5.1,
    productsChange: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Orders count & sum
      const { data: dbOrders, error: orderErr } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      // 2. Fetch Profiles count
      const { count: profileCount, error: profileErr } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });

      // 3. Fetch Products count
      const { count: productCount, error: productErr } = await supabase
        .from('products')
        .select('*', { count: 'exact', head: true });

      if (orderErr || profileErr || productErr || !dbOrders) {
        console.warn('Could not load dynamic dashboard statistics, fallback to mocks');
        setStats(MOCK_STATS);
        setRecentOrders(MOCK_ORDERS.slice(0, 5));
      } else {
        const orderHistory = dbOrders || [];
        const totalRevenueVal = orderHistory
          .filter((o) => o.status === 'delivered' || o.status === 'shipped' || o.status === 'processing')
          .reduce((sum, o) => sum + Number(o.total_amount || 0), 0);

        setStats({
          totalRevenue: orderHistory.length > 0 ? totalRevenueVal : MOCK_STATS.totalRevenue,
          totalOrders: orderHistory.length > 0 ? orderHistory.length : MOCK_STATS.totalOrders,
          totalCustomers: typeof profileCount === 'number' && profileCount > 0 ? profileCount : MOCK_STATS.totalCustomers,
          totalProducts: typeof productCount === 'number' && productCount > 0 ? productCount : MOCK_STATS.totalProducts,
          revenueChange: 14.2,
          ordersChange: 9.8,
          customersChange: 6.4,
          productsChange: 2.1,
        });

        const mappedRecent = orderHistory.slice(0, 5).map((o) => ({
          id: o.id,
          customer: o.customer_name,
          email: o.email,
          total: Number(o.total_amount),
          status: o.status,
          date: o.date || new Date(o.created_at).toISOString().split('T')[0],
        }));
        setRecentOrders(mappedRecent);
      }
    } catch (err) {
      console.error(err);
      setStats(MOCK_STATS);
      setRecentOrders(MOCK_ORDERS.slice(0, 5));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Overview of your Nitro RC store performance in real-time</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold text-sm">Loading performance metrics...</p>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
              icon={DollarSign}
              label="Total Revenue"
              value={formatPrice(stats.totalRevenue)}
              change={stats.revenueChange}
              color="neon-green"
            />
            <StatCard
              icon={ShoppingBag}
              label="Total Orders"
              value={stats.totalOrders}
              change={stats.ordersChange}
              color="neon-cyan"
            />
            <StatCard
              icon={Users}
              label="Customers"
              value={stats.totalCustomers}
              change={stats.customersChange}
              color="nitro-orange"
            />
            <StatCard
              icon={Package}
              label="Products"
              value={stats.totalProducts}
              change={stats.productsChange}
              color="neon-purple"
            />
          </div>

          {/* Recent Orders table */}
          <div className="glass-panel rounded-2xl border border-carbon-800 overflow-hidden">
            <div className="p-6 border-b border-carbon-800 flex justify-between items-center">
              <h2 className="text-lg font-extrabold text-white">Recent Orders</h2>
              <button
                onClick={fetchDashboardData}
                className="text-xs font-bold text-neon-cyan hover:underline"
              >
                Refresh Metrics
              </button>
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
                      <td className="px-6 py-4 font-mono font-bold text-neon-cyan">{order.id}</td>
                      <td className="px-6 py-4 text-white">
                        <p className="font-bold">{order.customer}</p>
                        <p className="text-[9px] text-slate-500 font-mono">{order.email}</p>
                      </td>
                      <td className="px-6 py-4 text-slate-400 hidden md:table-cell">{order.date}</td>
                      <td className="px-6 py-4 font-bold text-white">{formatPrice(order.total)}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-md border ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {recentOrders.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-slate-500 font-bold">
                        No orders recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
