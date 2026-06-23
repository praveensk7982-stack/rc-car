import React from 'react';

const EmptyState = ({ icon, title, description, actionLabel, onAction }) => (
  <div className="py-20 text-center space-y-5 bg-carbon-900 border border-carbon-800 rounded-3xl max-w-md mx-auto px-6">
    {icon && (
      <div className="w-16 h-16 bg-carbon-850 rounded-full flex items-center justify-center mx-auto text-slate-500 border border-carbon-800">
        {icon}
      </div>
    )}
    <div className="space-y-1">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      {description && (
        <p className="text-slate-400 text-xs max-w-xs mx-auto">{description}</p>
      )}
    </div>
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 font-black rounded-xl text-xs shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export default EmptyState;
