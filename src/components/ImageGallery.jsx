import React, { useState, useEffect } from 'react';

export const ImageGallery = ({ images = [], activeImage, title = 'Product' }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const displayImages = images.length > 0
    ? images
    : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'];

  useEffect(() => {
    if (activeImage) {
      const idx = displayImages.findIndex(img => img === activeImage);
      if (idx > -1) {
        setSelectedIndex(idx);
      }
    }
  }, [activeImage, displayImages]);

  const currentImageSrc = activeImage || displayImages[selectedIndex] || displayImages[0];

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-3xl overflow-hidden aspect-square border border-gray-800 bg-dark-800 relative shadow-2xl">
        <img
          src={currentImageSrc}
          alt={title}
          className="w-full h-full object-cover transition-all duration-300"
        />
      </div>

      {displayImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                (activeImage ? activeImage === img : selectedIndex === idx)
                  ? 'border-brand-500 scale-95 shadow-md ring-2 ring-brand-500/30'
                  : 'border-gray-800 hover:border-gray-700'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
