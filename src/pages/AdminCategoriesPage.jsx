import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, FolderTree } from 'lucide-react';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../services/productApi';
import { AdminSidebar } from '../components/AdminSidebar';

export const AdminCategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const fetchCats = async () => {
    try {
      const res = await getCategories();
      if (res.success && res.data?.categories) {
        setCategories(res.data.categories);
      }
    } catch (err) {
      console.warn('Failed to load categories');
    }
  };

  useEffect(() => {
    fetchCats();
  }, []);

  const handleOpenModal = (cat = null) => {
    if (cat) {
      setEditingId(cat._id);
      setName(cat.name);
      setDescription(cat.description || '');
      setImage(cat.image || '');
    } else {
      setEditingId(null);
      setName('');
      setDescription('');
      setImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateCategory(editingId, { name, description, image });
      } else {
        await createCategory({ name, description, image });
      }
      setIsModalOpen(false);
      fetchCats();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete category?')) return;
    try {
      await deleteCategory(id);
      fetchCats();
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
            <h1 className="text-2xl font-extrabold text-white">Categories Management</h1>
            <p className="text-xs text-gray-400 mt-1">Create and structure product category hierarchies</p>
          </div>

          <button
            onClick={() => handleOpenModal()}
            className="px-4 py-2.5 bg-brand-600 text-white text-xs font-bold rounded-xl flex items-center gap-2"
          >
            <Plus size={16} /> Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div key={cat._id} className="glass-card p-5 rounded-3xl border border-gray-800 space-y-3">
              <img src={cat.image} alt={cat.name} className="w-full h-32 object-cover rounded-2xl bg-dark-800" />
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-sm">{cat.name}</h3>
                <div className="flex space-x-2">
                  <button onClick={() => handleOpenModal(cat)} className="text-brand-400">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(cat._id)} className="text-red-400">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2">{cat.description}</p>
            </div>
          ))}
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-card rounded-3xl w-full max-w-md p-6 border border-gray-800 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <h3 className="text-base font-bold text-white">
                {editingId ? 'Edit Category' : 'Create Category'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="text-gray-300 font-semibold block mb-1">Category Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                  required
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Image URL</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                />
              </div>

              <div>
                <label className="text-gray-300 font-semibold block mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-dark-800 text-white rounded-xl p-2.5 border border-gray-700"
                  rows={3}
                />
              </div>

              <button type="submit" className="w-full py-3 bg-brand-600 text-white font-bold rounded-xl">
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
