import React from 'react';

export const SortDropdown = ({ value, onChange }) => {
  return (
    <div className="flex items-center space-x-2 text-xs">
      <span className="text-slate-500 font-bold">Sort By:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white border border-slate-300 text-slate-900 font-bold rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-600 cursor-pointer shadow-sm"
      >
        <option value="newest">Newest Arrivals</option>
        <option value="price_low">Price: Low to High</option>
        <option value="price_high">Price: High to Low</option>
        <option value="rating">Customer Rating</option>
        <option value="popular">Popularity</option>
      </select>
    </div>
  );
};
