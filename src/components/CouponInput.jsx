import React, { useState, useEffect } from 'react';
import { Tag, Check, X, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getCoupons } from '../services/couponApi';

export const CouponInput = () => {
  const { cart, applyCouponCode, removeCouponCode } = useCart();
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [availableCoupons, setAvailableCoupons] = useState([]);

  useEffect(() => {
    const fetchActiveCoupons = async () => {
      try {
        const res = await getCoupons();
        if (res.success && res.data?.coupons) {
          setAvailableCoupons(res.data.coupons);
        }
      } catch (err) {
        console.warn('Failed to load active coupons:', err.message);
      }
    };
    fetchActiveCoupons();
  }, []);

  const handleApply = async (e, couponToApply) => {
    if (e) e.preventDefault();
    const targetCode = couponToApply || code.trim();
    if (!targetCode) return;

    setLoading(true);
    setMessage(null);
    try {
      await applyCouponCode(targetCode.toUpperCase());
      setMessage({ type: 'success', text: `Coupon '${targetCode.toUpperCase()}' applied successfully!` });
      setCode('');
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    try {
      await removeCouponCode();
      setMessage(null);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="glass-card p-4 rounded-2xl border border-gray-800 space-y-3">
      <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-1.5">
        <Tag size={14} className="text-brand-400" /> Promo & Discount Coupons
      </h4>

      {cart?.couponCode ? (
        <div className="flex items-center justify-between p-3 rounded-xl bg-brand-500/10 border border-brand-500/30">
          <div className="flex items-center space-x-2">
            <Check size={16} className="text-brand-400" />
            <span className="text-xs font-mono font-extrabold text-brand-300 uppercase">{cart.couponCode}</span>
            <span className="text-xs font-bold text-green-400">(-₹{cart.discountAmount})</span>
          </div>
          <button
            onClick={handleRemove}
            className="p-1 text-gray-400 hover:text-red-400 transition-colors"
            title="Remove Coupon"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <form onSubmit={(e) => handleApply(e)} className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter Promo Code..."
            className="flex-1 bg-dark-800 text-white placeholder-gray-500 text-xs font-mono rounded-xl px-3 py-2 border border-gray-700 focus:outline-none focus:border-brand-500 uppercase"
          />
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="px-4 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all shadow-md"
          >
            Apply
          </button>
        </form>
      )}

      {message && (
        <p className={`text-xs font-semibold ${message.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
          {message.text}
        </p>
      )}

      {/* Interactive Active Coupons Banner */}
      {!cart?.couponCode && availableCoupons.length > 0 && (
        <div className="pt-2 border-t border-gray-800 space-y-2">
          <span className="text-[11px] font-bold text-brand-400 uppercase tracking-wider flex items-center gap-1">
            <Sparkles size={12} /> Available Store Coupons (Click to Apply):
          </span>
          <div className="flex flex-wrap gap-2">
            {availableCoupons.map((c) => (
              <button
                key={c._id}
                type="button"
                onClick={() => handleApply(null, c.code)}
                className="px-2.5 py-1.5 rounded-xl bg-dark-800 hover:bg-brand-950/60 border border-brand-500/40 text-left transition-all flex items-center gap-2 group"
              >
                <span className="font-mono font-extrabold text-amber-400 text-xs group-hover:scale-105">
                  {c.code}
                </span>
                <span className="text-[10px] font-bold text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded-md">
                  {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
