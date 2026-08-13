import React, { useState, useEffect } from 'react';
import { User, MapPin, KeyRound, Plus, Trash2, ShieldCheck, Check, Gift, Tag, Sparkles, MessageSquare, Star, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { getCoupons } from '../services/couponApi';

export const ProfilePage = () => {
  const {
    user,
    updateUserProfile,
    changeUserPassword,
    addUserAddress,
    removeUserAddress
  } = useAuth();

  const [activeTab, setActiveTab] = useState('details');
  const [storeCoupons, setStoreCoupons] = useState([]);

  // Details Form
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [updating, setUpdating] = useState(false);
  const [detailsMsg, setDetailsMsg] = useState(null);

  // Security Form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changingPass, setChangingPass] = useState(false);
  const [passMsg, setPassMsg] = useState(null);

  // Address Form
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  useEffect(() => {
    const fetchActiveCoupons = async () => {
      try {
        const res = await getCoupons();
        if (res.success && res.data?.coupons) {
          setStoreCoupons(res.data.coupons);
        }
      } catch (err) {
        console.warn('Failed to fetch store coupons');
      }
    };
    fetchActiveCoupons();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setDetailsMsg(null);
    try {
      await updateUserProfile({ name, phone });
      setDetailsMsg({ type: 'success', text: 'Profile details updated successfully!' });
    } catch (err) {
      setDetailsMsg({ type: 'error', text: err.message });
    } finally {
      setUpdating(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setChangingPass(true);
    setPassMsg(null);
    try {
      await changeUserPassword({ currentPassword, newPassword });
      setPassMsg({ type: 'success', text: 'Password updated successfully!' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPassMsg({ type: 'error', text: err.message });
    } finally {
      setChangingPass(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      await addUserAddress(newAddr);
      setShowAddressForm(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const orderCount = user?.orderCount || 0;
  const totalSpent = user?.totalSpent || 0;
  const earnedCoupons = user?.earnedCoupons || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
        <User size={24} className="text-brand-400" /> My Account & Settings
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card & Navigation Tabs */}
        <div className="space-y-4">
          <div className="glass-card p-6 rounded-3xl border border-gray-800 text-center space-y-3">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
              alt={user?.name}
              className="w-20 h-20 rounded-2xl object-cover mx-auto ring-4 ring-brand-500/30"
            />
            <div>
              <h3 className="text-base font-bold text-white">{user?.name}</h3>
              <p className="text-xs text-gray-400 truncate">{user?.email}</p>
              <span className="inline-block mt-2 text-[10px] font-extrabold uppercase px-2.5 py-0.5 bg-brand-500/20 text-brand-400 rounded-full border border-brand-500/30">
                Subscribed VIP Member
              </span>
            </div>
          </div>

          <div className="glass-card p-2 rounded-2xl border border-gray-800 space-y-1 text-xs font-medium">
            <button
              onClick={() => setActiveTab('details')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2 transition-all ${
                activeTab === 'details' ? 'bg-brand-600 text-white font-bold' : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <User size={16} />
              <span>Personal Profile</span>
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2 transition-all ${
                activeTab === 'feedback' ? 'bg-brand-600 text-white font-bold' : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <MessageSquare size={16} />
              <span>My Feedback & Product Reviews</span>
            </button>
            <button
              onClick={() => setActiveTab('rewards')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2 transition-all ${
                activeTab === 'rewards' ? 'bg-brand-600 text-white font-bold' : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <Gift size={16} />
              <span>Subscriber Rewards & Coupons</span>
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2 transition-all ${
                activeTab === 'security' ? 'bg-brand-600 text-white font-bold' : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <KeyRound size={16} />
              <span>Security & Password</span>
            </button>
            <button
              onClick={() => setActiveTab('addresses')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center space-x-2 transition-all ${
                activeTab === 'addresses' ? 'bg-brand-600 text-white font-bold' : 'text-gray-400 hover:bg-gray-800'
              }`}
            >
              <MapPin size={16} />
              <span>Delivery Addresses</span>
            </button>
          </div>
        </div>

        {/* Content Pane */}
        <div className="md:col-span-2 glass-card p-6 rounded-3xl border border-gray-800">
          {activeTab === 'details' && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-gray-800 pb-3">
                Personal Information
              </h3>

              {detailsMsg && (
                <div className={`p-3 rounded-xl text-xs font-semibold ${
                  detailsMsg.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/30' : 'bg-red-500/10 text-red-400 border border-red-500/30'
                }`}>
                  {detailsMsg.text}
                </div>
              )}

              <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs">
                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-dark-800 text-white rounded-xl p-3 border border-gray-700 focus:outline-none focus:border-brand-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full bg-dark-800/50 text-gray-500 rounded-xl p-3 border border-gray-800 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full bg-dark-800 text-white rounded-xl p-3 border border-gray-700 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={updating}
                  className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl shadow-md transition-all"
                >
                  {updating ? 'Saving Changes...' : 'Save Profile'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="space-y-6">
              <div className="border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <MessageSquare size={18} className="text-brand-400" /> Customer Feedback & Review Hub
                </h3>
                <p className="text-xs text-gray-400 mt-1">Submit reviews for products you bought or leave order return feedback</p>
              </div>

              <div className="grid grid-cols-1 gap-4 text-xs">
                {/* Product Reviews Link */}
                <div className="p-4 rounded-2xl bg-dark-800/80 border border-brand-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white flex items-center gap-2">
                      <Star size={16} className="text-amber-400" /> Leave Product Ratings & Reviews
                    </h4>
                    <Link
                      to="/shop"
                      className="px-3 py-1.5 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl"
                    >
                      Browse Catalog to Review
                    </Link>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    Open any product page in the catalog to submit your 1-5 star ratings and comments. Verified purchase badges will be automatically attached!
                  </p>
                </div>

                {/* Return Feedback Link */}
                <div className="p-4 rounded-2xl bg-dark-800/80 border border-brand-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white flex items-center gap-2">
                      <RotateCcw size={16} className="text-amber-400" /> Order Return & Cancellation Feedback
                    </h4>
                    <Link
                      to="/orders"
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl"
                    >
                      View My Orders to Submit
                    </Link>
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    Have an issue with a delivered order? Go to My Orders to request a return, choose your feedback reason (defective, damaged, wrong item), and submit your request.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Gift size={18} className="text-amber-400" /> Subscriber Rewards & Coupons
                </h3>
                <span className="text-xs font-bold text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
                  {orderCount} Orders • ₹{totalSpent} Spent
                </span>
              </div>

              <div className="bg-gradient-to-r from-brand-950/40 via-dark-800 to-amber-950/40 p-4 rounded-2xl border border-brand-500/30 text-xs space-y-2">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <Sparkles size={16} className="text-amber-400" /> Active Store Coupons & Earned Rewards
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Below are all active promotional coupons created by the Admin, plus your personal order frequency rewards!
                </p>
              </div>

              {/* SECTION 1: ALL ACTIVE STORE COUPONS CREATED BY ADMIN */}
              <div className="space-y-3 text-xs">
                <h4 className="font-bold text-brand-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag size={14} /> Active Store Promotional Coupons ({storeCoupons.length}):
                </h4>

                {storeCoupons.length === 0 ? (
                  <p className="text-gray-500 italic text-[11px]">No public store coupons published yet.</p>
                ) : (
                  storeCoupons.map((c) => (
                    <div key={c._id} className="p-4 rounded-2xl bg-dark-800 border border-brand-500/30 text-white flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-extrabold text-amber-400 text-sm">{c.code}</span>
                          <span className="text-[10px] font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/30">
                            {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}
                          </span>
                        </div>
                        <p className="text-gray-300 font-medium">Storewide Promotional Coupon</p>
                        <p className="text-[11px] text-gray-400">
                          {c.minOrderAmount > 0 ? `Min Order: ₹${c.minOrderAmount}` : 'No minimum order required'}
                        </p>
                      </div>

                      <Link to="/cart" className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-md">
                        Apply at Cart
                      </Link>
                    </div>
                  ))
                )}
              </div>

              {/* SECTION 2: PERSONAL EARNED MILESTONE REWARDS */}
              {earnedCoupons.length > 0 && (
                <div className="space-y-3 text-xs pt-4 border-t border-gray-800">
                  <h4 className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Gift size={14} /> Your Personal Order Frequency Rewards ({earnedCoupons.length}):
                  </h4>

                  {earnedCoupons.map((c, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-dark-800/90 border border-amber-500/50 text-white flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono font-extrabold text-amber-400 text-sm">{c.code}</span>
                          <span className="text-[10px] font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/30">
                            {c.discountValue}% OFF
                          </span>
                        </div>
                        <p className="text-gray-300 font-medium">{c.description || 'Order Milestone Reward'}</p>
                        <p className="text-[11px] text-gray-400">Min Order: ₹{c.minOrderAmount} | Max Cap: ₹{c.maxDiscount}</p>
                      </div>

                      <Link to="/cart" className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-md">
                        Apply at Cart
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-gray-800 pb-3">
                Security & Password Management
              </h3>

              {passMsg && (
                <div className={`p-3 rounded-xl text-xs font-semibold ${
                  passMsg.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/30' : 'bg-red-500/10 text-red-400 border border-red-500/30'
                }`}>
                  {passMsg.text}
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-4 text-xs">
                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Current Password</label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-dark-800 text-white rounded-xl p-3 border border-gray-700 focus:outline-none focus:border-brand-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-semibold block mb-1">New Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-dark-800 text-white rounded-xl p-3 border border-gray-700 focus:outline-none focus:border-brand-500"
                    required
                    minLength={6}
                  />
                </div>

                <button
                  type="submit"
                  disabled={changingPass}
                  className="px-6 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl shadow-md transition-all"
                >
                  {changingPass ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <MapPin size={16} className="text-brand-400" /> Delivery Addresses
                </h3>
                <button
                  onClick={() => setShowAddressForm(!showAddressForm)}
                  className="text-xs text-brand-400 font-semibold flex items-center gap-1 hover:underline"
                >
                  <Plus size={14} /> Add Address
                </button>
              </div>

              {showAddressForm && (
                <form onSubmit={handleAddAddress} className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-dark-800/60 p-4 rounded-2xl border border-gray-700">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newAddr.fullName}
                    onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                    className="bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={newAddr.phone}
                    onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                    className="bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={newAddr.street}
                    onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                    className="md:col-span-2 bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={newAddr.city}
                    onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                    className="bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={newAddr.state}
                    onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                    className="bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={newAddr.pincode}
                    onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                    className="bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                  <button type="submit" className="md:col-span-2 py-2 bg-brand-600 text-white font-bold rounded-xl">
                    Save Address
                  </button>
                </form>
              )}

              <div className="space-y-2">
                {user?.addresses?.map((addr) => (
                  <div key={addr._id} className="p-3.5 rounded-2xl bg-dark-800/40 border border-gray-800 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-white">{addr.fullName} • {addr.phone}</p>
                      <p className="text-gray-400">{addr.street}, {addr.city}, {addr.state} - {addr.pincode}</p>
                    </div>
                    <button
                      onClick={() => removeUserAddress(addr._id)}
                      className="p-1.5 text-gray-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
