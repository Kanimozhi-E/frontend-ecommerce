import React from 'react';
import { Search, Bot, Sparkles } from 'lucide-react';

export const SearchBar = ({ value, onChange, onSubmit, onAISearch, aiParsing = false }) => {
  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Try: 'noise cancelling headphones under ₹10,000'..."
          className="w-full bg-dark-800 text-white placeholder-gray-500 text-xs sm:text-sm rounded-2xl pl-10 pr-10 py-3 border border-gray-700 focus:outline-none focus:border-brand-500"
        />
        <Search size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
      </div>

      <button
        type="submit"
        className="px-5 py-3 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-2xl shadow-md transition-all flex items-center gap-1.5"
      >
        <span>Search</span>
      </button>

      {onAISearch && (
        <button
          type="button"
          onClick={onAISearch}
          disabled={aiParsing || !value.trim()}
          className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-2xl flex items-center gap-2 shadow-lg transition-all disabled:opacity-50"
        >
          <Sparkles size={16} className={aiParsing ? 'animate-spin' : ''} />
          <span className="hidden sm:inline">AI Search</span>
        </button>
      )}
    </form>
  );
};
