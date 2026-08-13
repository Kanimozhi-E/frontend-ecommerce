import React, { useState, useEffect } from 'react';
import { Tag, Plus, Trash2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { getCoupons, createCoupon, deleteCoupon } from '../services/couponApi';

export const AdminCouponsPage = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountValue, setDiscountValue] = useState(20);
  const [minOrderAmount, setMinOrderAmount] = useState(0);
  const [maxDiscount, setMaxDiscount] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchCouponsList = async () => {
    setLoading(true);
    try {
      const res = await getCoupons();
      if (res.success && res.data?.coupons) {
        setCoupons(res.data.coupons);
      }
    } catch (err) {
      console.warn('Failed to load coupons:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCouponsList();
  }, []);

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    setCreating(true);
    try {
      const res = await createCoupon({
        code: code.trim().toUpperCase(),
        discountType,
        discountValue: Number(discountValue),
        minOrderAmount: Number(minOrderAmount) || 0,
        maxDiscount: maxDiscount ? Number(maxDiscount) : null
      });

      if (res.success) {
        alert(`Coupon ${code.toUpperCase()} (${discountValue}% OFF) created successfully!`);
        setCode('');
        fetchCouponsList();
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteCoupon = async (id) => {
    if (!confirm('Are you sure you want to delete this coupon?')) return;
    try {
      const res = await deleteCoupon(id);
      if (res.success) {
        fetchCouponsList();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
          <Tag size={24} className="text-brand-400" /> Coupon & Promotional Code Management
        </h1>
        <p className="text-xs text-gray-400 mt-1">Create percentage-based discount codes for store checkouts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Coupon Form */}
        <div className="glass-card p-6 rounded-3xl border border-gray-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-gray-800 pb-3 flex items-center gap-2">
            <Plus size={16} className="text-brand-400" /> Create Percentage Coupon
          </h3>

          <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
            <div>
              <label className="text-gray-300 font-semibold block mb-1">Coupon Code:</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. SAVE20, FESTIVE25"
                className="w-full bg-dark-800 text-white rounded-xl p-3 border border-gray-700 font-mono focus:outline-none focus:border-brand-500"
                required
              />
            </div>

            <div>
              <label className="text-gray-300 font-semibold block mb-1">Discount Type:</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
                className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700 focus:outline-none font-semibold"
              >
                <option value="percentage">Percentage Off (%)</option>
                <option value="fixed">Fixed Flat Amount (₹)</option>
              </select>
            </div>

            <div>
              <label className="text-brand-300 font-bold block mb-1">
                {discountType === 'percentage' ? 'Discount Percentage (%):' : 'Flat Discount Amount (₹):'}
              </label>
              <input
                type="number"
                value={discountValue}
                onChange={(e) => setDiscountValue(e.target.value)}
                placeholder={discountType === 'percentage' ? 'e.g. 20 (for 20% OFF)' : 'e.g. 200 (for ₹200 OFF)'}
                className="w-full bg-dark-800 text-white font-bold text-sm rounded-xl p-3 border border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                required
                min={1}
                max={discountType === 'percentage' ? 100 : 100000}
              />
              <p className="text-[11px] text-gray-400 mt-1">
                {discountType === 'percentage'
                  ? `Reduces the entire cart subtotal by ${discountValue || 0}%.`
                  : `Reduces the cart subtotal by flat ₹${discountValue || 0}.`}
              </p>
            </div>

            <div>
              <label className="text-gray-400 font-medium block mb-1">Min Order Subtotal Threshold (₹) - Optional:</label>
              <input
                type="number"
                value={minOrderAmount}
                onChange={(e) => setMinOrderAmount(e.target.value)}
                placeholder="0 (No minimum order required)"
                className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={creating}
              className="w-full py-3 rounded-xl gradient-btn text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              {creating ? 'Publishing Coupon...' : `Publish ${discountValue || 0}% OFF Coupon`}
            </button>
          </form>
        </div>

        {/* Coupons List */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-gray-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-gray-800 pb-3 flex items-center justify-between">
            <span>Active Store Coupons ({coupons.length})</span>
          </h3>

          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <div key={n} className="h-16 bg-dark-800/50 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : coupons.length === 0 ? (
            <p className="text-xs text-gray-500 italic py-4">No promotional coupons created yet.</p>
          ) : (
            <div className="space-y-3">
              {coupons.map((c) => (
                <div
                  key={c._id}
                  className="p-4 rounded-2xl bg-dark-800/80 border border-gray-800 flex items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-extrabold text-brand-400 bg-brand-500/10 px-3 py-1 rounded-xl border border-brand-500/20 text-sm">
                        {c.code}
                      </span>
                      <span className="text-[10px] font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                        {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}
                      </span>
                    </div>

                    <p className="text-gray-400 text-[11px]">
                      Applies: <strong>{c.discountType === 'percentage' ? `${c.discountValue}% discount to cart subtotal` : `Flat ₹${c.discountValue} off`}</strong>
                      {c.minOrderAmount > 0 && ` | Min Order: ₹${c.minOrderAmount}`}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteCoupon(c._id)}
                    className="p-2 text-gray-500 hover:text-red-400 transition-colors bg-dark-900 rounded-xl border border-gray-700"
                    title="Delete Coupon"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
