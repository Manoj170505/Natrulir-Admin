import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Eye } from 'lucide-react';

const BADGES = ['None', 'Bestseller', 'New', 'Seasonal', 'Organic', 'Popular'];

export default function ProductFormModal({ isOpen, onClose, initialData, onSave, categories = [] }) {
  const defaultCat = categories[0]?.name || 'Fresh Greens';

  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    description: '',
    price: '',
    originalPrice: '',
    category: defaultCat,
    image: '',
    badge: 'None',
    stock: '0',
    harvestTime: '',
    nutrition: '',
    tasteProfile: '',
    weight: '',
    featured: false
  });

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const firstCat = categories[0]?.name || 'Fresh Greens';
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        tagline: initialData.tagline || '',
        description: initialData.description || '',
        price: initialData.price ? String(initialData.price) : '',
        originalPrice: initialData.originalPrice ? String(initialData.originalPrice) : '',
        category: initialData.category || firstCat,
        image: initialData.image || '',
        badge: initialData.badge || 'None',
        stock: initialData.stock !== undefined ? String(initialData.stock) : '0',
        harvestTime: initialData.harvestTime || '',
        nutrition: Array.isArray(initialData.nutrition) ? initialData.nutrition.join(', ') : (initialData.nutrition || ''),
        tasteProfile: initialData.tasteProfile || '',
        weight: initialData.weight || '',
        featured: Boolean(initialData.featured)
      });
    } else {
      setFormData({
        name: '',
        tagline: '',
        description: '',
        price: '',
        originalPrice: '',
        category: firstCat,
        image: '',
        badge: 'None',
        stock: '25',
        harvestTime: '',
        nutrition: '',
        tasteProfile: '',
        weight: '',
        featured: false
      });
    }
    setError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const microgreensCats = categories.filter((c) => (c.segment || 'Microgreens') === 'Microgreens');
  const foodCats = categories.filter((c) => c.segment === 'Food Products');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.price || !formData.image) {
      setError('Product Name, Price, and Image URL are required.');
      return;
    }

    try {
      setSaving(true);
      const payload = {
        name: formData.name.trim(),
        tagline: formData.tagline.trim(),
        description: formData.description.trim(),
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
        category: formData.category,
        image: formData.image.trim(),
        badge: formData.badge === 'None' ? null : formData.badge,
        stock: parseInt(formData.stock, 10) || 0,
        harvestTime: formData.harvestTime.trim(),
        nutrition: formData.nutrition.split(',').map((s) => s.trim()).filter(Boolean),
        tasteProfile: formData.tasteProfile.trim(),
        weight: formData.weight.trim(),
        featured: formData.featured
      };

      await onSave(payload);
      setSaving(false);
      onClose();
    } catch (err) {
      setSaving(false);
      setError(err.message || 'Error saving product');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="relative w-full max-w-4xl bg-white border border-neutral-300 shadow-2xl max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
              Catalog Item Editor
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#181c18]">
              {initialData ? 'Edit Product' : 'Add New Product'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            {error && (
              <div className="p-3 bg-neutral-100 border border-neutral-400 text-[#181c18] text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#3e8914] shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Product Name *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter product name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Subtitle / Tagline
              </label>
              <input
                type="text"
                name="tagline"
                placeholder="Short product summary"
                value={formData.tagline}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                >
                  {microgreensCats.length > 0 && (
                    <optgroup label="1. Microgreens">
                      {microgreensCats.map((cat) => (
                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                      ))}
                    </optgroup>
                  )}
                  {foodCats.length > 0 && (
                    <optgroup label="2. Food Products">
                      {foodCats.map((cat) => (
                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                      ))}
                    </optgroup>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Display Badge
                </label>
                <select
                  name="badge"
                  value={formData.badge}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                >
                  {BADGES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="price"
                  required
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Original Price (₹)
                </label>
                <input
                  type="number"
                  step="0.01"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Stock Units
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Harvest / Prep
                </label>
                <input
                  type="text"
                  name="harvestTime"
                  placeholder="Optional"
                  value={formData.harvestTime}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Flavor / Grade
                </label>
                <input
                  type="text"
                  name="tasteProfile"
                  placeholder="Optional"
                  value={formData.tasteProfile}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                  Weight / Pack
                </label>
                <input
                  type="text"
                  name="weight"
                  placeholder="e.g. 150g / 500ml"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Key Highlights (Comma-separated)
              </label>
              <input
                type="text"
                name="nutrition"
                placeholder="Optional tags separated by commas"
                value={formData.nutrition}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Product Image URL *
              </label>
              <input
                type="url"
                name="image"
                required
                placeholder="https://..."
                value={formData.image}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows="3"
                placeholder="Product description..."
                value={formData.description}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-[#181c18]">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="accent-[#3e8914]"
              />
              <span>Feature this product on Storefront Home Page</span>
            </label>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-3 bg-[#181c18] hover:bg-[#3e8914] text-white font-semibold text-xs uppercase tracking-[0.14em] transition"
              >
                {saving ? 'Saving Product...' : (initialData ? 'Update Product' : 'Add Product to Store')}
              </button>
            </div>
          </form>

          <div className="lg:col-span-5 bg-neutral-50 p-6 border border-neutral-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3e8914] flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" /> Storefront Card Preview
                </span>
              </div>

              <div className="bg-white p-4 border border-neutral-200">
                <div className="flex justify-between items-center mb-2">
                  {formData.badge && formData.badge !== 'None' ? (
                    <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 bg-[#181c18] text-white">
                      {formData.badge}
                    </span>
                  ) : <div />}
                  <span className="text-[10px] uppercase tracking-wider text-[#3e8914] font-semibold">{formData.category}</span>
                </div>

                <div className="aspect-square bg-neutral-100 border border-neutral-200 mb-3 overflow-hidden flex items-center justify-center">
                  {formData.image ? (
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[11px] text-neutral-400">Image Preview</span>
                  )}
                </div>

                <h4 className="font-serif text-base font-bold text-[#181c18] line-clamp-1">
                  {formData.name || 'Product Title'}
                </h4>
                <p className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                  {formData.tagline || 'Product tagline'}
                </p>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-neutral-200">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif font-bold text-sm text-[#181c18]">
                      ₹{parseFloat(formData.price || 0).toFixed(2)}
                    </span>
                    {formData.originalPrice && (
                      <span className="text-[10px] text-neutral-400 line-through">
                        ₹{parseFloat(formData.originalPrice).toFixed(2)}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold bg-[#181c18] text-white px-3 py-1">
                    + Add
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 bg-white border border-neutral-200 text-[11px] text-neutral-600 space-y-1">
              <div><strong>Stock:</strong> {formData.stock || 0} units</div>
              <div><strong>Pack:</strong> {formData.weight || '—'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
