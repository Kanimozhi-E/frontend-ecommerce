import React, { useState, useEffect } from 'react';
import { Users, ShieldCheck, UserCheck, Trash2, Mail, Phone, Calendar } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { ConfirmModal } from '../components/ConfirmModal';
import { SkeletonTable } from '../components/SkeletonLoaders';

export const AdminCustomersPage = () => {
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const [confirmModalState, setConfirmModalState] = useState({
    isOpen: false,
    title: '',
    description: '',
    onConfirm: null
  });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users');
      if (res.success && res.data?.users) {
        setUsersList(res.data.users);
      }
    } catch (err) {
      console.warn('Failed to fetch customers:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleToggle = (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'customer' : 'admin';
    setConfirmModalState({
      isOpen: true,
      title: 'Change User Role',
      description: `Are you sure you want to change this user's role to ${newRole.toUpperCase()}?`,
      onConfirm: async () => {
        setConfirmModalState(prev => ({ ...prev, isOpen: false }));
        try {
          const res = await api.put(`/admin/users/${userId}/role`, { role: newRole });
          if (res.success) {
            addToast(`User role updated to ${newRole}!`, 'success');
            fetchUsers();
          }
        } catch (err) {
          addToast(err.message || 'Failed to update role', 'error');
        }
      }
    });
  };

  const handleDeleteUser = (userId, userName) => {
    setConfirmModalState({
      isOpen: true,
      title: 'Delete User Account',
      description: `⚠️ CAUTION: Are you sure you want to delete user "${userName}"? This operation cannot be undone.`,
      onConfirm: async () => {
        setConfirmModalState(prev => ({ ...prev, isOpen: false }));
        try {
          const res = await api.delete(`/admin/users/${userId}`);
          if (res.success) {
            addToast(`User account "${userName}" deleted.`, 'success');
            fetchUsers();
          }
        } catch (err) {
          addToast(err.message || 'Failed to delete user', 'error');
        }
      }
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-3">
          <Users size={24} className="text-brand-400" /> Customer & User Management
        </h1>
        <p className="text-xs text-gray-400 mt-1">Manage platform customer accounts, administrative roles, and profiles</p>
      </div>

      {loading ? (
        <SkeletonTable rows={5} cols={6} />
      ) : (
        <div className="glass-card rounded-3xl border border-gray-800 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-dark-800/80 text-gray-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Customer Name</th>
                  <th className="p-4">Email Address</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Total Orders</th>
                  <th className="p-4">Joined Date</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {usersList.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-500 italic">
                      No registered customers found.
                    </td>
                  </tr>
                ) : (
                  usersList.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-800/40 transition-colors">
                      <td className="p-4 font-bold text-white flex items-center gap-3">
                        <img
                          src={u.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                          alt={u.name}
                          className="w-8 h-8 rounded-xl object-cover ring-2 ring-brand-500/30"
                        />
                        <span>{u.name}</span>
                      </td>
                      <td className="p-4 text-gray-300">{u.email}</td>
                      <td className="p-4 text-gray-400">{u.phone || 'N/A'}</td>
                      <td className="p-4">
                        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                          u.role === 'admin'
                            ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
                            : 'bg-gray-800 text-gray-300'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-brand-400">{u.orderCount || 0} Orders</td>
                      <td className="p-4 text-gray-500">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-4 flex items-center space-x-2">
                        <button
                          onClick={() => handleRoleToggle(u._id, u.role)}
                          className="px-2.5 py-1 bg-dark-800 hover:bg-gray-700 text-brand-300 rounded-lg text-[11px] font-semibold border border-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                          title="Toggle Admin / Customer Role"
                        >
                          Toggle Role
                        </button>

                        <button
                          onClick={() => handleDeleteUser(u._id, u.name)}
                          className="p-1.5 text-gray-500 hover:text-red-400 transition-colors bg-dark-900 rounded-lg border border-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                          title="Delete User Account"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={confirmModalState.isOpen}
        title={confirmModalState.title}
        description={confirmModalState.description}
        onConfirm={confirmModalState.onConfirm}
        onCancel={() => setConfirmModalState(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
};
