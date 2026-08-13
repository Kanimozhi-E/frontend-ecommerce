import React, { useState, useEffect } from 'react';
import { getAllOrdersAdmin, updateOrderStatusAdmin, updateReturnStatusAdmin, approveRefundAdmin } from '../services/orderApi';
import { CheckCircle, XCircle, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await getAllOrdersAdmin();
      if (res.success && res.data?.orders) {
        setOrders(res.data.orders);
      }
    } catch (err) {
      console.warn('Failed to load admin orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatusAdmin(orderId, { orderStatus: newStatus });
      fetchOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleReturnStatusChange = async (orderId, newReturnStatus) => {
    try {
      await updateReturnStatusAdmin(orderId, newReturnStatus);
      fetchOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleApproveRefund = async (orderId, approve) => {
    const note = prompt(approve ? 'Enter admin approval note for refund cashback:' : 'Enter reason for rejecting refund:');
    if (note === null) return;
    try {
      const res = await approveRefundAdmin(orderId, approve, note);
      if (res.success) {
        alert(approve ? 'Refund approved & cashback processed!' : 'Refund request rejected.');
        fetchOrders();
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Order & Return Lifecycle Management</h1>
        <p className="text-xs text-gray-400 mt-1">Manage order fulfillment states (PLACED ➔ DELIVERED) and return lifecycles (REQUESTED ➔ COMPLETED)</p>
      </div>

      <div className="glass-card rounded-3xl border border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-dark-800/80 text-gray-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Order Lifecycle State</th>
                <th className="p-4">Return Lifecycle State</th>
                <th className="p-4">Refund / Action</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {orders.map((ord) => {
                const isPendingApproval = ord.orderStatus === 'Cancellation Requested' || ord.orderStatus === 'Return Requested' || ord.refundDetails?.refundStatus === 'Pending Admin Approval';

                return (
                  <tr key={ord._id} className="hover:bg-gray-800/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-brand-400">#{ord._id.slice(-8)}</td>
                    <td className="p-4">
                      <p className="font-bold text-white">{ord.user?.name || 'Customer'}</p>
                      <p className="text-[10px] text-gray-500">{ord.user?.email}</p>
                    </td>
                    <td className="p-4 font-bold text-white">₹{ord.totalPrice}</td>
                    
                    {/* Order Lifecycle Dropdown */}
                    <td className="p-4">
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                        className="bg-dark-800 text-white text-xs rounded-xl p-1.5 border border-gray-700 font-semibold"
                      >
                        <option value="PLACED">PLACED</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>

                    {/* Return Lifecycle Dropdown */}
                    <td className="p-4">
                      <select
                        value={ord.returnStatus || 'NOT_REQUESTED'}
                        onChange={(e) => handleReturnStatusChange(ord._id, e.target.value)}
                        className="bg-dark-800 text-amber-300 text-xs rounded-xl p-1.5 border border-amber-500/30 font-semibold"
                      >
                        <option value="NOT_REQUESTED">NOT_REQUESTED</option>
                        <option value="REQUESTED">REQUESTED</option>
                        <option value="APPROVED">APPROVED</option>
                        <option value="REJECTED">REJECTED</option>
                        <option value="PICKUP">PICKUP</option>
                        <option value="RECEIVED">RECEIVED</option>
                        <option value="REFUND_INITIATED">REFUND_INITIATED</option>
                        <option value="COMPLETED">COMPLETED</option>
                      </select>
                    </td>

                    {/* Refund / Approval Action */}
                    <td className="p-4">
                      {isPendingApproval ? (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleApproveRefund(ord._id, true)}
                            className="px-2.5 py-1 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg text-[11px] flex items-center gap-1 shadow-md"
                            title="Approve Refund & Process Cashback"
                          >
                            <CheckCircle size={13} /> Approve
                          </button>
                          <button
                            onClick={() => handleApproveRefund(ord._id, false)}
                            className="px-2 py-1 bg-red-950/40 hover:bg-red-900/60 text-red-400 font-bold rounded-lg text-[11px] border border-red-500/30"
                            title="Reject Request"
                          >
                            <XCircle size={13} /> Reject
                          </button>
                        </div>
                      ) : ord.refundDetails?.refundStatus === 'Refund Processed' || ord.returnStatus === 'COMPLETED' ? (
                        <span className="text-[10px] font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/30">
                          Cashback Processed
                        </span>
                      ) : (
                        <span className="text-[10px] text-gray-500">N/A</span>
                      )}
                    </td>
                    <td className="p-4 text-gray-500">
                      {new Date(ord.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
