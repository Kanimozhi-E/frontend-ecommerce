import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage = () => {
  const { wishlistItems, clearAllWishlist } = useWishlist();
  const { addToast } = useToast();

  const handleClear = () => {
    clearAllWishlist();
    addToast('Wishlist cleared', 'info');
  };

  if (!wishlistItems || wishlistItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6 bg-white text-slate-900">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400 border border-slate-200 shadow-sm">
          <Heart size={40} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Wishlist is Empty</h2>
          <p className="text-xs text-slate-500 mt-1">Explore our catalog and save your favorite tech gadgets for later.</p>
        </div>
        <Link
          to="/shop"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl inline-flex items-center gap-2 shadow-md hover:scale-[1.02] transition-all"
        >
          <span>Discover Products</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-white text-slate-900">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-3">
            My Saved Wishlist
            <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
              {wishlistItems.length} Saved
            </span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">Bookmark items to track price drops and availability</p>
        </div>

        <button
          onClick={handleClear}
          className="text-xs text-slate-500 hover:text-red-600 transition-colors font-semibold flex items-center gap-1"
        >
          <Trash2 size={14} /> Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {wishlistItems.map((prod) => (
          <ProductCard key={prod._id} product={prod} />
        ))}
      </div>
    </div>
  );
};
