import React from 'react';
import { Star } from 'lucide-react';
import { RatingStars } from './RatingStars';

export const RatingDistribution = ({ averageRating = 0, totalReviews = 0, distribution = {} }) => {
  const stars = [5, 4, 3, 2, 1];

  return (
    <div className="glass-card p-6 rounded-3xl border border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
      {/* Average Score */}
      <div className="text-center md:border-r border-gray-800/80 pr-0 md:pr-6 space-y-2">
        <div className="text-5xl font-extrabold text-white tracking-tight">
          {averageRating > 0 ? averageRating.toFixed(1) : '0.0'}
        </div>
        <div className="flex justify-center">
          <RatingStars rating={averageRating} size="md" />
        </div>
        <p className="text-xs text-gray-400 font-semibold">
          Based on {totalReviews} {totalReviews === 1 ? 'customer review' : 'customer reviews'}
        </p>
      </div>

      {/* Distribution Bars */}
      <div className="md:col-span-2 space-y-2">
        {stars.map((star) => {
          const count = distribution[star] || 0;
          const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;

          return (
            <div key={star} className="flex items-center space-x-3 text-xs">
              <div className="flex items-center space-x-1 w-12 font-bold text-gray-300 shrink-0">
                <span>{star}</span>
                <Star size={12} className="fill-amber-400 text-amber-400" />
              </div>

              {/* Progress bar background */}
              <div className="flex-1 h-2.5 rounded-full bg-dark-800 border border-gray-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="w-16 text-right text-gray-400 font-medium shrink-0">
                {count} ({percentage}%)
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
