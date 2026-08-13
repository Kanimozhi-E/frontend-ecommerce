import React, { useState, useEffect } from 'react';
import { MessageSquare, Star, Trash2, RotateCcw } from 'lucide-react';
import { RatingStars } from '../components/RatingStars';
import { getAllOrdersAdmin } from '../services/orderApi';
import api from '../services/api';

export const AdminFeedbackPage = () => {
  const [activeTab, setActiveTab] = useState('reviews');
  const [reviews, setReviews] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedbackData = async () => {
    setLoading(true);
    try {
      const [revRes, ordRes] = await Promise.all([
        api.get('/products/reviews/admin/all'),
        getAllOrdersAdmin()
      ]);

      if (revRes.success && revRes.data?.reviews) {
        setReviews(revRes.data.reviews);
      }
      if (ordRes.success && ordRes.data?.orders) {
        setOrders(ordRes.data.orders);
      }
    } catch (err) {
      console.warn('Failed to load feedback:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbackData();
  }, []);

  const handleDeleteReview = async (id) => {
    if (!confirm('Are you sure you want to delete this customer review?')) return;
    try {
      const res = await api.delete(`/products/reviews/admin/${id}`);
      if (res.success) {
        setReviews((prev) => prev.filter((r) => r._id !== id));
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // ONLY include orders where customer ACTUALLY provided return/cancellation feedback reasons
  const returnFeedbacks = orders.filter(
    (o) => (o.returnReason && o.returnReason.trim().length > 0) || (o.cancellationReason && o.cancellationReason.trim().length > 0)
  );

  return (
    <div className="space-y-8 bg-white text-slate-900">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3">
          <MessageSquare size={24} className="text-blue-600" /> Customer Feedback & Reviews Center
        </h1>
        <p className="text-xs text-slate-500 mt-1">Review customer ratings, comments, and order return feedback</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-3 border-b border-slate-200 pb-3 text-xs font-bold">
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'reviews'
              ? 'bg-blue-600 text-white shadow-md font-bold'
              : 'bg-slate-100 text-slate-600 hover:text-slate-900'
          }`}
        >
          <Star size={16} /> Product Reviews & Ratings ({reviews.length})
        </button>
        <button
          onClick={() => setActiveTab('returns')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            activeTab === 'returns'
              ? 'bg-blue-600 text-white shadow-md font-bold'
              : 'bg-slate-100 text-slate-600 hover:text-slate-900'
          }`}
        >
          <RotateCcw size={16} /> Return & Cancellation Feedback ({returnFeedbacks.length})
        </button>
      </div>

      {/* Tab 1: Product Reviews */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500 text-xs italic shadow-sm">
              No customer feedback submitted yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div key={rev._id} className="bg-white p-5 rounded-3xl border border-slate-200 space-y-3 relative shadow-sm hover:border-blue-300 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={rev.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                        alt={rev.userName}
                        className="w-10 h-10 rounded-xl object-cover ring-2 ring-blue-500/30"
                      />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{rev.userName}</p>
                        <p className="text-[10px] text-slate-500">{rev.user?.email}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteReview(rev._id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                      title="Delete Review"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
                    <div className="flex items-center space-x-2 truncate">
                      {rev.product?.images?.[0] && (
                        <img src={rev.product.images[0]} alt="" className="w-8 h-8 rounded-lg object-cover" />
                      )}
                      <span className="text-xs font-semibold text-slate-800 truncate max-w-[200px]">
                        {rev.product?.title || 'Product'}
                      </span>
                    </div>
                    <RatingStars rating={rev.rating} size="sm" />
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-100">
                    <span className="text-green-700 font-bold bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                      Verified Customer Purchase
                    </span>
                    <span>{new Date(rev.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Return & Cancellation Feedback */}
      {activeTab === 'returns' && (
        <div className="space-y-4">
          {returnFeedbacks.length === 0 ? (
            <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500 text-xs italic shadow-sm">
              No return or cancellation feedback submitted by customers yet.
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Feedback Type</th>
                    <th className="p-4">Customer Feedback Reason</th>
                    <th className="p-4">Refund Status</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {returnFeedbacks.map((ord) => (
                    <tr key={ord._id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 font-mono font-bold text-blue-600">#{ord._id.slice(-8)}</td>
                      <td className="p-4">
                        <p className="font-bold text-slate-900">{ord.user?.name || 'Customer'}</p>
                        <p className="text-[10px] text-slate-500">{ord.user?.email}</p>
                      </td>
                      <td className="p-4">
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          ord.orderStatus === 'CANCELLED'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {ord.orderStatus === 'CANCELLED' ? 'Cancellation' : `Return (${ord.returnStatus})`}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-slate-800 max-w-xs">
                        {ord.returnReason || ord.cancellationReason}
                      </td>
                      <td className="p-4 font-semibold text-green-600">
                        {ord.refundDetails?.refundStatus || 'Pending'}
                      </td>
                      <td className="p-4 text-slate-500">
                        {new Date(ord.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
