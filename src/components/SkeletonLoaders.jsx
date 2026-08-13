import React from 'react';

export const SkeletonProductCard = () => {
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-4 animate-pulse shadow-sm">
      <div className="w-full aspect-square bg-slate-100 rounded-xl" />
      <div className="space-y-2">
        <div className="h-3 bg-slate-100 rounded-lg w-1/3" />
        <div className="h-4 bg-slate-200 rounded-lg w-3/4" />
        <div className="h-3 bg-slate-100 rounded-lg w-1/2" />
      </div>
      <div className="pt-2 flex justify-between items-center">
        <div className="h-5 bg-slate-200 rounded-lg w-1/3" />
        <div className="h-8 bg-slate-100 rounded-xl w-24" />
      </div>
    </div>
  );
};

export const SkeletonProductGrid = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonProductCard key={idx} />
      ))}
    </div>
  );
};

export const SkeletonTable = ({ rows = 5, cols = 4 }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4 animate-pulse shadow-sm">
      <div className="h-6 bg-slate-200 rounded-xl w-48 mb-6" />
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, rIdx) => (
          <div key={rIdx} className="flex gap-4 items-center">
            {Array.from({ length: cols }).map((_, cIdx) => (
              <div key={cIdx} className="h-4 bg-slate-100 rounded-lg flex-1" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
