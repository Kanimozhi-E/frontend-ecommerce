import React, { useState } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  Sparkles,
  Bot,
  LogOut,
  ShieldCheck,
  PackageCheck,
  Package,
  ShoppingCart,
  MessageSquare,
  Users,
  Menu,
  X,
  ChevronDown,
  Truck,
  HelpCircle,
  Store,
  Tag
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { AIAssistantModal } from './AIAssistantModal';
import { NotificationDropdown } from './NotificationDropdown';

export const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCat, setSelectedCat] = useState(searchParams.get('category') || 'All');
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activeCategoryParam = searchParams.get('category') || '';
  const activeDiscountParam = searchParams.get('discount');
  const activeSortParam = searchParams.get('sort');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      let url = `/shop?search=${encodeURIComponent(searchQuery.trim())}`;
      if (selectedCat !== 'All') {
        url += `&category=${encodeURIComponent(selectedCat)}`;
      }
      navigate(url);
    }
  };

  const isCategoryActive = (catName) => {
    if (!catName && location.pathname === '/shop' && !activeCategoryParam && !activeDiscountParam && !activeSortParam) {
      return true;
    }
    return activeCategoryParam.toLowerCase() === catName.toLowerCase();
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm transition-all">
        {/* 1. TOP UTILITY BAR (Spacious & Clean) */}
        <div className="bg-slate-100/90 border-b border-slate-200/80 py-2 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-600 font-medium">
            <div className="flex items-center space-x-2.5">
              <Truck size={15} className="text-blue-600 shrink-0" />
              <span>Free Express Delivery on orders <strong className="text-slate-900 font-bold">₹499+</strong></span>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {isAdmin && (
                <Link to="/admin/orders" className="hover:text-amber-700 text-amber-600 transition-colors flex items-center gap-1.5 font-bold bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                  <ShieldCheck size={14} className="text-amber-600" />
                  <span>Admin Orders Portal</span>
                </Link>
              )}
              <Link to="/orders" className="hover:text-blue-600 transition-colors flex items-center gap-1.5 font-semibold">
                <PackageCheck size={14} className="text-slate-400" />
                <span>Track Order</span>
              </Link>
              <Link to="/register" className="hover:text-blue-600 transition-colors flex items-center gap-1.5 font-semibold">
                <Store size={14} className="text-slate-400" />
                <span>Become a Seller</span>
              </Link>
              <Link to="/ai-assistant" className="hover:text-blue-600 transition-colors flex items-center gap-1.5 font-semibold">
                <HelpCircle size={14} className="text-slate-400" />
                <span>Help & Support</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 2. MAIN HEADER BAR (Expanded Height & Spacious Gaps) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between gap-6 lg:gap-10">
            {/* Logo with Generous Breathing Room */}
            <Link to="/" className="flex items-center space-x-3 shrink-0 mr-4 lg:mr-8">
              <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/25">
                <Sparkles size={22} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 uppercase leading-none">
                  NEBULA<span className="text-blue-600">PRIME</span>
                </span>
                <span className="text-[11px] font-bold text-slate-400 tracking-widest mt-0.5">
                  ELECTRONICS MARKETPLACE
                </span>
              </div>
            </Link>

            {/* 3. DOMINANT SPACIOUS SEARCH BAR */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-2xl lg:max-w-3xl items-center">
              <div className="flex w-full h-12 rounded-2xl border border-slate-300 bg-slate-50 focus-within:bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 transition-all overflow-hidden shadow-xs items-center">
                {/* Visual Category Selector */}
                <div className="relative border-r border-slate-300 bg-slate-100 hover:bg-slate-200/80 transition-colors flex items-center h-full">
                  <select
                    value={selectedCat}
                    onChange={(e) => setSelectedCat(e.target.value)}
                    className="bg-transparent text-slate-800 font-bold text-xs pl-4 pr-8 py-3 focus:outline-none cursor-pointer appearance-none"
                  >
                    <option value="All">All Categories</option>
                    <option value="Audio & Acoustics">Audio</option>
                    <option value="Computers & Laptops">Computers</option>
                    <option value="Smart Wearables">Wearables</option>
                    <option value="Electronics & Gear">Electronics</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 text-slate-500 pointer-events-none" />
                </div>

                {/* Input Field */}
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more..."
                  className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-xs sm:text-sm px-5 py-3 focus:outline-none font-medium"
                />

                {/* Search Button */}
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 h-full font-bold flex items-center justify-center transition-colors shrink-0"
                  aria-label="Search"
                >
                  <Search size={19} />
                </button>
              </div>
            </form>

            {/* Right Action Controls Group */}
            <div className="flex items-center space-x-3 sm:space-x-5 shrink-0">
              {/* ADMIN QUICK ACCESS BUTTON */}
              {isAdmin && (
                <Link
                  to="/admin/orders"
                  className="flex items-center space-x-2 px-3.5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-sm transition-all active:scale-95 shrink-0"
                  title="Go to Admin Orders Management"
                >
                  <ShieldCheck size={16} />
                  <span className="hidden sm:inline">Admin Orders</span>
                </Link>
              )}

              {/* 4. AI ASSISTANT SECONDARY CTA PILL */}
              <button
                onClick={() => setIsAIModalOpen(true)}
                className="hidden lg:flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-extrabold shadow-xs transition-all active:scale-95 shrink-0"
                title="Open AI Product Recommendation Assistant"
              >
                <Sparkles size={15} className="text-indigo-600" />
                <span>AI Assistant</span>
              </button>

              {/* 5. WISHLIST AND CART */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                <Link
                  to="/wishlist"
                  className="relative p-3 text-slate-700 hover:text-blue-600 rounded-2xl hover:bg-slate-100 transition-all"
                  title="Wishlist"
                >
                  <Heart size={22} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <Link
                  to="/cart"
                  className="relative p-3 text-slate-700 hover:text-blue-600 rounded-2xl hover:bg-slate-100 transition-all"
                  title="Shopping Cart"
                >
                  <ShoppingBag size={22} />
                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                      {itemCount}
                    </span>
                  )}
                </Link>

                {user && <NotificationDropdown />}
              </div>

              {/* 6. LOGIN / SIGN UP AUTH GROUP */}
              {user ? (
                <div className="relative pl-2">
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center space-x-2 p-1.5 rounded-2xl hover:bg-slate-100 transition-colors"
                  >
                    <img
                      src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                      alt={user.name}
                      className="w-9 h-9 rounded-xl object-cover ring-2 ring-blue-500/40"
                    />
                  </button>

                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in duration-150">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        <span className={`inline-block mt-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          isAdmin ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {user.role}
                        </span>
                      </div>

                      <div className="py-1 text-xs text-slate-700">
                        {isAdmin && (
                          <div className="px-2 py-1.5 space-y-1 mb-1 border-b border-slate-100 bg-slate-50/80 rounded-xl mx-2">
                            <p className="text-[10px] font-extrabold uppercase text-slate-400 px-2 tracking-wider">Admin Controls</p>
                            <Link
                              to="/admin/orders"
                              onClick={() => setIsProfileMenuOpen(false)}
                              className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-xs transition-colors"
                            >
                              <ShoppingCart size={15} />
                              <span>Admin Orders</span>
                            </Link>
                            <Link
                              to="/admin"
                              onClick={() => setIsProfileMenuOpen(false)}
                              className="flex items-center space-x-2 px-3 py-1.5 rounded-xl text-slate-700 hover:text-blue-600 hover:bg-white font-semibold transition-colors"
                            >
                              <ShieldCheck size={15} className="text-blue-600" />
                              <span>Admin Dashboard</span>
                            </Link>
                          </div>
                        )}

                        <Link
                          to="/profile"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center space-x-2 px-4 py-2 hover:bg-slate-50 hover:text-blue-600 font-semibold"
                        >
                          <User size={16} />
                          <span>My Account Profile</span>
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center space-x-2 px-4 py-2 hover:bg-slate-50 hover:text-blue-600 font-semibold"
                        >
                          <PackageCheck size={16} />
                          <span>My Orders & Tracking</span>
                        </Link>
                      </div>

                      <div className="pt-1 border-t border-slate-100">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center space-x-2 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={16} />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
                  <Link
                    to="/login"
                    className="text-xs font-bold text-slate-700 hover:text-blue-600 px-3.5 py-2.5 rounded-xl hover:bg-slate-100 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-xs font-extrabold px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all active:scale-95"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 text-slate-700 hover:text-slate-900 rounded-2xl hover:bg-slate-100"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Search Input */}
          <div className="md:hidden pt-3 pb-1">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, brands..."
                className="w-full bg-slate-100 text-slate-900 placeholder-slate-400 text-xs rounded-xl pl-9 pr-8 py-2.5 border border-slate-200 focus:outline-none focus:border-blue-600 font-medium"
              />
              <Search size={16} className="absolute left-3 top-3 text-slate-400" />
            </form>
          </div>
        </div>

        {/* 7. CATEGORY NAVIGATION (ROW 3 - Spacious Padding) */}
        <div className="hidden md:block bg-white border-t border-slate-200 text-xs text-slate-600 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center space-x-2 lg:space-x-3 py-3 overflow-x-auto no-scrollbar font-medium">
            <Link
              to="/shop"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 ${
                isCategoryActive('')
                  ? 'bg-blue-50 text-blue-600 font-bold border-b-2 border-blue-600 shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              All Categories
            </Link>

            <Link
              to="/shop?category=Electronics%20%26%20Gear"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 ${
                isCategoryActive('Electronics & Gear')
                  ? 'bg-blue-50 text-blue-600 font-bold border-b-2 border-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Electronics
            </Link>

            <Link
              to="/shop?category=Computers%20%26%20Laptops"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 ${
                isCategoryActive('Computers & Laptops')
                  ? 'bg-blue-50 text-blue-600 font-bold border-b-2 border-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Computers & Laptops
            </Link>

            <Link
              to="/shop?category=Smart%20Wearables"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 ${
                isCategoryActive('Smart Wearables')
                  ? 'bg-blue-50 text-blue-600 font-bold border-b-2 border-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Wearables
            </Link>

            <Link
              to="/shop?category=Audio%20%26%20Acoustics"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 ${
                isCategoryActive('Audio & Acoustics')
                  ? 'bg-blue-50 text-blue-600 font-bold border-b-2 border-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Audio & ANC
            </Link>

            <Link
              to="/shop?search=gaming"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 ${
                searchParams.get('search') === 'gaming'
                  ? 'bg-blue-50 text-blue-600 font-bold border-b-2 border-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Gaming Gear
            </Link>

            {/* Exclusive Deals: Distinct Amber/Orange Promotional Pill */}
            <Link
              to="/shop?discount=10"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 flex items-center gap-1.5 font-bold ${
                activeDiscountParam === '10'
                  ? 'bg-amber-100 text-amber-800 border border-amber-300 shadow-xs'
                  : 'bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200'
              }`}
            >
              <Tag size={14} className="text-amber-600" />
              <span>Exclusive Deals</span>
            </Link>

            <Link
              to="/shop?sort=newest"
              className={`px-4 py-2 rounded-xl transition-all shrink-0 ${
                activeSortParam === 'newest'
                  ? 'bg-blue-50 text-blue-600 font-bold border-b-2 border-blue-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              New Arrivals
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 text-sm">
            {isAdmin && (
              <div className="p-3 bg-blue-50 rounded-2xl border border-blue-200 space-y-2 mb-3">
                <p className="text-xs font-bold text-blue-700 uppercase">Admin Management</p>
                <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="block font-semibold text-slate-900">
                  🛡️ Admin Overview
                </Link>
                <Link to="/admin/orders" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-700">
                  🛒 Manage Orders
                </Link>
                <Link to="/admin/products" onClick={() => setIsMobileMenuOpen(false)} className="block text-slate-700">
                  📦 Manage Products
                </Link>
              </div>
            )}

            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsAIModalOpen(true); }}
              className="w-full text-left font-bold text-indigo-700 bg-indigo-50 p-3 rounded-xl flex items-center gap-2 border border-indigo-200"
            >
              <Sparkles size={16} /> ✨ AI Shopping Assistant
            </button>

            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-slate-800">
              All Categories
            </Link>
            <Link to="/shop?category=Electronics%20%26%20Gear" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-slate-800">
              Electronics
            </Link>
            <Link to="/shop?category=Computers%20%26%20Laptops" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-slate-800">
              Computers & Laptops
            </Link>
            <Link to="/shop?category=Smart%20Wearables" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-slate-800">
              Wearables
            </Link>
            <Link to="/shop?category=Audio%20%26%20Acoustics" onClick={() => setIsMobileMenuOpen(false)} className="block font-medium text-slate-800">
              Audio & ANC
            </Link>
            <Link to="/shop?discount=10" onClick={() => setIsMobileMenuOpen(false)} className="block font-bold text-amber-700">
              🏷️ Exclusive Deals
            </Link>
          </div>
        )}
      </header>

      {/* Floating AI Shopping Assistant Modal */}
      <AIAssistantModal isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} />
    </>
  );
};
