import React from 'react';
import { ProductCard } from './ProductCard';
import { RefreshCw, PackageX } from 'lucide-react';
import { SkeletonProductGrid } from './SkeletonLoaders';

export const ProductGrid = ({ products = [], loading = false, error = null, onRetry, onResetFilters }) => {
  if (loading) {
    return <SkeletonProductGrid count={6} />;
  }

  if (error) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-red-200 space-y-4 shadow-sm">
        <p className="text-red-600 text-sm font-bold">Failed to load product catalog: {error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 shadow-sm"
          >
            <RefreshCw size={16} /> Try Again
          </button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-4 shadow-sm">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <PackageX size={32} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">No Products Found</h3>
          <p className="text-xs text-slate-500 mt-1">Try adjusting your filters, price range, or search keyword.</p>
        </div>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 shadow-sm"
          >
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};
