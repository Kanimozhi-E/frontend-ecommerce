import React from 'react';

export const VariantSelector = ({ variants = [], selectedVariant, onSelect }) => {
  if (!variants || variants.length === 0) return null;

  return (
    <div>
      <label className="text-xs font-bold text-gray-300 uppercase tracking-wider block mb-2">
        Select Color / Option Variant
      </label>
      <div className="flex flex-wrap gap-2">
        {variants.map((v, idx) => {
          const isSelected = selectedVariant === v.name || selectedVariant === v;

          return (
            <button
              key={v.name || idx}
              type="button"
              onClick={() => onSelect(v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-brand-600 text-white border-brand-500 shadow-md font-semibold ring-2 ring-brand-500/40'
                  : 'bg-dark-800 text-gray-400 border-gray-700 hover:text-white'
              }`}
            >
              {v.image && (
                <img
                  src={v.image}
                  alt={v.name}
                  className="w-5 h-5 rounded-md object-cover border border-white/20 shrink-0"
                />
              )}
              <span>{v.name}</span>
              {v.priceOffset > 0 && <span className="text-[10px] text-brand-300">(+₹{v.priceOffset})</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};
