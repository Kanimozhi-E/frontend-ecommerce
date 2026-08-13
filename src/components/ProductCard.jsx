import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Sparkles, Zap } from 'lucide-react';
import { RatingStars } from './RatingStars';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { toggleProduct, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      addToast('Please log in to add items to your cart.', 'warning');
      return navigate('/login');
    }
    try {
      await addItem(product._id, '', 1);
      addToast(`Added "${product.title}" to cart!`, 'success');
    } catch (err) {
      addToast(err.message || 'Failed to add item to cart', 'error');
    }
  };

  const handleBuyNow = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      addToast('Please log in to proceed with direct checkout.', 'warning');
      return navigate('/login');
    }
    try {
      await addItem(product._id, '', 1);
      addToast('Redirecting to direct checkout...', 'info');
      navigate('/checkout');
    } catch (err) {
      addToast(err.message || 'Failed to proceed to checkout', 'error');
    }
  };

  const handleToggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      addToast('Please log in to manage your wishlist.', 'warning');
      return navigate('/login');
    }
    try {
      await toggleProduct(product._id);
      const isNowWishlisted = !isInWishlist(product._id);
      addToast(
        isNowWishlisted ? `Added "${product.title}" to wishlist!` : `Removed "${product.title}" from wishlist`,
        isNowWishlisted ? 'success' : 'info'
      );
    } catch (err) {
      addToast(err.message || 'Failed to update wishlist', 'error');
    }
  };

  const isWishlisted = isInWishlist(product._id);
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const displayPrice = product.discountPrice > 0 ? product.discountPrice : product.price;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative overflow-hidden h-full">
      {/* Top Badges & Wishlist */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {discountPercent > 0 && (
          <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
            {discountPercent}% OFF
          </span>
        )}
        {product.isFeatured && (
          <span className="bg-blue-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm uppercase">
            <Sparkles size={9} /> Bestseller
          </span>
        )}
      </div>

      <button
        onClick={handleToggleWishlist}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-white transition-all shadow-sm focus:outline-none"
        title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <Heart size={16} className={isWishlisted ? 'fill-red-500 text-red-500' : ''} />
      </button>

      {/* Image Container */}
      <Link to={`/product/${product.slug || product._id}`} className="block relative aspect-square bg-slate-50 overflow-hidden p-4">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
            <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-md border border-red-200">
              OUT OF STOCK
            </span>
          </div>
        )}
      </Link>

      {/* Details & Actions */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white border-t border-slate-100">
        <div>
          <div className="text-[10px] font-bold text-blue-600 mb-1 tracking-wider uppercase">
            {product.category?.name || 'Electronics'}
          </div>

          <Link to={`/product/${product.slug || product._id}`}>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 line-clamp-2 transition-colors mb-2">
              {product.title}
            </h3>
          </Link>

          <RatingStars rating={product.rating} numReviews={product.numReviews} />
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-black text-slate-900">₹{displayPrice.toLocaleString('en-IN')}</span>
              {product.discountPrice > 0 && (
                <span className="text-[11px] text-slate-400 line-through">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="p-2 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 text-slate-700 transition-all disabled:opacity-50"
              title="Add to Cart"
              aria-label="Add to Cart"
            >
              <ShoppingBag size={16} />
            </button>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="px-2.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1 shadow-sm transition-all disabled:opacity-50"
              title="Buy Now"
            >
              <Zap size={14} className="fill-white" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
