import React, { useState } from 'react';
import { REVIEWS } from '../data/mockData';
import { Star, MessageSquare, Plus, Check, Shield } from 'lucide-react';

const Reviews = () => {
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [showForm, setShowForm] = useState(false);
  
  // Review form states
  const [name, setName] = useState('');
  const [role, setRole] = useState('RC Enthusiast');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!name || !title || !content) return;

    const newReview = {
      id: `r-new-${Date.now()}`,
      name,
      role,
      rating,
      date: new Date().toISOString().split('T')[0],
      title,
      content,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80' // Default avatar
    };

    setReviewsList([newReview, ...reviewsList]);
    setSubmitSuccess(true);
    
    // Reset fields
    setName('');
    setTitle('');
    setContent('');
    setRating(5);
    
    // Close form and hide success banner after delay
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  // Mock rating breakdown statistics
  const ratingStats = {
    average: 4.8,
    total: 532,
    breakdown: [
      { stars: 5, percentage: 84 },
      { stars: 4, percentage: 11 },
      { stars: 3, percentage: 3 },
      { stars: 2, percentage: 1 },
      { stars: 1, percentage: 1 }
    ]
  };

  return (
    <section id="reviews" className="py-20 px-6 md:px-12 bg-carbon-900 border-b border-carbon-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="text-left space-y-2 max-w-xl">
            <span className="text-xs text-neon-green font-extrabold uppercase tracking-widest block">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              Driver <span className="bg-gradient-to-r from-neon-green to-neon-cyan bg-clip-text text-transparent">Feedback</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              See what RC hobbyists, bashers, and pro racers say about the speed, handling, and durability of our machines.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-5 py-3 bg-carbon-800 hover:bg-carbon-700 border border-carbon-700 hover:border-slate-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all transform active:scale-95"
            >
              <Plus className="w-4 h-4 text-neon-green" /> Write A Review
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Rating breakdown stats */}
          <div className="lg:col-span-4 bg-carbon-950 p-6 rounded-3xl border border-carbon-800 text-left space-y-6">
            <h3 className="text-lg font-black text-white uppercase tracking-wider">Rating Summary</h3>
            
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-white">{ratingStats.average}</span>
              <div className="flex flex-col">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-slate-400 font-bold mt-1">Based on {reviewsList.length + 529} reviews</span>
              </div>
            </div>

            {/* Stars Breakdown progress bars */}
            <div className="space-y-3 pt-2">
              {ratingStats.breakdown.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400 font-bold w-3">{bar.stars}</span>
                  <Star className="w-3.5 h-3.5 text-slate-500 fill-slate-500" />
                  
                  <div className="flex-grow bg-carbon-900 h-2 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${bar.percentage}%` }}
                      className="h-full bg-gradient-to-r from-neon-green to-neon-cyan rounded-full"
                    ></div>
                  </div>
                  
                  <span className="text-slate-400 font-bold w-8 text-right">{bar.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Reviews lists or Submit form */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Slide review Form */}
            {showForm && (
              <div className="bg-carbon-950 border border-carbon-800 rounded-3xl p-6 text-left space-y-4 animate-scale-up">
                <div className="flex justify-between items-center pb-2 border-b border-carbon-800">
                  <h3 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquare className="w-5 h-5 text-neon-cyan" /> New Driver Review
                  </h3>
                  <button 
                    onClick={() => setShowForm(false)} 
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>

                {submitSuccess ? (
                  <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                    <Check className="w-12 h-12 text-neon-green bg-neon-green/10 p-2.5 rounded-full" />
                    <h4 className="text-lg font-bold text-white">Review Submitted!</h4>
                    <p className="text-xs text-slate-400">Your review was added successfully and is now live.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Name</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full bg-carbon-900 border border-carbon-800 focus:border-neon-cyan text-white text-xs rounded-xl p-3 outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hobby Role</label>
                        <input
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="e.g. Backyard Basher, Racer"
                          className="w-full bg-carbon-900 border border-carbon-800 focus:border-neon-cyan text-white text-xs rounded-xl p-3 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Star Rating</label>
                        <select
                          value={rating}
                          onChange={(e) => setRating(Number(e.target.value))}
                          className="w-full bg-carbon-900 border border-carbon-800 focus:border-neon-cyan text-white text-xs rounded-xl p-3 outline-none"
                        >
                          <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                          <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                          <option value={3}>⭐⭐⭐ (3 Stars)</option>
                          <option value={2}>⭐⭐ (2 Stars)</option>
                          <option value={1}>⭐ (1 Star)</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Review Title</label>
                        <input
                          type="text"
                          required
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. Absolutely fast!"
                          className="w-full bg-carbon-900 border border-carbon-800 focus:border-neon-cyan text-white text-xs rounded-xl p-3 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Review Body</label>
                      <textarea
                        required
                        rows={3}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write your experience with our models..."
                        className="w-full bg-carbon-900 border border-carbon-800 focus:border-neon-cyan text-white text-xs rounded-xl p-3 outline-none resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-neon-green to-neon-cyan text-carbon-950 font-black rounded-xl text-xs hover:neon-glow-green transition-all transform active:scale-95"
                    >
                      Publish Review
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Testimonials List */}
            <div className="space-y-6">
              {reviewsList.map((review) => (
                <div
                  key={review.id}
                  className="bg-carbon-950 p-6 rounded-3xl border border-carbon-800/80 hover:border-carbon-700/80 text-left space-y-4 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    {/* User profile */}
                    <div className="flex items-center gap-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-11 h-11 object-cover rounded-full border border-carbon-800"
                      />
                      <div>
                        <h4 className="font-extrabold text-white text-sm">{review.name}</h4>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{review.role}</span>
                      </div>
                    </div>

                    {/* Date and Rating */}
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < review.rating ? 'fill-amber-400' : 'text-slate-700 fill-transparent'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[9px] text-slate-500 font-bold">{review.date}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h5 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                      {review.title}
                      <span className="bg-neon-green/10 border border-neon-green/30 text-neon-green text-[9px] font-black uppercase px-2 py-0.5 rounded-full flex items-center gap-0.5">
                        <Shield className="w-2.5 h-2.5" /> VERIFIED BUYER
                      </span>
                    </h5>
                    <p className="text-slate-300 text-xs leading-relaxed">{review.content}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Reviews;
