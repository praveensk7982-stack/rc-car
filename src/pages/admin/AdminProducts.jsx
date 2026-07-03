import React, { useState, useEffect } from 'react';
import { Search, Star, Edit, Trash2, Plus, X } from 'lucide-react';
import { supabase } from '../../supabaseClient';
import { getAuthUserId } from '../../utils/getAuthUserId';
import { PRODUCTS as MOCK_PRODUCTS, CATEGORIES as MOCK_CATEGORIES } from '../../data/mockData';

// Data mapping utilities to bridge database snake_case and React camelCase
const mapProductFromDb = (dbProduct) => ({
  id: dbProduct.id,
  name: dbProduct.name,
  category: dbProduct.category,
  price: Number(dbProduct.price),
  originalPrice: Number(dbProduct.original_price ?? dbProduct.price),
  rating: Number(dbProduct.rating ?? 0),
  reviewsCount: Number(dbProduct.reviews_count ?? 0),
  image: dbProduct.image,
  scale: dbProduct.scale || '',
  power: dbProduct.power || '',
  speed: dbProduct.speed || '',
  drive: dbProduct.drive || '',
  badge: dbProduct.badge || '',
  featured: Boolean(dbProduct.featured),
  description: dbProduct.description || '',
  specs: dbProduct.specs || {},
});

const mapProductToDb = (localProduct) => ({
  id: localProduct.id,
  name: localProduct.name,
  category: localProduct.category,
  price: Number(localProduct.price),
  original_price: Number(localProduct.originalPrice ?? localProduct.price),
  rating: Number(localProduct.rating ?? 0),
  reviews_count: Number(localProduct.reviewsCount ?? 0),
  image: localProduct.image,
  scale: localProduct.scale,
  power: localProduct.power,
  speed: localProduct.speed,
  drive: localProduct.drive,
  badge: localProduct.badge,
  featured: Boolean(localProduct.featured),
  description: localProduct.description,
  specs: localProduct.specs || {},
});

