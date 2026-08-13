import React from 'react';
import { SlidersHorizontal, RefreshCw } from 'lucide-react';

export const FilterSidebar = ({
  categories = [],
  selectedCategory,
  setSelectedCategory,
  brand,
  setBrand,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  minDiscount,
  setMinDiscount,
  inStockOnly,
  setInStockOnly,
  onReset
}) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-6 h-fit shadow-sm">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-blue-600" /> Filters
        </h3>
        <button
          onClick={onReset}
          className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1 transition-colors font-semibold"
          title="Reset Filters"
        >
          <RefreshCw size={13} /> Reset
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
          Category
        </label>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => setSelectedCategory('')}
            className={`w-full text-left px-3 py-2 rounded-xl font-semibold transition-all ${
              !selectedCategory ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`w-full text-left px-3 py-2 rounded-xl transition-all ${
                selectedCategory === cat.name
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Search/Filter */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
          Brand
        </label>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          placeholder="Filter by brand..."
          className="w-full bg-slate-50 text-slate-900 text-xs rounded-xl p-2.5 border border-slate-200 focus:outline-none focus:border-blue-600"
        />
      </div>

      {/* Price Slider Range */}
      <div>
        <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-2">
          <span>Max Price:</span>
          <span className="text-blue-600 font-extrabold">₹{maxPrice >= 5000 ? '5,000+' : maxPrice}</span>
        </div>
        <input
          type="range"
          min="50"
          max="5000"
          step="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-blue-600 cursor-pointer"
        />
      </div>

      {/* Minimum Rating */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
          Minimum Rating
        </label>
        <select
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
          className="w-full bg-slate-50 text-slate-800 text-xs rounded-xl p-2.5 border border-slate-200 focus:outline-none"
        >
          <option value="">Any Rating</option>
          <option value="4">4 Stars & Above</option>
          <option value="4.5">4.5 Stars & Above</option>
        </select>
      </div>

      {/* Minimum Discount */}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
          Discount Threshold
        </label>
        <select
          value={minDiscount}
          onChange={(e) => setMinDiscount(e.target.value)}
          className="w-full bg-slate-50 text-slate-800 text-xs rounded-xl p-2.5 border border-slate-200 focus:outline-none"
        >
          <option value="">All Offers</option>
          <option value="10">10% Off or More</option>
          <option value="20">20% Off or More</option>
          <option value="30">30% Off or More</option>
        </select>
      </div>

      {/* Availability / In Stock Checkbox */}
      <div className="flex items-center space-x-2 pt-2 border-t border-slate-200">
        <input
          type="checkbox"
          id="inStockOnly"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="rounded border-slate-300 text-blue-600 focus:ring-0 cursor-pointer"
        />
        <label htmlFor="inStockOnly" className="text-xs text-slate-700 font-semibold cursor-pointer select-none">
          In Stock Only
        </label>
      </div>
    </div>
  );
};
