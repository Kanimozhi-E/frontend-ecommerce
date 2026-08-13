import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, Layers, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { CouponInput } from '../components/CouponInput';
import { ConfirmModal } from '../components/ConfirmModal';
import { getFrequentlyBoughtTogether, getRecommendedForYou } from '../services/recommendationApi';
import { RecommendationSection } from '../components/RecommendationSection';

export const CartPage = () => {
  const { cart, totals, updateQuantity, removeItem, clearAllCart } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [isConfirmClearOpen, setIsConfirmClearOpen] = useState(false);
  const [crossSellProducts, setCrossSellProducts] = useState([]);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [recLoading, setRecLoading] = useState(true);

  useEffect(() => {
    const fetchCartRecommendations = async () => {
      setRecLoading(true);
      try {
        const firstProductId = cart?.items?.[0]?.product?._id;
        
        if (firstProductId) {
          const freqRes = await getFrequentlyBoughtTogether(firstProductId, 4);
          if (freqRes.success && freqRes.data?.products) {
            setCrossSellProducts(freqRes.data.products);
          }
        }

        const recRes = await getRecommendedForYou(4);
        if (recRes.success && recRes.data?.products) {
          setRecommendedProducts(recRes.data.products);
        }
      } catch (err) {
        console.warn('Failed to load cart recommendations:', err.message);
      } finally {
        setRecLoading(false);
      }
    };

    fetchCartRecommendations();
  }, [cart]);

  const handleConfirmClear = () => {
    clearAllCart();
    setIsConfirmClearOpen(false);
    addToast('Shopping cart cleared', 'info');
  };

  const handleRemoveItem = (itemId, itemTitle) => {
    removeItem(itemId);
    addToast(`Removed "${itemTitle}" from cart`, 'info');
  };

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6 bg-white text-slate-900">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400 border border-slate-200 shadow-sm">
          <ShoppingBag size={40} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Shopping Cart is Empty</h2>
          <p className="text-xs text-slate-500 mt-1">Discover top-rated tech and audio accessories to add to your order.</p>
        </div>
        <Link
          to="/shop"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl inline-flex items-center gap-2 shadow-md hover:scale-[1.02] transition-all"
        >
          <span>Explore Store Catalog</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const shippingFee = totals.subtotal > 1000 ? 0 : 50;
  const taxFee = Math.round(totals.subtotal * 0.18);
  const finalTotal = Math.max(0, totals.subtotal + taxFee + shippingFee - totals.discount);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12 bg-white text-slate-900">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-3">
          Shopping Cart
          <span className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded-full border border-blue-200">
            {cart.items.length} Unique Items
          </span>
        </h1>
        <button
          onClick={() => setIsConfirmClearOpen(true)}
          className="text-xs text-slate-500 hover:text-red-600 transition-colors font-semibold flex items-center gap-1"
        >
          <Trash2 size={14} /> Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item._id}
              className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4 shadow-sm"
            >
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <img
                  src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80'}
                  alt={item.product?.title}
                  className="w-16 h-16 object-cover rounded-xl bg-slate-100 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${item.product?.slug || item.product?._id}`}
                    className="text-sm font-bold text-slate-900 hover:text-blue-600 truncate block"
                  >
                    {item.product?.title || 'Product'}
                  </Link>
                  {item.variantName && (
                    <span className="text-xs text-slate-500 block mt-0.5">{item.variantName}</span>
                  )}
                  <span className="text-xs font-bold text-blue-600 mt-1 block">
                    ₹{item.price}
                  </span>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center space-x-2 bg-slate-100 rounded-xl p-1 border border-slate-200">
                <button
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  className="w-7 h-7 rounded-lg bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs border border-slate-200"
                >
                  -
                </button>
                <span className="px-2 text-xs font-bold text-slate-900">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="w-7 h-7 rounded-lg bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs border border-slate-200"
                >
                  +
                </button>
              </div>

              {/* Item Subtotal & Delete */}
              <div className="text-right min-w-[80px]">
                <div className="text-sm font-bold text-slate-900">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
                <button
                  onClick={() => handleRemoveItem(item._id, item.product?.title || 'Product')}
                  className="text-slate-400 hover:text-red-600 transition-colors mt-1 p-1"
                  title="Remove Item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary & Checkout */}
        <div className="space-y-6">
          <CouponInput />

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Order Summary
            </h3>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-900 font-bold">₹{totals.subtotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Tax (18% GST)</span>
                <span className="text-slate-900 font-bold">₹{taxFee.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="text-slate-900 font-bold">
                  {shippingFee === 0 ? <strong className="text-green-700">FREE</strong> : `₹${shippingFee}`}
                </span>
              </div>

              {totals.discount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>Coupon Discount</span>
                  <span>-₹{totals.discount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="border-t border-slate-200 pt-3 flex justify-between items-baseline text-sm">
                <span className="font-bold text-slate-900">Total Amount</span>
                <span className="text-xl font-black text-blue-600">₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] transition-all"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Frequently Bought Together Cross-Sell Section */}
      {crossSellProducts.length > 0 && (
        <RecommendationSection
          title="Frequently Bought Together With Items In Your Cart"
          subtitle="Customers often add these complementary accessories before checking out"
          icon={Layers}
          products={crossSellProducts}
          loading={recLoading}
        />
      )}

      {/* Recommended For You Section */}
      <RecommendationSection
        title="More Recommendations For You"
        subtitle="Popular items based on top store trends and category interests"
        icon={Heart}
        products={recommendedProducts}
        loading={recLoading}
      />

      {/* Confirm Clear Modal */}
      <ConfirmModal
        isOpen={isConfirmClearOpen}
        title="Clear Shopping Cart"
        description="Are you sure you want to remove all items from your shopping cart?"
        confirmText="Clear Cart"
        confirmVariant="danger"
        onConfirm={handleConfirmClear}
        onCancel={() => setIsConfirmClearOpen(false)}
      />
    </div>
  );
};
