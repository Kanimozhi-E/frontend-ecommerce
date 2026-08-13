import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Truck, RefreshCw, Headphones, MessageSquare } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-gray-800/80 text-gray-400 text-xs mt-20">
      {/* Features Bar */}
      <div className="border-b border-gray-800/60 bg-dark-800/30 py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-400">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Express Delivery</h4>
              <p className="text-gray-500">Free 2-day delivery across India</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-400">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">2-Year Warranty</h4>
              <p className="text-gray-500">Official manufacturer protection</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-400">
              <RefreshCw size={24} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">30-Day Returns</h4>
              <p className="text-gray-500">Hassle-free instant replacement</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-400">
              <Headphones size={24} />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">24/7 AI Concierge</h4>
              <p className="text-gray-500">Instant product discovery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white">
              <Sparkles size={16} />
            </div>
            <span className="text-lg font-bold text-white uppercase">
              NEBULA<span className="gradient-text">PRIME</span>
            </span>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Next-generation AI consumer electronics platform. Precision engineering, high-fidelity acoustics, and smart ecosystems.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Store Collections</h4>
          <ul className="space-y-2.5">
            <li><Link to="/shop?category=Audio%20%26%20Acoustics" className="hover:text-white transition-colors">Audio & High-Fidelity Acoustics</Link></li>
            <li><Link to="/shop?category=Computers%20%26%20Laptops" className="hover:text-white transition-colors">Computers & OLED Laptops</Link></li>
            <li><Link to="/shop?category=Smart%20Wearables" className="hover:text-white transition-colors">Titanium Smart Wearables</Link></li>
            <li><Link to="/shop?category=Electronics%20%26%20Gear" className="hover:text-white transition-colors">Electronics & Peripherals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Customer Support</h4>
          <ul className="space-y-2.5">
            <li><Link to="/profile" className="hover:text-white transition-colors">Account Profile & Reviews</Link></li>
            <li><Link to="/orders" className="hover:text-white transition-colors">Order Tracking & Returns</Link></li>
            <li><Link to="/ai-assistant" className="hover:text-white transition-colors text-brand-400 font-semibold">✨ Launch AI Assistant</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition-colors">Saved Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4">Feedback Center</h4>
          <p className="text-gray-400 mb-3">Share your experience or initiate return assistance on recent orders.</p>
          <div className="space-y-2">
            <Link
              to="/orders"
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-brand-600/20 text-brand-300 hover:bg-brand-600/30 rounded-xl border border-brand-500/30 font-semibold transition-all"
            >
              <MessageSquare size={14} />
              <span>Submit Return & Order Feedback</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800/80 py-6 text-center text-gray-500 text-[11px]">
        &copy; {new Date().getFullYear()} NEBULA PRIME INC. All rights reserved. Crafted for portfolio performance.
      </div>
    </footer>
  );
};
