import React, { useState, useEffect } from 'react';
import { Search, Trash2, Edit, CheckCircle, AlertTriangle } from 'lucide-react';
import { supabase } from '../../supabaseClient';
import { CUSTOMERS as MOCK_CUSTOMERS } from '../../data/adminData';
import { formatPrice } from '../../utils/formatPrice';

const statusColors = {
  active: 'text-neon-green bg-neon-green/10 border-neon-green/30',
  inactive: 'text-slate-400 bg-carbon-800 border-carbon-700',
  vip: 'text-nitro-yellow bg-nitro-yellow/10 border-nitro-yellow/30',
};

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Delete Confirm Modal
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: '', name: '' });

  // Load Profiles and calculate metrics dynamically
  const loadCustomers = async () => {
    setLoading(true);
    try {
      const { data: profiles, error: profileErr } = await supabase
        .from('profiles')
        .select('*');

      const { data: orders, error: orderErr } = await supabase
        .from('orders')
        .select('*');

      if (profileErr || !profiles) {
        console.warn('Could not fetch profiles from Supabase, using mock profiles:', profileErr);
        setCustomers(MOCK_CUSTOMERS);
      } else {
        const orderHistory = orders || [];
        const mappedCustomers = profiles.map((p) => {
          // Find orders linked to this profile by email or user id
          const userOrders = orderHistory.filter(
            (o) => o.email.toLowerCase() === p.email.toLowerCase() || o.user_id === p.id
          );
          const ordersCount = userOrders.length;
          const totalSpent = userOrders.reduce((sum, o) => sum + Number(o.total_amount || 0), 0);

          return {
            id: p.id,
            name: p.name,
            email: p.email,
            orders: ordersCount,
            spent: totalSpent,
            joined: p.joined_at ? new Date(p.joined_at).toISOString().split('T')[0] : p.created_at ? new Date(p.created_at).toISOString().split('T')[0] : '2026-06-01',
            status: p.status,
          };
        });
        setCustomers(mappedCustomers);
      }
    } catch (err) {
      console.error(err);
      setCustomers(MOCK_CUSTOMERS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  // Update customer status
  const handleUpdateStatus = async (id, currentStatus) => {
    // Cycle between: active -> vip -> inactive -> active
    let nextStatus = 'active';
    if (currentStatus === 'active') nextStatus = 'vip';
    else if (currentStatus === 'vip') nextStatus = 'inactive';

    try {
      const { error } = await supabase
        .from('profiles')
        .update({ status: nextStatus })
        .eq('id', id);

      if (error) throw error;

      setCustomers((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
      );
    } catch (err) {
      console.error('Failed to update status in Supabase:', err);
      setCustomers((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: nextStatus } : c))
      );
    }
  };

  // Delete Customer Account
  const handleDeleteCustomer = async (id) => {
    try {
      const { error } = await supabase.from('profiles').delete().eq('id', id);
      if (error) throw error;

      setCustomers((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error('Failed to delete customer from Supabase:', err);
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    }
    setDeleteConfirm({ open: false, id: '', name: '' });
  };

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">Customers</h1>
          <p className="text-slate-400 text-sm mt-1">{customers.length} registered customer accounts</p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search customers by name or email address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 pl-11 pr-4 text-sm outline-none"
        />
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold text-sm">Syncing profiles with Supabase...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((customer) => (
            <div
              key={customer.id}
              className="glass-panel p-5 rounded-2xl border border-carbon-800 space-y-3 hover:border-carbon-700 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="max-w-[70%]">
                    <h3 className="font-extrabold text-white truncate">{customer.name}</h3>
                    <p className="text-xs text-slate-400 truncate">{customer.email}</p>
                  </div>
                  <button
                    onClick={() => handleUpdateStatus(customer.id, customer.status)}
                    className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border transition-colors outline-none cursor-pointer ${statusColors[customer.status]}`}
                    title="Click to toggle status (Active -> VIP -> Inactive)"
                  >
                    {customer.status}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-carbon-900 p-3 rounded-xl">
                    <p className="text-slate-500 font-bold uppercase text-[9px]">Orders</p>
                    <p className="text-white font-black text-lg">{customer.orders}</p>
                  </div>
                  <div className="bg-carbon-900 p-3 rounded-xl">
                    <p className="text-slate-500 font-bold uppercase text-[9px]">Spent</p>
                    <p className="text-neon-green font-black text-lg">{formatPrice(customer.spent)}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-carbon-800 mt-2">
                <span>Joined {customer.joined}</span>
                <button
                  onClick={() =>
                    setDeleteConfirm({
                      open: true,
                      id: customer.id,
                      name: customer.name,
                    })
                  }
                  className="p-1.5 rounded-lg bg-carbon-800/80 text-slate-400 hover:text-nitro-red hover:bg-carbon-700 transition-colors"
                  title="Remove Account"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 font-bold">
              No customers found.
            </div>
          )}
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
              <h3 className="text-lg font-black text-white">Remove Account</h3>
              <p className="text-slate-400 text-sm">
                Are you sure you want to delete <span className="text-white font-bold">"{deleteConfirm.name}"</span>? All history associated with this account may be detached.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirm({ open: false, id: '', name: '' })}
                className="flex-1 bg-carbon-800 hover:bg-carbon-700 text-slate-300 py-3 rounded-xl text-sm font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteCustomer(deleteConfirm.id)}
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

export default AdminCustomers;
