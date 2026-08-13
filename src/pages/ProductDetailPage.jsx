import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Bot, MessageSquare, Sparkles, Layers, ShoppingBag, Clock, Edit2, Trash2, ShieldCheck, Image as ImageIcon, Star } from 'lucide-react';
import { getProductById, getProductReviews, createReview, updateReview, deleteReview } from '../services/productApi';
import { getReviewSummary } from '../services/aiApi';
import { getSimilarProducts, getFrequentlyBoughtTogether, getRecentlyViewed } from '../services/recommendationApi';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { ImageGallery } from '../components/ImageGallery';
import { ProductDetails } from '../components/ProductDetails';
import { RatingStars } from '../components/RatingStars';
import { RatingDistribution } from '../components/RatingDistribution';
import { RecommendationSection } from '../components/RecommendationSection';
import api from '../services/api';

export const ProductDetailPage = () => {
  const { idOrSlug } = useParams();
  const { addItem } = useCart();
  const { toggleProduct, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [activeVariantImage, setActiveVariantImage] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [distribution, setDistribution] = useState({});
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [aiSummary, setAiSummary] = useState(null);
  
  // Recommendation States
  const [similarProducts, setSimilarProducts] = useState([]);
  const [frequentlyBought, setFrequentlyBought] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [recLoading, setRecLoading] = useState(true);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Review Form & Edit State
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchProductData = async () => {
    setLoading(true);
    setError(null);
    setActiveVariantImage(null);
    try {
      const res = await getProductById(idOrSlug);
      if (res.success && res.data?.product) {
        const prod = res.data.product;
        setProduct(prod);

        // Track viewed product in localStorage session history & MongoDB user profile
        try {
          const history = JSON.parse(localStorage.getItem('recentlyViewedProductIds') || '[]');
          const updated = [prod._id, ...history.filter(id => id !== prod._id)].slice(0, 10);
          localStorage.setItem('recentlyViewedProductIds', JSON.stringify(updated));

          if (user) {
            api.post('/auth/browsing-history', { productId: prod._id }).catch(() => {});
          }
        } catch (e) {
          console.warn('Error tracking viewed items:', e.message);
        }

        // Fetch product reviews & AI review summary independently
        try {
          const revRes = await getProductReviews(prod._id);
          if (revRes.success && revRes.data) {
            setReviews(revRes.data.reviews || []);
            setDistribution(revRes.data.distribution || {});
            setAverageRating(revRes.data.averageRating || prod.rating || 0);
            setTotalReviews(revRes.data.totalReviews || prod.numReviews || 0);
          }
        } catch (revErr) {
          console.warn('Failed to load product reviews:', revErr.message);
        }

        try {
          const sumRes = await getReviewSummary(prod._id);
          if (sumRes.success && sumRes.data) {
            setAiSummary(sumRes.data);
          }
        } catch (sumErr) {
          console.warn('Failed to load AI review summary:', sumErr.message);
        }

        // Fetch Recommendation Engine Datasets
        setRecLoading(true);
        const [simRes, freqRes, recentRes] = await Promise.all([
          getSimilarProducts(prod._id, 4),
          getFrequentlyBoughtTogether(prod._id, 4),
          getRecentlyViewed(JSON.parse(localStorage.getItem('recentlyViewedProductIds') || '[]').filter(id => id !== prod._id), 4)
        ]);

        if (simRes.success && simRes.data?.products) setSimilarProducts(simRes.data.products);
        if (freqRes.success && freqRes.data?.products) setFrequentlyBought(freqRes.data.products);
        if (recentRes.success && recentRes.data?.products) setRecentlyViewed(recentRes.data.products);
        setRecLoading(false);
      }
    } catch (err) {
      setError(err.message || 'Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [idOrSlug, user]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please log in to submit a review.');
      return;
    }
    if (!newComment.trim()) return;

    setSubmittingReview(true);
    try {
      const payload = {
        productId: product._id,
        rating: newRating,
        comment: newComment.trim(),
        images: imageUrl.trim() ? [imageUrl.trim()] : []
      };

      if (editingReviewId) {
        const res = await updateReview(editingReviewId, payload);
        if (res.success) {
          alert('Review updated successfully!');
          setEditingReviewId(null);
        }
      } else {
        const res = await createReview(payload);
        if (res.success) {
          alert('Review submitted successfully!');
        }
      }

      setNewComment('');
      setImageUrl('');
      setNewRating(5);
      await fetchProductData();
    } catch (err) {
      alert(err.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleEditClick = (rev) => {
    setEditingReviewId(rev._id);
    setNewRating(rev.rating);
    setNewComment(rev.comment);
    setImageUrl(rev.images?.[0] || '');
    window.scrollTo({ top: document.getElementById('review-form-section')?.offsetTop - 100, behavior: 'smooth' });
  };

  const handleDeleteClick = async (revId) => {
    if (!window.confirm('Are you sure you want to delete your review? This action cannot be undone.')) return;
    try {
      const res = await deleteReview(revId);
      if (res.success) {
        alert('Review deleted successfully.');
        await fetchProductData();
      }
    } catch (err) {
      alert(err.message || 'Failed to delete review');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-8 animate-pulse bg-white">
        <div className="h-8 bg-slate-200 rounded-xl w-48" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="h-96 bg-slate-100 rounded-3xl" />
          <div className="space-y-4">
            <div className="h-10 bg-slate-200 rounded-xl w-3/4" />
            <div className="h-6 bg-slate-100 rounded-xl w-1/4" />
            <div className="h-32 bg-slate-100 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4 bg-white">
        <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto text-2xl font-bold">
          !
        </div>
        <h2 className="text-xl font-bold text-slate-900">Product Not Found</h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto">{error || 'The requested product could not be located.'}</p>
        <Link to="/shop" className="inline-block px-6 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product._id);
  const galleryImages = activeVariantImage ? [activeVariantImage, ...product.images] : product.images;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-16 bg-white text-slate-900">
      {/* Product Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Gallery */}
        <ImageGallery images={galleryImages} activeImage={activeVariantImage} title={product.title} />

        {/* Right Info & Actions */}
        <ProductDetails
          product={product}
          isWishlisted={isFavorited}
          onAddToCart={(variant, qty) => addItem(product._id, variant, qty)}
          onBuyNow={(variant, qty) => navigate(`/checkout?buyNowId=${product._id}&variant=${encodeURIComponent(variant)}&quantity=${qty}`)}
          onToggleWishlist={() => toggleProduct(product._id)}
          onSelectVariantImage={(imgUrl) => setActiveVariantImage(imgUrl)}
        />
      </div>

      {/* Rating Breakdown & Analytics */}
      <section className="space-y-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Star size={20} className="text-amber-500 fill-amber-500" /> Ratings & Reviews Summary
        </h3>
        <RatingDistribution
          averageRating={averageRating}
          totalReviews={totalReviews}
          distribution={distribution}
        />
      </section>

      {/* AI Sentiment Review Summary */}
      {aiSummary && (
        <section className="p-6 rounded-3xl border border-blue-200 space-y-4 bg-gradient-to-r from-blue-50/60 via-white to-indigo-50/40 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <Bot size={18} />
              <span>AI REVIEW SENTIMENT ANALYSIS</span>
            </div>
            <span className="text-xs font-extrabold px-3 py-1 bg-blue-100 text-blue-800 rounded-full border border-blue-200">
              Consensus: {aiSummary.consensus}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
            "{aiSummary.summary}"
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-white p-3.5 rounded-2xl border border-green-200 shadow-xs">
              <span className="text-[11px] font-bold text-green-700 uppercase tracking-wider block mb-1">Key Customer Pros:</span>
              <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside font-medium">
                {aiSummary.pros?.map((pro, i) => <li key={i}>{pro}</li>)}
              </ul>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-red-200 shadow-xs">
              <span className="text-[11px] font-bold text-red-700 uppercase tracking-wider block mb-1">Considerations / Cons:</span>
              <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside font-medium">
                {aiSummary.cons?.map((con, i) => <li key={i}>{con}</li>)}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 2. Similar Products Section */}
      <RecommendationSection
        title="Similar Products You Might Like"
        subtitle="Matching items with comparable feature specs, brand quality, and price range"
        icon={Layers}
        products={similarProducts}
        loading={recLoading}
      />

      {/* 3. Frequently Bought Together Section */}
      <RecommendationSection
        title="Frequently Bought Together"
        subtitle="Customers who purchased this item also added these accessories to their order"
        icon={ShoppingBag}
        products={frequentlyBought}
        loading={recLoading}
      />

      {/* 4. Recently Viewed Section */}
      {recentlyViewed.length > 0 && (
        <RecommendationSection
          title="Recently Viewed"
          subtitle="Items you viewed earlier during this session"
          icon={Clock}
          products={recentlyViewed}
          loading={recLoading}
        />
      )}

      {/* Customer Reviews Section */}
      <section className="space-y-8" id="review-form-section">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare size={20} className="text-blue-600" /> Customer Reviews ({reviews.length})
          </h3>
        </div>

        {/* Customer Write / Edit Review Form */}
        {user ? (
          <form onSubmit={handleSubmitReview} className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Edit2 size={16} className="text-blue-600" />
                {editingReviewId ? 'Edit Your Submitted Review' : 'Write a Product Review'}
              </h4>
              {editingReviewId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingReviewId(null);
                    setNewComment('');
                    setImageUrl('');
                    setNewRating(5);
                  }}
                  className="text-xs text-slate-500 hover:text-slate-800 underline font-semibold"
                >
                  Cancel Editing
                </button>
              )}
            </div>

            {/* Rating Selector */}
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-slate-700">Your Rating:</span>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className="p-1 hover:scale-125 transition-transform"
                  >
                    <Star
                      size={20}
                      className={star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
                    />
                  </button>
                ))}
              </div>
              <span className="text-xs font-bold text-amber-600">({newRating} / 5 Stars)</span>
            </div>

            {/* Review Comment Input */}
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Describe your experience with this product..."
              rows={3}
              className="w-full bg-slate-50 text-slate-900 text-xs sm:text-sm rounded-2xl p-4 border border-slate-200 focus:outline-none focus:border-blue-600"
              required
            />

            {/* Optional Image URL Input */}
            <div className="flex items-center space-x-2 bg-slate-50 rounded-2xl p-2.5 border border-slate-200">
              <ImageIcon size={16} className="text-slate-400 shrink-0 ml-2" />
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Optional Review Image URL (e.g. https://images.unsplash.com/...)"
                className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submittingReview}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl transition-all shadow-md flex items-center justify-center space-x-2"
            >
              <span>{submittingReview ? 'Submitting...' : editingReviewId ? 'Save Changes' : 'Submit Review'}</span>
            </button>
          </form>
        ) : (
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center text-xs text-slate-600 font-medium">
            Please <Link to="/login" className="text-blue-600 font-bold hover:underline">log in</Link> to submit a customer review.
          </div>
        )}

        {/* Customer Review List */}
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-xs text-slate-400 italic text-center py-6">No customer feedback submitted yet for this product.</p>
          ) : (
            reviews.map((rev) => {
              const isOwner = user && (rev.user?._id === user.id || rev.user === user.id);

              return (
                <div key={rev._id} className="bg-white p-5 rounded-3xl border border-slate-200 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={rev.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                        alt={rev.userName}
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/30"
                      />
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-slate-900">{rev.userName}</span>
                          {rev.verifiedPurchase && (
                            <span className="text-[10px] text-green-700 bg-green-100 px-2 py-0.5 rounded-full border border-green-200 font-bold flex items-center gap-1">
                              <ShieldCheck size={12} /> Verified Purchase
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400">{new Date(rev.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <RatingStars rating={rev.rating} size="sm" />
                      {isOwner && (
                        <div className="flex items-center space-x-2 border-l border-slate-200 pl-3">
                          <button
                            onClick={() => handleEditClick(rev)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                            title="Edit Review"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(rev._id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-slate-100 transition-colors"
                            title="Delete Review"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    "{rev.comment}"
                  </p>

                  {/* Optional Review Images */}
                  {rev.images?.length > 0 && (
                    <div className="flex gap-2 pt-1 overflow-x-auto">
                      {rev.images.map((img, i) => (
                        <img
                          key={i}
                          src={img}
                          alt="Review attachment"
                          className="w-20 h-20 object-cover rounded-2xl border border-slate-200 bg-slate-50"
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
