import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  AlertTriangle,
  Clock,
  TrendingUp,
  PieChart as PieIcon,
  BarChart3,
  Award
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from 'recharts';
import { getDashboardStats } from '../services/adminApi';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await getDashboardStats();
        if (res.success && res.data) {
          setStats(res.data);
        }
      } catch (err) {
        console.warn('Failed to load admin stats:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8 bg-white text-slate-900">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Admin Performance Dashboard</h1>
        <p className="text-xs text-slate-500 mt-1">Real-time platform sales metrics, inventory alerts, and analytics charts</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white p-6 rounded-2xl h-28 animate-pulse border border-slate-200 shadow-sm" />
          ))}
        </div>
      ) : (
        <>
          {/* 6 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {/* Total Revenue */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Revenue</span>
                <div className="text-xl font-black text-slate-900 mt-1 truncate">
                  ₹{stats?.metrics?.totalRevenue?.toLocaleString('en-IN') || 0}
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-green-50 text-green-700">
                <DollarSign size={20} />
              </div>
            </div>

            {/* Total Orders */}
            <Link to="/admin/orders" className="bg-white p-4 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm hover:border-blue-300 transition-all">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Orders</span>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {stats?.metrics?.totalOrders || 0}
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-700">
                <ShoppingCart size={20} />
              </div>
            </Link>

            {/* Total Customers */}
            <Link to="/admin/customers" className="bg-white p-4 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm hover:border-purple-300 transition-all">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Customers</span>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {stats?.metrics?.totalUsers || 0}
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-purple-50 text-purple-700">
                <Users size={20} />
              </div>
            </Link>

            {/* Total Products */}
            <Link to="/admin/products" className="bg-white p-4 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm hover:border-indigo-300 transition-all">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Products</span>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {stats?.metrics?.totalProducts || 0}
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-700">
                <Package size={20} />
              </div>
            </Link>

            {/* Pending Orders */}
            <Link to="/admin/orders" className="bg-white p-4 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm hover:border-amber-300 transition-all">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Pending Orders</span>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {stats?.metrics?.pendingOrders || 0}
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-700">
                <Clock size={20} />
              </div>
            </Link>

            {/* Low Stock Items */}
            <Link to="/admin/products" className="bg-white p-4 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm hover:border-red-300 transition-all">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Low Stock Alert</span>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {stats?.metrics?.lowStockCount || 0}
                </div>
              </div>
              <div className="p-2.5 rounded-2xl bg-red-50 text-red-700">
                <AlertTriangle size={20} />
              </div>
            </Link>
          </div>

          {/* Analytics Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Sales Revenue Trend Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp size={16} className="text-blue-600" /> Revenue & Sales Performance
                </h3>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats?.charts?.revenueOverTime || stats?.charts?.monthlySales || []}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '12px' }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Distribution Pie Chart */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <PieIcon size={16} className="text-blue-600" /> Sales By Category Breakdown
                </h3>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats?.charts?.salesByCategory || stats?.charts?.categoryDistribution || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      nameKey="name"
                    >
                      {(stats?.charts?.salesByCategory || stats?.charts?.categoryDistribution || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '12px' }} />
                    <Legend wrapperStyle={{ color: '#64748b', fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Tables: Recent Orders & Top Selling Products */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Orders */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Recent Customer Orders
                </h3>
                <Link to="/admin/orders" className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline">
                  View All Orders →
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Order ID</th>
                      <th className="p-3">Customer</th>
                      <th className="p-3">Total</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(stats?.recentOrders || stats?.tables?.recentOrders || []).map((ord) => (
                      <tr key={ord._id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono font-bold text-slate-900">{ord._id?.substring(0, 8)}...</td>
                        <td className="p-3 font-medium text-slate-800">{ord.user?.name || 'Customer'}</td>
                        <td className="p-3 font-bold text-slate-900">₹{ord.totalPrice?.toLocaleString('en-IN')}</td>
                        <td className="p-3">
                          <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            ord.orderStatus === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {ord.orderStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
                <Award size={16} className="text-amber-600" /> Best Selling Products
              </h3>
              <div className="space-y-3">
                {(stats?.charts?.topProducts || stats?.tables?.topProducts || []).map((prod, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 font-extrabold flex items-center justify-center text-xs">
                        #{idx + 1}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 line-clamp-1">{prod.title}</p>
                        <p className="text-slate-500 font-semibold">{prod.units || 0} Units Sold</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-blue-600">₹{(prod.revenue || prod.price || 0).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
