import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, Shield } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  const name = user.user_metadata?.name || 'Nitro Driver';
  const email = user.email;
  const joinedDate = user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A';

  return (
    <div className="min-h-[80vh] py-12 px-6 md:px-12 bg-carbon-950 text-left animate-fade-in">
      <div className="max-w-xl mx-auto space-y-6">
        <h1 className="text-3xl font-black text-white uppercase tracking-wider">Driver Profile</h1>
        
        <div className="glass-panel p-8 rounded-3xl border border-carbon-800 space-y-6">
          <div className="flex items-center gap-4 pb-6 border-b border-carbon-800">
            <div className="w-16 h-16 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center">
              <User className="w-8 h-8 text-neon-cyan" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-white">{name}</h2>
              <span className="text-[10px] font-black uppercase tracking-wider text-neon-green bg-neon-green/10 border border-neon-green/30 px-2 py-0.5 rounded">
                Official Racer
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-slate-500" />
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Email Address</p>
                <p className="text-sm text-slate-200">{email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-slate-500" />
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Joined At</p>
                <p className="text-sm text-slate-200">{joinedDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-slate-500" />
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Account Status</p>
                <p className="text-sm text-slate-200">Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
