import React, { useState, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import api from '../services/api';

export const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      if (res.success && res.data) {
        setNotifications(res.data.notifications || []);
        setUnreadCount(res.data.unreadCount || 0);
      }
    } catch (err) {
      console.warn('Failed to load notifications');
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async () => {
    try {
      await api.put('/notifications/read');
      setUnreadCount(0);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.warn('Failed to mark notifications read');
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen && unreadCount > 0) handleMarkAsRead();
        }}
        className="relative p-2 text-gray-300 hover:text-white rounded-xl hover:bg-gray-800/60 transition-colors"
        title="Notifications"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full animate-ping" />
        )}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-dark-900">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 glass-card rounded-2xl shadow-2xl border border-gray-800 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-4 pb-2 border-b border-gray-800 flex items-center justify-between">
            <h4 className="text-xs font-bold text-gray-200 tracking-wider uppercase">Notifications</h4>
            <button
              onClick={handleMarkAsRead}
              className="text-[11px] text-brand-400 hover:underline flex items-center gap-1"
            >
              <CheckCheck size={12} /> Mark read
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-gray-800/60">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-gray-500">No notifications yet</div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n._id}
                  className={`p-3 text-xs transition-colors ${
                    !n.isRead ? 'bg-brand-950/20' : 'hover:bg-gray-800/40'
                  }`}
                >
                  <p className="font-semibold text-gray-200 mb-0.5">{n.title}</p>
                  <p className="text-gray-400 text-[11px] leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-gray-500 mt-1 block">
                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
