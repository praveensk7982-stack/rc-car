import React, { useState } from 'react';
import { Search, Star } from 'lucide-react';
import { PRODUCTS } from '../../data/mockData';

const AdminProducts = () => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filtered = PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(PRODUCTS.map((p) => p.category))];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Products</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your RC catalog ({PRODUCTS.length} products)</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 pl-11 pr-4 text-sm outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-carbon-850 border border-carbon-700 text-slate-300 rounded-xl py-3 px-4 text-sm font-bold outline-none cursor-pointer"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="glass-panel rounded-2xl border border-carbon-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-carbon-900 text-xs uppercase text-slate-400 font-bold">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4 hidden sm:table-cell">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4 hidden md:table-cell">Rating</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-carbon-800">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-carbon-850/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover border border-carbon-800"
                      />
                      <div>
                        <p className="font-bold text-white line-clamp-1">{product.name}</p>
                        <p className="text-[10px] text-slate-500">{product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-400 capitalize hidden sm:table-cell">{product.category}</td>
                  <td className="px-6 py-4 font-bold text-white">${product.price}</td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {product.rating}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-md border text-neon-green bg-neon-green/10 border-neon-green/30">
                      {product.featured ? 'Featured' : 'Active'}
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

export default AdminProducts;
