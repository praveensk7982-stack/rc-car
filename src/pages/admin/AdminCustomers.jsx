import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { CUSTOMERS } from '../../data/adminData';
import { formatPrice } from '../../utils/formatPrice';

const statusColors = {
  active: 'text-neon-green bg-neon-green/10 border-neon-green/30',
  inactive: 'text-slate-400 bg-carbon-800 border-carbon-700',
  vip: 'text-nitro-yellow bg-nitro-yellow/10 border-nitro-yellow/30',
};

const AdminCustomers = () => {
  const [search, setSearch] = useState('');

  const filtered = CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Customers</h1>
        <p className="text-slate-400 text-sm mt-1">{CUSTOMERS.length} registered customers</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search customers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 pl-11 pr-4 text-sm outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((customer) => (
          <div
            key={customer.id}
            className="glass-panel p-5 rounded-2xl border border-carbon-800 space-y-3 hover:border-carbon-700 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-extrabold text-white">{customer.name}</h3>
                <p className="text-xs text-slate-400">{customer.email}</p>
              </div>
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${statusColors[customer.status]}`}>
                {customer.status}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-carbon-900 p-3 rounded-xl">
                <p className="text-slate-500 font-bold uppercase">Orders</p>
                <p className="text-white font-black text-lg">{customer.orders}</p>
              </div>
              <div className="bg-carbon-900 p-3 rounded-xl">
                <p className="text-slate-500 font-bold uppercase">Spent</p>
                <p className="text-neon-green font-black text-lg">{formatPrice(customer.spent)}</p>
              </div>
            </div>
            <p className="text-[10px] text-slate-500">Joined {customer.joined}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCustomers;