const AdminProducts = () => {
  const [activeTab, setActiveTab] = useState('products'); // 'products' or 'categories'
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filters
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modals
  const [productModal, setProductModal] = useState({ open: false, mode: 'create', data: null });
  const [categoryModal, setCategoryModal] = useState({ open: false, mode: 'create', data: null });
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, type: '', id: '', name: '' });

  // Load Data
  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Categories
      // 1. Fetch Categories
      const { data: dbCats, error: catErr } = await supabase.from('categories').select('*');
      let loadedCats = [];
      if (catErr || !dbCats) {
        console.warn('Could not fetch categories from Supabase, using mock categories:', catErr);
        loadedCats = MOCK_CATEGORIES;
      } else {
        loadedCats = dbCats;
      }
      setCategories(loadedCats);

      // 2. Fetch Products
      const { data: dbProds, error: prodErr } = await supabase.from('products').select('*');
      let loadedProds = [];
      if (prodErr || !dbProds) {
        console.warn('Could not fetch products from Supabase, using mock products:', prodErr);
        loadedProds = MOCK_PRODUCTS;
      } else {
        loadedProds = dbProds.map(mapProductFromDb);
      }
      setProducts(loadedProds);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // --- CRUD Operations for Products ---
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const id = formData.get('id').trim();
    const name = formData.get('name').trim();
    const category = formData.get('category');
    const price = Number(formData.get('price'));
    const originalPrice = Number(formData.get('originalPrice') || price);
    const rating = Number(formData.get('rating') || 5);
    const reviewsCount = Number(formData.get('reviewsCount') || 0);
    const image = formData.get('image').trim();
    const scale = formData.get('scale').trim();
    const power = formData.get('power').trim();
    const speed = formData.get('speed').trim();
    const drive = formData.get('drive').trim();
    const badge = formData.get('badge').trim();
    const featured = formData.get('featured') === 'true';
    const description = formData.get('description').trim();

    const productPayload = {
      id,
      name,
      category,
      price,
      originalPrice,
      rating,
      reviewsCount,
      image,
      scale,
      power,
      speed,
      drive,
      badge,
      featured,
      description,
      specs: productModal.data?.specs || {},
    };

    try {
      const dbPayload = mapProductToDb(productPayload);
      if (productModal.mode === 'create') {
        const userId = await getAuthUserId();
        const { error } = await supabase.from('products').insert([{ ...dbPayload, user_id: userId }]);
        if (error) throw error;
        setProducts((prev) => [...prev, productPayload]);
      } else {
        const { error } = await supabase.from('products').update(dbPayload).eq('id', productModal.data.id);
        if (error) throw error;
        setProducts((prev) => prev.map((p) => (p.id === productModal.data.id ? productPayload : p)));
      }
      setProductModal({ open: false, mode: 'create', data: null });
    } catch (err) {
      console.error('Failed to save product in Supabase:', err);
      // Fallback: Local updates if Supabase tables are not set up yet
      if (productModal.mode === 'create') {
        setProducts((prev) => [...prev, productPayload]);
      } else {
        setProducts((prev) => prev.map((p) => (p.id === productModal.data.id ? productPayload : p)));
      }
      setProductModal({ open: false, mode: 'create', data: null });
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Failed to delete product from Supabase:', err);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
    setDeleteConfirm({ open: false, type: '', id: '', name: '' });
  };

  // --- CRUD Operations for Categories ---
  const handleSaveCategory = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const id = formData.get('id').trim().toLowerCase();
    const name = formData.get('name').trim();
    const description = formData.get('description').trim();
    const image = formData.get('image').trim();
    const badge = formData.get('badge').trim();

    const categoryPayload = { id, name, description, image, badge };

    try {
      if (categoryModal.mode === 'create') {
        const userId = await getAuthUserId();
        const { error } = await supabase
          .from('categories')
          .insert([{ ...categoryPayload, user_id: userId }]);
        if (error) throw error;
        setCategories((prev) => [...prev, categoryPayload]);
      } else {
        const { error } = await supabase.from('categories').update(categoryPayload).eq('id', categoryModal.data.id);
        if (error) throw error;
        setCategories((prev) => prev.map((c) => (c.id === categoryModal.data.id ? categoryPayload : c)));
      }
      setCategoryModal({ open: false, mode: 'create', data: null });
    } catch (err) {
      console.error('Failed to save category in Supabase:', err);
      if (categoryModal.mode === 'create') {
        setCategories((prev) => [...prev, categoryPayload]);
      } else {
        setCategories((prev) => prev.map((c) => (c.id === categoryModal.data.id ? categoryPayload : c)));
      }
      setCategoryModal({ open: false, mode: 'create', data: null });
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) throw error;
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error('Failed to delete category from Supabase:', err);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
    setDeleteConfirm({ open: false, type: '', id: '', name: '' });
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">Catalog Management</h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your store categories and product items in real-time
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-carbon-900 p-1 rounded-xl border border-carbon-800 self-start sm:self-center">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-lg text-xs font-black uppercase transition-all ${
              activeTab === 'products' ? 'bg-neon-cyan text-carbon-950 font-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2 rounded-lg text-xs font-black uppercase transition-all ${
              activeTab === 'categories' ? 'bg-neon-cyan text-carbon-950 font-black' : 'text-slate-400 hover:text-white'
            }`}
          >
            Categories ({categories.length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold text-sm">Syncing catalog with Supabase...</p>
        </div>
      ) : activeTab === 'products' ? (
        /* ================= PRODUCTS VIEW ================= */
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search products by name or SKU..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 pl-11 pr-4 text-sm outline-none"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-carbon-850 border border-carbon-700 text-slate-300 rounded-xl py-3 px-4 text-sm font-bold outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setProductModal({ open: true, mode: 'create', data: null })}
                className="bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 px-5 py-3 rounded-xl text-sm font-black flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-neon-cyan/10"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </button>
            </div>
          </div>

          <div className="glass-panel rounded-2xl border border-carbon-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-carbon-900 text-xs uppercase text-slate-400 font-bold">
                  <tr>
                    <th className="px-6 py-4">Product Details</th>
                    <th className="px-6 py-4 hidden sm:table-cell">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4 hidden md:table-cell">Specs</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-carbon-800">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-carbon-850/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image || 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=100'}
                            alt={product.name}
                            className="w-12 h-12 rounded-xl object-cover border border-carbon-800"
                          />
                          <div>
                            <p className="font-bold text-white line-clamp-1">{product.name}</p>
                            <p className="text-[10px] text-slate-500 font-mono">SKU: {product.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-400 capitalize hidden sm:table-cell">
                        {categories.find((c) => c.id === product.category)?.name || product.category}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-white">${product.price}</p>
                        {product.originalPrice > product.price && (
                          <p className="text-[10px] text-slate-500 line-through">${product.originalPrice}</p>
                        )}
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell text-xs text-slate-400">
                        <div className="space-y-0.5">
                          {product.scale && <p>{product.scale}</p>}
                          {product.speed && <p>{product.speed}</p>}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border ${
                            product.featured
                              ? 'text-nitro-orange bg-nitro-orange/10 border-nitro-orange/30'
                              : 'text-neon-cyan bg-neon-cyan/10 border-neon-cyan/30'
                          }`}
                        >
                          {product.featured ? 'Featured' : 'Standard'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setProductModal({ open: true, mode: 'edit', data: product })}
                            className="p-2 rounded-lg bg-carbon-800 text-slate-300 hover:text-neon-cyan hover:bg-carbon-700 transition-colors"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              setDeleteConfirm({
                                open: true,
                                type: 'product',
                                id: product.id,
                                name: product.name,
                              })
                            }
                            className="p-2 rounded-lg bg-carbon-800 text-slate-300 hover:text-nitro-red hover:bg-carbon-700 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-slate-500 font-bold">
                        No products found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* ================= CATEGORIES VIEW ================= */
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <p className="text-slate-400 text-sm font-bold">Store Categories Overview</p>
            <button
              onClick={() => setCategoryModal({ open: true, mode: 'create', data: null })}
              className="bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 px-5 py-3 rounded-xl text-sm font-black flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-neon-cyan/10"
            >
              <Plus className="w-4 h-4" />
              Add Category
            </button>
          </div>

          <div className="glass-panel rounded-2xl border border-carbon-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-carbon-900 text-xs uppercase text-slate-400 font-bold">
                  <tr>
                    <th className="px-6 py-4">Category Details</th>
                    <th className="px-6 py-4">ID / Tag</th>
                    <th className="px-6 py-4 hidden sm:table-cell">Description</th>
                    <th className="px-6 py-4">Badge</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-carbon-800">
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-carbon-850/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={cat.image || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=100'}
                            alt={cat.name}
                            className="w-12 h-12 rounded-xl object-cover border border-carbon-800"
                          />
                          <div>
                            <p className="font-bold text-white">{cat.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-neon-cyan text-xs font-bold">{cat.id}</td>
                      <td className="px-6 py-4 text-slate-400 hidden sm:table-cell max-w-xs truncate">
                        {cat.description}
                      </td>
                      <td className="px-6 py-4">
                        {cat.badge ? (
                          <span className="text-[10px] font-black uppercase bg-carbon-800 px-2 py-0.5 rounded border border-carbon-700 text-white">
                            {cat.badge}
                          </span>
                        ) : (
                          <span className="text-slate-500 text-xs font-bold">None</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setCategoryModal({ open: true, mode: 'edit', data: cat })}
                            className="p-2 rounded-lg bg-carbon-800 text-slate-300 hover:text-neon-cyan hover:bg-carbon-700 transition-colors"
                            title="Edit Category"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              setDeleteConfirm({
                                open: true,
                                type: 'category',
                                id: cat.id,
                                name: cat.name,
                              })
                            }
                            className="p-2 rounded-lg bg-carbon-800 text-slate-300 hover:text-nitro-red hover:bg-carbon-700 transition-colors"
                            title="Delete Category"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {categories.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-12 text-center text-slate-500 font-bold">
                        No categories found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= PRODUCT MODAL ================= */}
      {productModal.open && (
        <div className="fixed inset-0 bg-carbon-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-carbon-900 border border-carbon-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-white">
                {productModal.mode === 'create' ? 'Add New Product' : 'Edit Product'}
              </h2>
              <button
                onClick={() => setProductModal({ open: false, mode: 'create', data: null })}
                className="p-1.5 rounded-lg bg-carbon-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Product ID (SKU)</label>
                <input
                  type="text"
                  name="id"
                  required
                  disabled={productModal.mode === 'edit'}
                  defaultValue={productModal.data?.id || ''}
                  placeholder="e.g. p16"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none disabled:opacity-50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Product Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  defaultValue={productModal.data?.name || ''}
                  placeholder="e.g. Traxxas Slash 4X4 VXL"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                <select
                  name="category"
                  required
                  defaultValue={productModal.data?.category || categories[0]?.id || ''}
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none cursor-pointer"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Price ($)</label>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  required
                  defaultValue={productModal.data?.price || ''}
                  placeholder="e.g. 399.99"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Original Price ($)</label>
                <input
                  type="number"
                  name="originalPrice"
                  step="0.01"
                  defaultValue={productModal.data?.originalPrice || ''}
                  placeholder="e.g. 449.99"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Image URL</label>
                <input
                  type="text"
                  name="image"
                  required
                  defaultValue={productModal.data?.image || ''}
                  placeholder="e.g. https://images.unsplash.com/..."
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Scale</label>
                <input
                  type="text"
                  name="scale"
                  defaultValue={productModal.data?.scale || ''}
                  placeholder="e.g. 1:10 Scale"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Power Type</label>
                <input
                  type="text"
                  name="power"
                  defaultValue={productModal.data?.power || ''}
                  placeholder="e.g. Brushless Electric"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Speed Spec</label>
                <input
                  type="text"
                  name="speed"
                  defaultValue={productModal.data?.speed || ''}
                  placeholder="e.g. 60+ MPH"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Drive Spec</label>
                <input
                  type="text"
                  name="drive"
                  defaultValue={productModal.data?.drive || ''}
                  placeholder="e.g. 4WD Shaft Drive"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Badge Label</label>
                <input
                  type="text"
                  name="badge"
                  defaultValue={productModal.data?.badge || ''}
                  placeholder="e.g. Best Seller"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Featured Listing</label>
                <select
                  name="featured"
                  defaultValue={productModal.data?.featured ? 'true' : 'false'}
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none cursor-pointer"
                >
                  <option value="false">Standard Catalog Listing</option>
                  <option value="true">Featured (Shown in Hero Slideshow)</option>
                </select>
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Description</label>
                <textarea
                  name="description"
                  rows="3"
                  defaultValue={productModal.data?.description || ''}
                  placeholder="Provide product details..."
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none resize-none"
                ></textarea>
              </div>

              {/* Hidden read-only inputs for reviews parameters if we are in create mode */}
              <input type="hidden" name="rating" defaultValue={productModal.data?.rating || 5} />
              <input type="hidden" name="reviewsCount" defaultValue={productModal.data?.reviewsCount || 0} />

              <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t border-carbon-800">
                <button
                  type="button"
                  onClick={() => setProductModal({ open: false, mode: 'create', data: null })}
                  className="bg-carbon-800 text-slate-300 px-5 py-3 rounded-xl text-sm font-bold hover:bg-carbon-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 px-6 py-3 rounded-xl text-sm font-black hover:opacity-90 transition-all shadow-lg shadow-neon-cyan/10"
                >
                  {productModal.mode === 'create' ? 'Add to Catalog' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= CATEGORY MODAL ================= */}
      {categoryModal.open && (
        <div className="fixed inset-0 bg-carbon-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-carbon-900 border border-carbon-800 rounded-3xl w-full max-w-md p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-white">
                {categoryModal.mode === 'create' ? 'Add New Category' : 'Edit Category'}
              </h2>
              <button
                onClick={() => setCategoryModal({ open: false, mode: 'create', data: null })}
                className="p-1.5 rounded-lg bg-carbon-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Category Tag (ID Key)</label>
                <input
                  type="text"
                  name="id"
                  required
                  disabled={categoryModal.mode === 'edit'}
                  defaultValue={categoryModal.data?.id || ''}
                  placeholder="e.g. drift, crawler, upgrades"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none disabled:opacity-50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Display Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  defaultValue={categoryModal.data?.name || ''}
                  placeholder="e.g. Pro Drifters"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Image URL</label>
                <input
                  type="text"
                  name="image"
                  required
                  defaultValue={categoryModal.data?.image || ''}
                  placeholder="e.g. https://images.unsplash.com/..."
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Badge Tag</label>
                <input
                  type="text"
                  name="badge"
                  defaultValue={categoryModal.data?.badge || ''}
                  placeholder="e.g. Trending, Hot Upgrade"
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase">Description</label>
                <textarea
                  name="description"
                  rows="3"
                  defaultValue={categoryModal.data?.description || ''}
                  placeholder="Summary of this catalog category..."
                  className="w-full bg-carbon-850 border border-carbon-700 focus:border-neon-cyan text-white rounded-xl py-3 px-4 text-sm outline-none resize-none"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-carbon-800">
                <button
                  type="button"
                  onClick={() => setCategoryModal({ open: false, mode: 'create', data: null })}
                  className="bg-carbon-800 text-slate-300 px-5 py-3 rounded-xl text-sm font-bold hover:bg-carbon-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-neon-cyan to-neon-blue text-carbon-950 px-6 py-3 rounded-xl text-sm font-black hover:opacity-90 transition-all shadow-lg shadow-neon-cyan/10"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= DELETE CONFIRMATION MODAL ================= */}
      {deleteConfirm.open && (
        <div className="fixed inset-0 bg-carbon-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-carbon-900 border border-nitro-red/30 rounded-3xl w-full max-w-sm p-6 text-center space-y-4 shadow-2xl shadow-nitro-red/5">
            <div className="w-16 h-16 rounded-full bg-nitro-red/10 border border-nitro-red/20 text-nitro-red flex items-center justify-center mx-auto">
              <Trash2 className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-white">Confirm Removal</h3>
              <p className="text-slate-400 text-sm">
                Are you sure you want to delete <span className="text-white font-bold">"{deleteConfirm.name}"</span>? This action is irreversible.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirm({ open: false, type: '', id: '', name: '' })}
                className="flex-1 bg-carbon-800 hover:bg-carbon-700 text-slate-300 py-3 rounded-xl text-sm font-bold transition-colors"
              >
                Keep
              </button>
              <button
                onClick={() => {
                  if (deleteConfirm.type === 'product') {
                    handleDeleteProduct(deleteConfirm.id);
                  } else {
                    handleDeleteCategory(deleteConfirm.id);
                  }
                }}
                className="flex-1 bg-nitro-red hover:bg-nitro-red/90 text-white py-3 rounded-xl text-sm font-black transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
