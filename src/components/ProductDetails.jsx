import React, { useState } from 'react';
import { ShoppingBag, Heart, Zap, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { RatingStars } from './RatingStars';
import { VariantSelector } from './VariantSelector';
import { formatINR } from '../utils/formatters';

export const ProductDetails = ({
  product,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onSelectVariant,
  onSelectVariantImage,
  isWishlisted
}) => {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.length > 0 ? product.variants[0].name : ''
  );
  const [quantity, setQuantity] = useState(1);

  const displayPrice = product.discountPrice > 0 ? product.discountPrice : product.price;

  const handleVariantChange = (vObj) => {
    const vName = typeof vObj === 'string' ? vObj : vObj.name;
    setSelectedVariant(vName);

    if (onSelectVariant) {
      onSelectVariant(vObj);
    }

    const imgUrl = typeof vObj === 'object' ? vObj.image : null;
    if (onSelectVariantImage && imgUrl) {
      onSelectVariantImage(imgUrl);
    }
  };

  const handleAdd = () => {
    if (onAddToCart) {
      onAddToCart(selectedVariant, quantity);
    }
  };

  const handleExpressBuy = () => {
    if (onBuyNow) {
      onBuyNow(selectedVariant, quantity);
    }
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          {product.brand} • {product.category?.name || 'Category'}
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 leading-snug">
          {product.title}
        </h1>

        <div className="flex items-center space-x-4 mt-3">
          <RatingStars rating={product.rating} numReviews={product.numReviews} size="md" />
          <span className="text-xs text-slate-300">|</span>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
            product.stock > 0 ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700'
          }`}>
            {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
          </span>
        </div>
      </div>

      {/* Pricing Box */}
      <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 flex items-baseline space-x-3">
        <span className="text-3xl font-black text-slate-900">{formatINR(displayPrice)}</span>
        {product.discountPrice > 0 && (
          <span className="text-sm text-slate-400 line-through">{formatINR(product.price)}</span>
        )}
        {product.discountPrice > 0 && (
          <span className="text-xs font-bold text-red-600 bg-red-100 px-2.5 py-0.5 rounded-full border border-red-200">
            {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
        {product.description}
      </p>

      {/* Variants */}
      {product.variants?.length > 0 && (
        <VariantSelector
          variants={product.variants}
          selectedVariant={selectedVariant}
          onSelect={handleVariantChange}
        />
      )}

      {/* Specifications Table */}
      {product.specifications && Object.keys(product.specifications).length > 0 && (
        <div className="space-y-2 pt-2">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Specifications</h4>
          <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-200">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key}>
                <span className="text-slate-500 font-semibold">{key}: </span>
                <span className="text-slate-900 font-bold">{val}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delivery & Warranty Trust Strip */}
      <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-[11px] text-slate-600 font-semibold text-center">
        <div className="flex flex-col items-center gap-1">
          <Truck size={16} className="text-blue-600" />
          <span>Free Express Delivery</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <ShieldCheck size={16} className="text-blue-600" />
          <span>1 Year Warranty</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <RotateCcw size={16} className="text-blue-600" />
          <span>7 Days Replacement</span>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center space-x-3">
          {/* Quantity Selector */}
          <div className="flex items-center space-x-2 bg-slate-100 rounded-xl p-1 border border-slate-200">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-lg bg-white text-slate-900 font-bold border border-slate-200 hover:bg-slate-50"
            >
              -
            </button>
            <span className="px-3 text-sm font-bold text-slate-900">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              className="w-8 h-8 rounded-lg bg-white text-slate-900 font-bold border border-slate-200 hover:bg-slate-50"
            >
              +
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAdd}
            disabled={product.stock <= 0}
            className="flex-1 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md transition-all disabled:opacity-50"
          >
            <ShoppingBag size={16} />
            <span>Add to Cart</span>
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onToggleWishlist}
            className={`p-3.5 rounded-xl border transition-colors ${
              isWishlisted ? 'bg-red-50 text-red-600 border-red-200' : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            <Heart size={18} className={isWishlisted ? 'fill-red-500' : ''} />
          </button>
        </div>

        {/* Buy Now Button */}
        <button
          onClick={handleExpressBuy}
          disabled={product.stock <= 0}
          className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md hover:scale-[1.01] transition-all disabled:opacity-50"
        >
          <Zap size={16} className="fill-white text-white" />
          <span>Buy Now (Direct Checkout)</span>
        </button>
      </div>
    </div>
  );
};
