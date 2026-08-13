import React from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({ rating = 0, numReviews, size = 'sm' }) => {
  const iconSize = size === 'lg' ? 20 : size === 'md' ? 16 : 14;

  return (
    <div className="flex items-center space-x-1">
      <div className="flex items-center text-amber-400">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={iconSize}
            className={`${
              star <= Math.round(rating)
                ? 'fill-amber-400 text-amber-400'
                : 'text-gray-600 fill-gray-800'
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-gray-300 ml-1">
        {rating > 0 ? rating.toFixed(1) : 'New'}
      </span>
      {numReviews !== undefined && (
        <span className="text-xs text-gray-400">({numReviews})</span>
      )}
    </div>
  );
};
