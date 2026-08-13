import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Pagination = ({ page = 1, pages = 1, onPageChange }) => {
  if (pages <= 1) return null;

  const pageNumbers = [];
  for (let i = 1; i <= pages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex items-center justify-center space-x-2 pt-6">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="p-2 rounded-xl bg-dark-800 text-gray-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed border border-gray-700 transition-colors"
        title="Previous Page"
      >
        <ChevronLeft size={18} />
      </button>

      {pageNumbers.map((num) => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
            page === num
              ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
              : 'bg-dark-800 text-gray-400 hover:text-white border border-gray-700'
          }`}
        >
          {num}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(pages, page + 1))}
        disabled={page === pages}
        className="p-2 rounded-xl bg-dark-800 text-gray-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed border border-gray-700 transition-colors"
        title="Next Page"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};
