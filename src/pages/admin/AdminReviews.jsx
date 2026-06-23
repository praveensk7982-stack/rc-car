import React, { useState } from 'react';
import { Search, Star } from 'lucide-react';
import { ADMIN_REVIEWS } from '../../data/adminData';

const statusColors = {
  approved: 'text-neon-green bg-neon-green/10 border-neon-green/30',
  pending: 'text-nitro-orange bg-nitro-orange/10 border-nitro-orange/30',
  rejected: 'text-nitro-red bg-nitro-red/10 border-nitro-red/30',
};

const AdminReviews = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = ADMIN_REVIEWS.filter((review) => {
    const matchesSearch =
      review.product.toLowerCase().includes(search.toLowerCase()) ||
      review.customer.toLowerCase().includes(search.toLowerCase()) ||
      review.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Reviews</h1>
        <p className="text-slate-400 text-sm mt-1">Moderate customer product reviews</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search reviews..."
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
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((review) => (
          <div
            key={review.id}
            className="glass-panel p-5 rounded-2xl border border-carbon-800 space-y-3 hover:border-carbon-700 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <p className="text-xs text-neon-cyan font-bold">{review.product}</p>
                <h3 className="font-extrabold text-white mt-1">{review.title}</h3>
                <p className="text-sm text-slate-400 mt-2">{review.content}</p>
              </div>
              <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-md border self-start ${statusColors[review.status]}`}>
                {review.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-carbon-800">
              <span className="font-bold text-slate-300">{review.customer}</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                </span>
                <span>{review.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminReviews;
