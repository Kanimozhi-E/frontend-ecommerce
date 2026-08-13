import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Bot,
  Zap,
  Heart,
  Clock,
  ShieldCheck,
  RotateCcw,
  Lock,
  Search,
  CheckCircle2,
  Tag,
  Headphones,
  Laptop,
  Watch,
  Camera,
  Award,
  BadgePercent
} from 'lucide-react';
import { getProducts, getCategories } from '../services/productApi';
import { getRecommendedForYou, getRecentlyViewed } from '../services/recommendationApi';
import { postNLFilter } from '../services/aiApi';
import { ProductCard } from '../components/ProductCard';
import { RecommendationSection } from '../components/RecommendationSection';

export const HomePage = () => {
  const navigate = useNavigate();

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [recommendedForYou, setRecommendedForYou] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recLoading, setRecLoading] = useState(true);

  // AI Filter Demo State
  const [aiDemoInput, setAiDemoInput] = useState('Show me noise cancelling headphones under ₹5000 with good battery life');
  const [aiParsedResult, setAiParsedResult] = useState(null);
  const [aiParsing, setAiParsing] = useState(false);

  // Deals Countdown Timer (12 Hours, 45 Mins, 30 Secs)
  const [timeLeft, setTimeLeft] = useState({ hours: 12, mins: 45, secs: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: 59, secs: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, mins: 59, secs: 59 };
        return { hours: 12, mins: 0, secs: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          getProducts({ isFeatured: 'true', limit: 8 }),
          getCategories()
        ]);

        if (prodRes.success && prodRes.data) {
          const prods = Array.isArray(prodRes.data)
            ? prodRes.data
            : prodRes.data.products || [];
          setFeaturedProducts(prods);
        }

        if (catRes.success && catRes.data?.categories) {
          setCategories(catRes.data.categories);
        }
      } catch (err) {
        console.warn('Failed to load home page data:', err.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchRecommendations = async () => {
      setRecLoading(true);
      try {
        const savedViewed = JSON.parse(localStorage.getItem('recentlyViewedProductIds') || '[]');

        const recRes = await getRecommendedForYou(savedViewed, 4);
        if (recRes.success && recRes.data?.products) {
          setRecommendedForYou(recRes.data.products);
        }

        if (savedViewed.length > 0) {
          const recentRes = await getRecentlyViewed(savedViewed, 4);
          if (recentRes.success && recentRes.data?.products) {
            setRecentlyViewed(recentRes.data.products);
          }
        }
      } catch (err) {
        console.warn('Failed to load recommendations:', err.message);
      } finally {
        setRecLoading(false);
      }
    };

    fetchData();
    fetchRecommendations();
    handleTriggerAiParse(aiDemoInput);
  }, []);

  const handleTriggerAiParse = async (queryText) => {
    if (!queryText.trim()) return;
    setAiParsing(true);
    try {
      const res = await postNLFilter(queryText);
      if (res.success && res.data?.extractedFilters) {
        setAiParsedResult(res.data.extractedFilters);
      }
    } catch (err) {
      console.warn('AI Parsing failed:', err.message);
    } finally {
      setAiParsing(false);
    }
  };

  const executeAiSearch = () => {
    navigate(`/shop?search=${encodeURIComponent(aiDemoInput)}`);
  };

  return (
    <div className="space-y-12 pb-16 bg-white text-slate-900">
      {/* 3. HERO SECTION - Bright Light Blue Background (#F3F7FF) */}
      <section className="bg-[#F3F7FF] border-b border-blue-100/80 py-12 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold shadow-sm">
              <Sparkles size={14} className="text-blue-600" />
              <span>NEBULA PRIME • NEXT-GEN ELECTRONICS MARKETPLACE</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
              Next-Gen Tech for <br />
              <span className="text-blue-600">Next-Level You</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Premium electronics curated for performance, innovation and style. Discover high-fidelity acoustics, OLED ultrabooks, and smart wearables.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/shop"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition-all"
              >
                <span>Shop Now</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/shop?discount=10"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm flex items-center justify-center space-x-2 border border-slate-300 shadow-sm transition-all"
              >
                <Tag size={18} className="text-blue-600" />
                <span>Explore Deals</span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-blue-600" /> 1 Year Warranty
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-blue-600" /> 7 Days Replacement
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-blue-600" /> Secure Payments
              </span>
            </div>
          </div>

          {/* Right Hero Image Showcase Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md space-y-3">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
                alt="Headphones"
                className="w-full h-36 object-cover rounded-xl"
              />
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase">Audio & ANC</span>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">Nebula SoundCraft ANC</h4>
                <p className="text-xs font-extrabold text-slate-900 mt-0.5">₹249</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md space-y-3 mt-6">
              <img
                src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80"
                alt="Laptop"
                className="w-full h-36 object-cover rounded-xl"
              />
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase">Computers</span>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">Nebula Blade 16 OLED</h4>
                <p className="text-xs font-extrabold text-slate-900 mt-0.5">₹1,299</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md space-y-3 -mt-6">
              <img
                src="https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=400&q=80"
                alt="Smartwatch"
                className="w-full h-36 object-cover rounded-xl"
              />
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase">Wearables</span>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">Nebula Horizon Sapphire</h4>
                <p className="text-xs font-extrabold text-slate-900 mt-0.5">₹299</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md space-y-3">
              <img
                src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80"
                alt="Camera"
                className="w-full h-36 object-cover rounded-xl"
              />
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase">Cameras</span>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">Nebula CinemaPro 4K</h4>
                <p className="text-xs font-extrabold text-slate-900 mt-0.5">₹1,699</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AI SEARCH & FILTER SHOWCASE CARD — KEY DIFFERENTIATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-blue-200 p-6 sm:p-8 shadow-md relative overflow-hidden bg-gradient-to-r from-blue-50/60 via-white to-indigo-50/40">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                <Bot size={16} />
                <span>AI-POWERED SEARCH INTEL</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">
                Natural Language Product Search
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Type what you need in plain English. The AI parses intent, category, price caps, and features, and queries real catalog products.
              </p>

              <div className="relative">
                <input
                  type="text"
                  value={aiDemoInput}
                  onChange={(e) => {
                    setAiDemoInput(e.target.value);
                    handleTriggerAiParse(e.target.value);
                  }}
                  className="w-full bg-white border border-slate-300 rounded-2xl pl-10 pr-24 py-3 text-xs sm:text-sm text-slate-900 font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 shadow-sm"
                  placeholder="e.g. noise cancelling headphones under ₹5000..."
                />
                <Search size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
                <button
                  onClick={executeAiSearch}
                  className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-1.5 rounded-xl shadow-sm transition-all"
                >
                  View Results →
                </button>
              </div>
            </div>

            {/* AI Understood Breakdown Panel */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm w-full lg:w-96 space-y-3">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="flex items-center gap-1.5 text-blue-600">
                  <Sparkles size={14} /> AI Parsed Criteria:
                </span>
                {aiParsing && <span className="text-[10px] text-blue-500 animate-pulse">Parsing...</span>}
              </div>

              <div className="space-y-2 text-xs text-slate-700 font-semibold">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Category:</span>
                  <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-100">
                    ✓ {aiParsedResult?.category || 'Headphones'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Max Price:</span>
                  <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-100">
                    ✓ ₹{aiParsedResult?.maxPrice || 5000}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Keywords/Feature:</span>
                  <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md border border-blue-100 truncate max-w-[180px]">
                    ✓ {aiParsedResult?.keywords?.join(', ') || 'Noise Cancelling, Battery'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE HIGHLIGHT CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Link to="/ai-assistant" className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Bot size={24} />
            </div>
            <h4 className="text-xs font-bold text-slate-900">AI Assistant</h4>
            <p className="text-[11px] text-slate-500 leading-tight">Smart product recommendations</p>
          </Link>

          <Link to="/shop" className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sparkles size={24} />
            </div>
            <h4 className="text-xs font-bold text-slate-900">AI Search & Filter</h4>
            <p className="text-[11px] text-slate-500 leading-tight">Find exactly what you need</p>
          </Link>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Award size={24} />
            </div>
            <h4 className="text-xs font-bold text-slate-900">Top Brands</h4>
            <p className="text-[11px] text-slate-500 leading-tight">100+ premium tech brands</p>
          </div>

          <Link to="/shop?discount=10" className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <BadgePercent size={24} />
            </div>
            <h4 className="text-xs font-bold text-slate-900">Exciting Offers</h4>
            <p className="text-[11px] text-slate-500 leading-tight">Exclusive deals everyday</p>
          </Link>

          <div className="col-span-2 md:col-span-1 bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all flex flex-col items-center text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center">
              <RotateCcw size={24} />
            </div>
            <h4 className="text-xs font-bold text-slate-900">Easy Returns</h4>
            <p className="text-[11px] text-slate-500 leading-tight">Hassle-free 30-day refunds</p>
          </div>
        </div>
      </section>

      {/* 6. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Shop by Category</h2>
            <p className="text-slate-500 text-xs mt-1">Explore our premium catalog collections</p>
          </div>
          <Link to="/shop" className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">
            View All Categories <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md flex items-center space-x-4 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden shrink-0 group-hover:scale-105 transition-transform">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 truncate transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">250+ Products</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. DEALS OF THE DAY WITH LIVE COUNTDOWN TIMER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-blue-800/80 pb-4">
            <div>
              <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                <Zap size={16} className="fill-amber-400" />
                <span>LIMITED TIME OFFER</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight">Deals of the Day</h2>
            </div>

            {/* Live Countdown Timer */}
            <div className="flex items-center space-x-2 text-center">
              <span className="text-xs text-blue-200 font-medium mr-2">Ends In:</span>
              <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                <span className="text-base font-extrabold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[9px] text-blue-200 uppercase block">HRS</span>
              </div>
              <span className="text-lg font-bold text-white">:</span>
              <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                <span className="text-base font-extrabold text-white">{String(timeLeft.mins).padStart(2, '0')}</span>
                <span className="text-[9px] text-blue-200 uppercase block">MINS</span>
              </div>
              <span className="text-lg font-bold text-white">:</span>
              <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20">
                <span className="text-base font-extrabold text-white">{String(timeLeft.secs).padStart(2, '0')}</span>
                <span className="text-[9px] text-blue-200 uppercase block">SECS</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 4).map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 1. Recommended For You Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RecommendationSection
          title="Recommended For You"
          subtitle="Curated based on your browsing history, preferred categories, and price preferences"
          icon={Heart}
          products={recommendedForYou}
          loading={recLoading}
        />
      </section>

      {/* Recently Viewed Items */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RecommendationSection
            title="Recently Viewed Items"
            subtitle="Products you browsed during your current session"
            icon={Clock}
            products={recentlyViewed}
            loading={recLoading}
          />
        </section>
      )}
    </div>
  );
};
