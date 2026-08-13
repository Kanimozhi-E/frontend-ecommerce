import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Package, Sparkles } from 'lucide-react';
import { getProducts, getCategories, createProduct, updateProduct, deleteProduct } from '../services/productApi';
import { AdminSidebar } from '../components/AdminSidebar';

export const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    discountPrice: '',
    category: '',
    stock: 10,
    images: '',
    tags: ''
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        getProducts({ limit: 50 }),
        getCategories()
      ]);
      if (pRes.success && pRes.data) {
        const productList = Array.isArray(pRes.data)
          ? pRes.data
          : pRes.data.products || [];
        setProducts(productList);
      }
      if (cRes.success && cRes.data?.categories) {
        setCategories(cRes.data.categories);
        if (cRes.data.categories.length > 0 && !formData.category) {
          setFormData(prev => ({ ...prev, category: cRes.data.categories[0]._id }));
        }
      }
    } catch (err) {
      console.warn('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      price: '',
      discountPrice: '',
      category: categories[0]?._id || '',
      stock: 10,
      images: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      tags: 'tech, gadgets'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prod) => {
    setEditingId(prod._id);
    setFormData({
      title: prod.title,
      description: prod.description,
      price: prod.price,
      discountPrice: prod.discountPrice || '',
      category: prod.category?._id || categories[0]?._id || '',
      stock: prod.stock,
      images: prod.images?.join(', ') || '',
      tags: prod.tags?.join(', ') || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : 0,
      stock: Number(formData.stock),
      images: formData.images ? formData.images.split(',').map(s => s.trim()) : [],
      tags: formData.tags ? formData.tags.split(',').map(s => s.trim()) : []
    };

    try {
      if (editingId) {
        await updateProduct(editingId, payload);
        alert('Product updated successfully!');
      } else {
        await createProduct(payload);
        alert('Product created successfully!');
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4.5rem)]">
      <AdminSidebar />

      <main className="flex-1 p-8 space-y-8 overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-white">Product Inventory</h1>
            <p className="text-xs text-gray-400 mt-1">Manage catalog listings, pricing, and stock levels</p>
          </div>

          <button
            onClick={handleOpenCreateModal}
            className="px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg"
          >
            <Plus size={16} /> Add New Product
          </button>
        </div>

        {/* Products Table */}
        <div className="glass-card rounded-3xl border border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-dark-800/80 text-gray-400 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {(Array.isArray(products) ? products : []).map((prod) => (
                  <tr key={prod._id} className="hover:bg-gray-800/40 transition-colors">
                    <td className="p-4 flex items-center space-x-3">
                      <img
                        src={prod.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=100&q=80'}
                        alt=""
                        className="w-10 h-10 object-cover rounded-lg bg-dark-800"
                      />
                      <div>
                        <p className="font-bold text-white max-w-[200px] truncate">{prod.title}</p>
                        <span className="text-[10px] text-gray-500">{prod.brand}</span>
                      </div>
                    </td>
                    <td className="p-4">{prod.category?.name || 'Unassigned'}</td>
                    <td className="p-4 font-bold text-white">₹{prod.price}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        prod.stock > 5 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        {prod.stock} units
                      </span>
                    </td>
                    <td className="p-4 font-bold text-amber-400">★ {prod.rating}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEditModal(prod)}
                        className="p-1.5 text-brand-400 hover:bg-brand-500/10 rounded-lg transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(prod._id)}
                        className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Product Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-card rounded-3xl w-full max-w-xl p-6 border border-gray-800 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-300 font-semibold block mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Regular Price (₹)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                </div>
                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Discount Price (₹)</label>
                  <input
                    type="number"
                    value={formData.discountPrice}
                    onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value })}
                    className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-gray-300 font-semibold block mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Image URLs (comma separated)</label>
                <input
                  type="text"
                  value={formData.images}
                  onChange={(e) => setFormData({ ...formData, images: e.target.value })}
                  className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                  rows={3}
                  required
                />
              </div>

              <button type="submit" className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl">
                {editingId ? 'Save Product Changes' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
