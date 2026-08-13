import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, MapPin, CreditCard, ArrowRight, Plus, CheckCircle2, AlertCircle, Sparkles, Truck, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { CouponInput } from '../components/CouponInput';
import { createRazorpayOrder, verifyPaymentAndCreateOrder } from '../services/orderApi';

export const CheckoutPage = () => {
  const { user, addUserAddress } = useAuth();
  const { cart, totals } = useCart();
  const navigate = useNavigate();

  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [testSimModal, setTestSimModal] = useState(null);

  // New Address Form State
  const [newAddr, setNewAddr] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  const addresses = user?.addresses || [];
  const activeAddress = addresses[selectedAddressIndex];

  const handleAddNewAddress = async (e) => {
    e.preventDefault();
    try {
      await addUserAddress(newAddr);
      setShowAddressForm(false);
      setSelectedAddressIndex(addresses.length);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRazorpayPayment = async () => {
    if (!activeAddress) {
      alert('Please select or add a shipping address before proceeding.');
      return;
    }

    setLoading(true);
    try {
      const res = await createRazorpayOrder({ shippingAddress: activeAddress });

      if (!res.success || !res.data) {
        throw new Error(res.message || 'Failed to initialize Razorpay checkout');
      }

      const { orderId, razorpayOrderId, amount, currency, keyId } = res.data;

      if (!keyId || keyId.includes('mockkey') || keyId === 'rzp_test_mockkey12345') {
        setTestSimModal({
          orderId,
          razorpayOrderId,
          amount,
          currency,
          activeAddress
        });
        setLoading(false);
        return;
      }

      const options = {
        key: keyId,
        amount,
        currency,
        name: 'Nebula Prime',
        description: 'Order Checkout Payment',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80',
        order_id: razorpayOrderId,
        handler: async function (response) {
          try {
            const verifyRes = await verifyPaymentAndCreateOrder({
              orderId,
              razorpayOrderId: response.razorpay_order_id || razorpayOrderId,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              shippingAddress: activeAddress
            });

            if (verifyRes.success && verifyRes.data?.order) {
              navigate(`/order-success/${verifyRes.data.order._id}`);
            } else {
              alert(verifyRes.message || 'Payment verification failed');
            }
          } catch (err) {
            alert('Verification Error: ' + err.message);
          }
        },
        prefill: {
          name: activeAddress.fullName || user?.name,
          email: user?.email,
          contact: activeAddress.phone || user?.phone
        },
        theme: {
          color: '#2563eb'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert(err.message || 'Error processing checkout');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulatePaymentSuccess = async () => {
    if (!testSimModal) return;
    setLoading(true);
    try {
      const verifyRes = await verifyPaymentAndCreateOrder({
        orderId: testSimModal.orderId,
        razorpayOrderId: testSimModal.razorpayOrderId,
        razorpayPaymentId: 'pay_test_' + Date.now(),
        razorpaySignature: 'sig_test_' + Date.now(),
        shippingAddress: testSimModal.activeAddress
      });

      if (verifyRes.success && verifyRes.data?.order) {
        setTestSimModal(null);
        navigate(`/order-success/${verifyRes.data.order._id}`);
      } else {
        alert(verifyRes.message || 'Payment simulation failed');
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4 bg-white">
        <h2 className="text-2xl font-bold text-slate-900">Your Cart is Empty</h2>
        <button
          onClick={() => navigate('/shop')}
          className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
        >
          Return to Store
        </button>
      </div>
    );
  }

  const shippingFee = totals.subtotal > 1000 ? 0 : 50;
  const taxFee = Math.round(totals.subtotal * 0.18);
  const finalTotal = Math.max(0, totals.subtotal + taxFee + shippingFee - totals.discount);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 bg-white text-slate-900">
      {/* Step Progress Bar */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between max-w-2xl mx-auto text-xs font-bold text-slate-700">
          <div className="flex items-center space-x-2 text-blue-600">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">1</span>
            <span>Address</span>
          </div>
          <div className="h-0.5 w-12 bg-blue-200" />
          <div className="flex items-center space-x-2 text-blue-600">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">2</span>
            <span>Delivery</span>
          </div>
          <div className="h-0.5 w-12 bg-blue-200" />
          <div className="flex items-center space-x-2 text-blue-600 font-bold">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">3</span>
            <span>Payment</span>
          </div>
          <div className="h-0.5 w-12 bg-slate-300" />
          <div className="flex items-center space-x-2 text-slate-400">
            <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">4</span>
            <span>Confirmation</span>
          </div>
        </div>
      </div>

      <h1 className="text-2xl font-black text-slate-900">Secure Express Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Shipping & Address */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <MapPin size={16} className="text-blue-600" /> Shipping Address
              </h3>
              <button
                onClick={() => setShowAddressForm(!showAddressForm)}
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                <Plus size={14} /> Add Address
              </button>
            </div>

            {showAddressForm ? (
              <form onSubmit={handleAddNewAddress} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={newAddr.fullName}
                  onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                  className="bg-slate-50 text-slate-900 text-xs rounded-xl p-3 border border-slate-200"
                  required
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={newAddr.phone}
                  onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                  className="bg-slate-50 text-slate-900 text-xs rounded-xl p-3 border border-slate-200"
                  required
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  value={newAddr.street}
                  onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                  className="md:col-span-2 bg-slate-50 text-slate-900 text-xs rounded-xl p-3 border border-slate-200"
                  required
                />
                <input
                  type="text"
                  placeholder="City"
                  value={newAddr.city}
                  onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                  className="bg-slate-50 text-slate-900 text-xs rounded-xl p-3 border border-slate-200"
                  required
                />
                <input
                  type="text"
                  placeholder="State"
                  value={newAddr.state}
                  onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                  className="bg-slate-50 text-slate-900 text-xs rounded-xl p-3 border border-slate-200"
                  required
                />
                <input
                  type="text"
                  placeholder="Pincode"
                  value={newAddr.pincode}
                  onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                  className="bg-slate-50 text-slate-900 text-xs rounded-xl p-3 border border-slate-200"
                  required
                />
                <button
                  type="submit"
                  className="md:col-span-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl"
                >
                  Save Address
                </button>
              </form>
            ) : addresses.length === 0 ? (
              <p className="text-xs text-slate-500">No saved addresses found. Please add a shipping address above.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedAddressIndex(idx)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      selectedAddressIndex === idx
                        ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-900">{addr.fullName}</span>
                      {selectedAddressIndex === idx && <CheckCircle2 size={16} className="text-blue-600" />}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                    </p>
                    <p className="text-[11px] text-slate-500 font-semibold mt-1">📞 {addr.phone}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Delivery Method */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <Truck size={16} className="text-blue-600" /> Delivery Method
            </h3>
            <div className="p-3.5 bg-blue-50 rounded-2xl border border-blue-200 flex items-center justify-between text-xs font-bold text-blue-900">
              <div className="flex items-center gap-2">
                <Check size={16} className="text-blue-600" />
                <span>Express Courier Shipping (2-Day Delivery across India)</span>
              </div>
              <span className="text-green-700 font-black">{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
            </div>
          </div>

          {/* Order Items Preview */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Items in Order ({cart.items.length})
            </h3>
            <div className="space-y-3">
              {cart.items.map((item) => (
                <div key={item._id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=100&q=80'}
                      alt={item.product?.title}
                      className="w-12 h-12 object-cover rounded-xl bg-slate-100"
                    />
                    <div>
                      <p className="font-bold text-slate-900 line-clamp-1">{item.product?.title}</p>
                      <p className="text-[11px] text-slate-500">Qty: {item.quantity} × ₹{item.price}</p>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary & Payment Button */}
        <div className="space-y-6">
          <CouponInput />

          <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
              Payment Summary
            </h3>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-900 font-bold">₹{totals.subtotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between">
                <span>GST Tax (18%)</span>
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
                  <span>Coupon Savings</span>
                  <span>-₹{totals.discount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="border-t border-slate-200 pt-3 flex justify-between items-baseline">
                <span className="font-bold text-slate-900">Total Payable</span>
                <span className="text-xl font-black text-blue-600">₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={handleRazorpayPayment}
              disabled={loading || !activeAddress}
              className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50"
            >
              <CreditCard size={18} />
              <span>{loading ? 'Initializing Razorpay...' : 'Pay via Razorpay Gateway'}</span>
            </button>

            <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
              <ShieldCheck size={14} className="text-green-600" /> 256-Bit SSL Razorpay Encrypted
            </p>
          </div>
        </div>
      </div>

      {/* Razorpay Test Simulation Modal */}
      {testSimModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 border border-slate-200 shadow-2xl">
            <div className="flex items-center space-x-2 text-blue-600 font-bold text-sm">
              <Sparkles size={18} />
              <span>Razorpay Test Sandbox Simulator</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Order initialized successfully for amount <strong className="text-slate-900">₹{(testSimModal.amount / 100).toLocaleString('en-IN')}</strong>. Click below to simulate instant payment verification.
            </p>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setTestSimModal(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSimulatePaymentSuccess}
                disabled={loading}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md"
              >
                {loading ? 'Verifying...' : 'Simulate Success'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
