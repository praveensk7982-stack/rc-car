import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { ORDERS } from '../../data/adminData';
import { formatPrice } from '../../utils/formatPrice';

const statusColors = {
  delivered: 'text-neon-green bg-neon-green/10 border-neon-green/30',
  shipped: 'text-neon-cyan bg-neon-cyan/10 border-neon-cyan/30',
  processing: 'text-nitro-orange bg-nitro-orange/10 border-nitro-orange/30',
  pending: 'text-slate-300 bg-carbon-800 border-carbon-700',
  cancelled: 'text-nitro-red bg-nitro-red/10 border-nitro-red/30',
};

const AdminOrders = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = ORDERS.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Orders</h1>
        <p className="text-slate-400 text-sm mt-1">Track and manage customer orders</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by order ID or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 pl-11 pr-4 text-sm outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-carbon-850 border border-carbon-700 text-slate-300 rounded-xl py-3 px-4 text-sm font-bold outline-none cursor-pointer"
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="glass-panel rounded-2xl border border-carbon-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-carbon-900 text-xs uppercase text-slate-400 font-bold">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4 hidden md:table-cell">Products</th>
                <th className="px-6 py-4">Items</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-800">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-carbon-850/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-neon-cyan">{order.id}</td>
                  <td className="px-6 py-4">
                    <p className="text-white font-bold">{order.customer}</p>
                    <p className="text-[10px] text-slate-500">{order.email}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-xs hidden md:table-cell max-w-[200px]">
                    {order.products.join(', ')}
                  </td>
                  <td className="px-6 py-4 text-white">{order.items}</td>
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

export default AdminOrders;
