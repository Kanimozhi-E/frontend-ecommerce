import React from 'react';
import { ProductCard } from './ProductCard';
import { SkeletonProductGrid } from './SkeletonLoaders';

export const RecommendationSection = ({
  title,
  subtitle,
  icon: Icon,
  products = [],
  loading = false
}) => {
  if (!loading && (!products || products.length === 0)) return null;

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            {Icon && <Icon size={22} className="text-blue-600" />} {title}
          </h2>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
      </div>

      {loading ? (
        <SkeletonProductGrid count={4} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((prod) => (
            <ProductCard key={prod._id} product={prod} />
          ))}
        </div>
      )}
    </section>
  );
};
