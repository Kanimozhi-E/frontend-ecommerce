import React, { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle2, AlertCircle, RefreshCw, Sparkles, Clock, ShieldCheck, X } from 'lucide-react';
import { getMyOrders, cancelOrder, requestReturn } from '../services/orderApi';
import { OrderTrackingTimeline } from '../components/OrderTrackingTimeline';

const RETURN_REASONS = [
  'Defective Product / Not Working',
  'Wrong Item Received',
  'Item Damaged in Transit',
  'Size or Specs Mismatch',
  'No Longer Needed'
];

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Return Modal State
  const [returnModalOrder, setReturnModalOrder] = useState(null);
  const [selectedReturnReason, setSelectedReturnReason] = useState(RETURN_REASONS[0]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await getMyOrders();
      if (res.success && res.data?.orders) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.warn('Failed to load orders:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (orderId) => {
    const reason = prompt('Please enter cancellation reason:');
    if (!reason) return;
    try {
      const res = await cancelOrder(orderId, reason);
      if (res.success) {
        alert('Order cancelled successfully.');
        fetchOrders();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const submitReturnRequest = async (e) => {
    e.preventDefault();
    if (!returnModalOrder) return;

    try {
      const res = await requestReturn(returnModalOrder._id, selectedReturnReason);
      if (res.success) {
        alert('Return request submitted successfully. Return Status: REQUESTED.');
        setReturnModalOrder(null);
        fetchOrders();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const isEligibleForCancel = (status) => {
    const norm = (status || '').toUpperCase();
    return ['PLACED', 'CONFIRMED', 'PROCESSING', 'PENDING'].includes(norm);
  };

  const isEligibleForReturn = (status) => {
    const norm = (status || '').toUpperCase();
    return norm === 'DELIVERED';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 bg-white text-slate-900">
      <h1 className="text-2xl font-black text-slate-900 flex items-center gap-3">
        <Package size={24} className="text-blue-600" /> My Orders & Shipment Tracking
      </h1>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="bg-white rounded-2xl p-6 h-40 animate-pulse border border-slate-200 shadow-sm" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3 shadow-sm">
          <Package size={40} className="mx-auto text-slate-400 mb-2" />
          <p className="text-slate-600 text-sm font-semibold">You have not placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((ord) => {
            const canCancel = isEligibleForCancel(ord.orderStatus);
            const canReturn = isEligibleForReturn(ord.orderStatus) && (!ord.returnStatus || ord.returnStatus === 'NOT_REQUESTED');

            return (
              <div key={ord._id} className="bg-white p-6 rounded-3xl border border-slate-200 space-y-6 shadow-sm">
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs">
                  <div>
                    <span className="text-slate-500">Order ID: </span>
                    <strong className="text-slate-900 font-mono">{ord._id}</strong>
                    <span className="text-slate-400 ml-3">{new Date(ord.createdAt).toLocaleDateString()}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                      ord.orderStatus === 'DELIVERED' || ord.orderStatus === 'Delivered' ? 'bg-green-100 text-green-700 border border-green-200' :
                      ord.orderStatus === 'CANCELLED' || ord.orderStatus === 'Cancelled' ? 'bg-red-100 text-red-700 border border-red-200' :
                      'bg-blue-100 text-blue-700 border border-blue-200'
                    }`}>
                      Order State: {ord.orderStatus}
                    </span>
                  </div>
                </div>

                {/* Visual Order & Return Tracking Stepper Timeline */}
                <OrderTrackingTimeline
                  orderStatus={ord.orderStatus}
                  returnStatus={ord.returnStatus}
                  trackingNumber={ord.trackingNumber}
                />

                {/* Items List */}
                <div className="space-y-3">
                  {ord.orderItems?.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=100&q=80'}
                          alt={item.title}
                          className="w-10 h-10 object-cover rounded-lg bg-slate-100"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{item.title}</p>
                          <p className="text-slate-500">Qty: {item.quantity} {item.variantName && `• ${item.variantName}`}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                {/* Order Footer & Actions */}
                <div className="border-t border-slate-100 pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="text-slate-500">Payment: </span>
                    <span className="text-green-700 font-bold">{ord.paymentStatus || 'Completed'} ({ord.paymentMethod})</span>
                  </div>

                  <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                    <span className="text-sm font-black text-slate-900 mr-2">
                      Total: ₹{ord.totalPrice?.toLocaleString('en-IN')}
                    </span>

                    {canCancel && (
                      <button
                        onClick={() => handleCancel(ord._id)}
                        className="px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-xl border border-red-200 transition-colors"
                      >
                        Cancel Order
                      </button>
                    )}

                    {canReturn && (
                      <button
                        onClick={() => { setReturnModalOrder(ord); setSelectedReturnReason(RETURN_REASONS[0]); }}
                        className="px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold rounded-xl border border-amber-200 transition-colors"
                      >
                        Request Return
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Select Return Reason Modal */}
      {returnModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white p-6 rounded-3xl max-w-md w-full border border-slate-200 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Package size={16} className="text-amber-600" /> Return Request & Reason
              </h3>
              <button onClick={() => setReturnModalOrder(null)} className="text-slate-400 hover:text-slate-800">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={submitReturnRequest} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-700 font-bold block mb-2">Select Reason for Return:</label>
                <select
                  value={selectedReturnReason}
                  onChange={(e) => setSelectedReturnReason(e.target.value)}
                  className="w-full bg-slate-50 text-slate-900 rounded-xl p-3 border border-slate-200 focus:outline-none focus:border-amber-600"
                >
                  {RETURN_REASONS.map((reason) => (
                    <option key={reason} value={reason}>{reason}</option>
                  ))}
                </select>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-600">
                <p className="font-bold text-slate-900">Return Policy Note:</p>
                <p className="mt-1">Once approved by Admin, courier pickup will be scheduled. Refund cashback (₹{returnModalOrder.totalPrice}) will be processed upon pickup & receipt.</p>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-md"
              >
                Submit Return Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
