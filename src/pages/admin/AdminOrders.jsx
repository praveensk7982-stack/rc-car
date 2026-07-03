import React, { useState, useEffect } from 'react';
import { Search, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import { supabase } from '../../supabaseClient';
import { ORDERS as MOCK_ORDERS } from '../../data/adminData';
import { formatPrice } from '../../utils/formatPrice';

const statusColors = {
  delivered: 'text-neon-green bg-neon-green/10 border-neon-green/30',
  shipped: 'text-neon-cyan bg-neon-cyan/10 border-neon-cyan/30',
  processing: 'text-nitro-orange bg-nitro-orange/10 border-nitro-orange/30',
  pending: 'text-slate-300 bg-carbon-800 border-carbon-700',
  cancelled: 'text-nitro-red bg-nitro-red/10 border-nitro-red/30',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Delete Confirm Modal
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: '' });

  // Fetch Orders
  const loadOrders = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data) {
        console.warn('Could not fetch orders from Supabase, using mock orders:', error);
        setOrders(MOCK_ORDERS);
      } else {
        // Map database response to frontend properties
        const mappedOrders = data.map((o) => ({
          id: o.id,
          customer: o.customer_name,
          email: o.email,
          items: o.items_count,
          total: Number(o.total_amount),
          status: o.status,
          date: o.date || new Date(o.created_at).toISOString().split('T')[0],
          products: [], // Loaded if order items exist
        }));
        setOrders(mappedOrders);
      }
    } catch (err) {
      console.error(err);
      setOrders(MOCK_ORDERS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Update Status
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      // Update UI state immediately
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error('Failed to update status in Supabase:', err);
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
    }
  };

  // Delete Order
  const handleDeleteOrder = async (id) => {
    try {
      const { error } = await supabase.from('orders').delete().eq('id', id);
      if (error) throw error;

      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (err) {
      console.error('Failed to delete order from Supabase:', err);
      setOrders((prev) => prev.filter((o) => o.id !== id));
    }
    setDeleteConfirm({ open: false, id: '' });
  };

  const filtered = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Orders</h1>
        <p className="text-slate-400 text-sm mt-1">Track and manage customer orders and fulfillment statuses</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by order ID, email, or customer name..."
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

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold text-sm">Syncing orders with Supabase...</p>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl border border-carbon-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-carbon-900 text-xs uppercase text-slate-400 font-bold">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer Details</th>
                  <th className="px-6 py-4 hidden md:table-cell">Date</th>
                  <th className="px-6 py-4">Qty</th>
                  <th className="px-6 py-4">Total Price</th>
                  <th className="px-6 py-4">Fulfillment</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-carbon-800">
                {filtered.map((order) => (
                  <tr key={order.id} className="hover:bg-carbon-850/50 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-neon-cyan">{order.id}</td>
                    <td className="px-6 py-4">
                      <p className="text-white font-bold">{order.customer}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{order.email}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-xs hidden md:table-cell">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">{order.items} items</td>
                    <td className="px-6 py-4 font-bold text-white">{formatPrice(order.total)}</td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        className={`text-[10px] font-black uppercase px-2 py-1 rounded-md border bg-carbon-900 cursor-pointer outline-none transition-all ${
                          statusColors[order.status]
                        }`}
                      >
                        <option value="pending" className="bg-carbon-900 text-slate-300 font-bold">Pending</option>
                        <option value="processing" className="bg-carbon-900 text-nitro-orange font-bold">Processing</option>
                        <option value="shipped" className="bg-carbon-900 text-neon-cyan font-bold">Shipped</option>
                        <option value="delivered" className="bg-carbon-900 text-neon-green font-bold">Delivered</option>
                        <option value="cancelled" className="bg-carbon-900 text-nitro-red font-bold">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setDeleteConfirm({ open: true, id: order.id })}
                        className="p-2 rounded-lg bg-carbon-800 text-slate-300 hover:text-nitro-red hover:bg-carbon-700 transition-colors"
                        title="Delete Order Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-slate-500 font-bold">
                      No order records found matching search parameters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm.open && (
        <div className="fixed inset-0 bg-carbon-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-carbon-900 border border-nitro-red/30 rounded-3xl w-full max-w-sm p-6 text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-nitro-red/10 border border-nitro-red/20 text-nitro-red flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-white">Delete Order Record</h3>
              <p className="text-slate-400 text-sm">
                Are you sure you want to delete order <span className="text-white font-bold font-mono">"{deleteConfirm.id}"</span>? This will remove the transaction record.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirm({ open: false, id: '' })}
                className="flex-1 bg-carbon-800 hover:bg-carbon-700 text-slate-300 py-3 rounded-xl text-sm font-bold transition-colors"
              >
                Keep Record
              </button>
              <button
                onClick={() => handleDeleteOrder(deleteConfirm.id)}
                className="flex-1 bg-nitro-red hover:bg-nitro-red/90 text-white py-3 rounded-xl text-sm font-black transition-colors"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
