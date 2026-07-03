import React, { useState, useEffect } from 'react';
import { Search, Star, Check, X, Trash2, AlertTriangle } from 'lucide-react';
import { supabase } from '../../supabaseClient';
import { ADMIN_REVIEWS as MOCK_REVIEWS } from '../../data/adminData';

const statusColors = {
  approved: 'text-neon-green bg-neon-green/10 border-neon-green/30',
  pending: 'text-nitro-orange bg-nitro-orange/10 border-nitro-orange/30',
  rejected: 'text-nitro-red bg-nitro-red/10 border-nitro-red/30',
};

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Delete Confirm Modal
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: '', name: '' });

  // Load Reviews
  const loadReviews = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error || !data) {
        console.warn('Could not fetch reviews from Supabase, using mock reviews:', error);
        setReviews(MOCK_REVIEWS);
      } else {
        const mappedReviews = data.map((r) => ({
          id: r.id,
          product: r.product_id, // Or map to product_name if joined, or product_id is fine
          customer: r.customer_name,
          rating: r.rating,
          date: new Date(r.created_at).toISOString().split('T')[0],
          title: r.title || 'Review Title',
          content: r.content,
          status: r.status,
        }));
        setReviews(mappedReviews);
      }
    } catch (err) {
      console.error(err);
      setReviews(MOCK_REVIEWS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, []);

  // Update Status (Approve / Reject)
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
    } catch (err) {
      console.error('Failed to update review status in Supabase:', err);
      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
    }
  };

  // Delete Review
  const handleDeleteReview = async (id) => {
    try {
      const { error } = await supabase.from('reviews').delete().eq('id', id);
      if (error) throw error;

      setReviews((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error('Failed to delete review from Supabase:', err);
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
    setDeleteConfirm({ open: false, id: '', name: '' });
  };

  const filtered = reviews.filter((review) => {
    const matchesSearch =
      review.product.toLowerCase().includes(search.toLowerCase()) ||
      review.customer.toLowerCase().includes(search.toLowerCase()) ||
      review.title.toLowerCase().includes(search.toLowerCase()) ||
      review.content.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      <div>
        <h1 className="text-2xl md:text-3xl font-black text-white">Reviews</h1>
        <p className="text-slate-400 text-sm mt-1">Moderate customer product reviews and feedback submissions</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search reviews by product SKU, customer, title..."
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

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold text-sm">Syncing reviews with Supabase...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((review) => (
            <div
              key={review.id}
              className="glass-panel p-5 rounded-2xl border border-carbon-800 space-y-4 hover:border-carbon-700 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-neon-cyan font-bold bg-neon-cyan/5 px-2 py-0.5 rounded border border-neon-cyan/20">
                      Product SKU: {review.product}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-white mt-2">{review.title}</h3>
                  <p className="text-sm text-slate-400 mt-2">{review.content}</p>
                </div>
                <div className="flex flex-col items-end gap-2 self-start">
                  <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-md border ${statusColors[review.status]}`}>
                    {review.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-3 border-t border-carbon-800 text-xs">
                <div className="flex items-center gap-4 text-slate-500">
                  <span className="font-bold text-slate-300">{review.customer}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-carbon-700'
                          }`}
                        />
                      ))}
                    </span>
                    <span>{review.date}</span>
                  </div>
                </div>

                {/* Moderation Controls */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {review.status !== 'approved' && (
                    <button
                      onClick={() => handleUpdateStatus(review.id, 'approved')}
                      className="px-3 py-1.5 rounded-lg bg-neon-green/10 hover:bg-neon-green/20 border border-neon-green/30 text-neon-green font-bold flex items-center gap-1 transition-colors"
                      title="Approve Review"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Approve
                    </button>
                  )}
                  {review.status !== 'rejected' && (
                    <button
                      onClick={() => handleUpdateStatus(review.id, 'rejected')}
                      className="px-3 py-1.5 rounded-lg bg-nitro-red/10 hover:bg-nitro-red/20 border border-nitro-red/30 text-nitro-red font-bold flex items-center gap-1 transition-colors"
                      title="Reject Review"
                    >
                      <X className="w-3.5 h-3.5" />
                      Reject
                    </button>
                  )}
                  <button
                    onClick={() =>
                      setDeleteConfirm({
                        open: true,
                        id: review.id,
                        name: review.title,
                      })
                    }
                    className="p-2 rounded-lg bg-carbon-800 text-slate-300 hover:text-nitro-red hover:bg-carbon-700 transition-colors ml-2"
                    title="Delete Review"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="glass-panel p-8 text-center text-slate-500 font-bold rounded-2xl border border-carbon-800">
              No reviews found matching filters.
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
              <h3 className="text-lg font-black text-white">Delete Review</h3>
              <p className="text-slate-400 text-sm">
                Are you sure you want to delete review <span className="text-white font-bold">"{deleteConfirm.name}"</span>?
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
                onClick={() => handleDeleteReview(deleteConfirm.id)}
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

export default AdminReviews;
