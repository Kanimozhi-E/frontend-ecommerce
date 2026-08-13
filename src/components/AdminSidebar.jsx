import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, FolderTree, Tag, MessageSquare, Users, ArrowLeft } from 'lucide-react';

export const AdminSidebar = () => {
  const navItems = [
    { label: 'Overview & Analytics', path: '/admin', icon: LayoutDashboard },
    { label: 'Orders & Returns', path: '/admin/orders', icon: ShoppingCart },
    { label: 'Products Catalog', path: '/admin/products', icon: Package },
    { label: 'Categories', path: '/admin/categories', icon: FolderTree },
    { label: 'Customer Management', path: '/admin/customers', icon: Users },
    { label: 'Coupons & Promos', path: '/admin/coupons', icon: Tag },
    { label: 'Customer Reviews', path: '/admin/feedback', icon: MessageSquare },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col justify-between shrink-0 min-h-[calc(100vh-4.5rem)] shadow-sm">
      <div className="space-y-6">
        <div className="px-3 py-2">
          <span className="text-[10px] font-extrabold tracking-widest text-blue-700 uppercase bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
            Admin Control Center
          </span>
        </div>

        <nav className="space-y-1 text-xs font-semibold">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`
                }
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-200">
        <NavLink
          to="/"
          className="flex items-center space-x-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Return to Customer Shop</span>
        </NavLink>
      </div>
    </aside>
  );
};
