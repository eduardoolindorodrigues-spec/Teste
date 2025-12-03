import React, { useState } from 'react';
import { useProducts } from '../components/ProductContext';
import { Product, CategoryType } from '../types';
import { Trash2, Edit2, Plus, X, Lock } from 'lucide-react';

const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [inputCode, setInputCode] = useState('');
  const [error, setError] = useState('');
  
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    price: 0,
    originalPrice: 0,
    category: CategoryType.TECH,
    image: 'https://picsum.photos/300',
    rating: 5,
    sold: 0
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode === '200520') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid Access Code');
    }
  };

  const resetForm = () => {
    setFormData({
        title: '',
        price: 0,
        originalPrice: 0,
        category: CategoryType.TECH,
        image: 'https://picsum.photos/300',
        rating: 5,
        sold: 0
    });
    setEditingId(null);
    setIsEditing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
        updateProduct(editingId, formData);
    } else {
        // @ts-ignore - ID is generated in context
        addProduct(formData as Product);
    }
    resetForm();
  };

  const startEdit = (product: Product) => {
    setFormData(product);
    setEditingId(product.id);
    setIsEditing(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm">
          <div className="flex justify-center mb-4">
             <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <Lock className="text-gray-600" />
             </div>
          </div>
          <h2 className="text-xl font-bold text-center mb-6">Admin Access</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter Access Code"
              className="w-full border p-3 rounded mb-4 text-center tracking-widest"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
            />
            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
            <button
              type="submit"
              className="w-full bg-ali-red text-white py-3 rounded font-bold"
            >
              Unlock Tools
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-white shadow p-4 sticky top-0 z-10 flex justify-between items-center">
            <h1 className="font-bold text-lg">Store Management</h1>
            <button 
                onClick={() => setIsAuthenticated(false)} 
                className="text-sm text-red-500"
            >
                Logout
            </button>
        </div>

        <div className="p-4">
            {!isEditing ? (
                <>
                    <button 
                        onClick={() => setIsEditing(true)}
                        className="w-full bg-blue-600 text-white p-3 rounded-lg flex items-center justify-center gap-2 mb-6 shadow"
                    >
                        <Plus size={20} /> Add New Product
                    </button>
                    
                    <h3 className="font-bold text-gray-700 mb-2">Inventory ({products.length})</h3>
                    <div className="space-y-3">
                        {products.map(p => (
                            <div key={p.id} className="bg-white p-3 rounded-lg shadow-sm flex gap-3">
                                <img src={p.image} className="w-16 h-16 object-cover rounded bg-gray-100" />
                                <div className="flex-1">
                                    <div className="text-sm font-bold line-clamp-1">{p.title}</div>
                                    <div className="text-xs text-gray-500">{p.category}</div>
                                    <div className="text-ali-red font-bold">${p.price}</div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <button onClick={() => startEdit(p)} className="p-2 bg-gray-100 rounded text-blue-600">
                                        <Edit2 size={16} />
                                    </button>
                                    <button onClick={() => deleteProduct(p.id)} className="p-2 bg-gray-100 rounded text-red-600">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-bold text-lg">{editingId ? 'Edit Product' : 'New Product'}</h2>
                        <button onClick={resetForm}><X size={24} /></button>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500">Title</label>
                            <input 
                                className="w-full border p-2 rounded" 
                                value={formData.title} 
                                onChange={e => setFormData({...formData, title: e.target.value})}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-xs font-bold text-gray-500">Price</label>
                                <input 
                                    type="number" step="0.01"
                                    className="w-full border p-2 rounded" 
                                    value={formData.price} 
                                    onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})}
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500">Original Price</label>
                                <input 
                                    type="number" step="0.01"
                                    className="w-full border p-2 rounded" 
                                    value={formData.originalPrice} 
                                    onChange={e => setFormData({...formData, originalPrice: parseFloat(e.target.value)})}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500">Category</label>
                            <select 
                                className="w-full border p-2 rounded"
                                value={formData.category}
                                onChange={e => setFormData({...formData, category: e.target.value as string})}
                            >
                                {Object.values(CategoryType).map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500">Image URL</label>
                            <input 
                                className="w-full border p-2 rounded" 
                                value={formData.image} 
                                onChange={e => setFormData({...formData, image: e.target.value})}
                                required
                            />
                        </div>
                         
                         <button className="w-full bg-ali-red text-white py-3 rounded font-bold mt-4">
                             {editingId ? 'Update Product' : 'Create Product'}
                         </button>
                    </form>
                </div>
            )}
        </div>
    </div>
  );
};

export default Admin;
