import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, ArrowRight, Truck } from 'lucide-react';
import { getOrderById } from '../services/orderApi';

export const OrderSuccessPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrderById(orderId);
        if (res.success && res.data?.order) {
          setOrder(res.data.order);
        }
      } catch (err) {
        console.warn('Failed to load order:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-8">
      <div className="w-20 h-20 bg-green-500/10 text-green-400 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
        <CheckCircle2 size={48} />
      </div>

      <div>
        <h1 className="text-3xl font-extrabold text-white">Payment Confirmed & Order Placed!</h1>
        <p className="text-xs text-gray-400 mt-2">
          Order ID: <strong className="text-brand-400">{orderId}</strong>
        </p>
      </div>

      {order && (
        <div className="glass-card p-6 rounded-3xl border border-gray-800 text-left space-y-4 max-w-xl mx-auto">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">Tracking Number</span>
            <span className="text-xs font-mono font-bold text-brand-400 flex items-center gap-1">
              <Truck size={14} /> {order.trackingNumber}
            </span>
          </div>

          <div className="space-y-2 text-xs text-gray-300">
            {order.orderItems?.map((item, idx) => (
              <div key={idx} className="flex justify-between py-1">
                <span>{item.title} (x{item.quantity})</span>
                <span className="font-bold text-white">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-3 flex justify-between items-baseline">
            <span className="text-xs font-bold text-gray-300">Total Paid</span>
            <span className="text-lg font-extrabold text-green-400">₹{order.totalPrice?.toLocaleString('en-IN')}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to="/orders"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl gradient-btn text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
        >
          <Package size={16} />
          <span>Track Order History</span>
        </Link>
        <Link
          to="/shop"
          className="w-full sm:w-auto px-6 py-3 rounded-2xl glass-card text-gray-300 hover:text-white text-xs font-bold border border-gray-700 flex items-center justify-center gap-2"
        >
          <span>Continue Shopping</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};
