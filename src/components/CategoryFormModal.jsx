import React, { useState, useEffect } from 'react';
import { X, AlertCircle, Star } from 'lucide-react';

const SEGMENTS = ['Microgreens', 'Food Products'];

export default function CategoryFormModal({ isOpen, onClose, initialData, onSave, nextOrder = 1 }) {
  const [formData, setFormData] = useState({
    name: '',
    segment: 'Microgreens',
    description: '',
    image: '',
    isPrioritized: false,
    priorityOrder: String(nextOrder)
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        segment: initialData.segment || 'Microgreens',
        description: initialData.description || '',
        image: initialData.image || '',
        isPrioritized: Boolean(initialData.isPrioritized),
        priorityOrder: initialData.priorityOrder !== undefined ? String(initialData.priorityOrder) : '1'
      });
    } else {
      setFormData({
        name: '',
        segment: 'Microgreens',
        description: '',
        image: '',
        isPrioritized: false,
        priorityOrder: String(nextOrder)
      });
    }
    setError('');
  }, [initialData, isOpen, nextOrder]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.name.trim()) {
      setError('Category name is required.');
      return;
    }

    try {
      setSaving(true);
      await onSave({
        name: formData.name.trim(),
        segment: formData.segment,
        description: formData.description.trim(),
        image: formData.image.trim(),
        isPrioritized: formData.isPrioritized,
        priorityOrder: parseInt(formData.priorityOrder, 10) || 1
      });
      setSaving(false);
      onClose();
    } catch (err) {
      setSaving(false);
      setError(err.message || 'Failed to save category.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-xl bg-white border border-neutral-300 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
              Product Segment & Category
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#181c18]">
              {initialData ? 'Edit Category' : 'Add Storefront Category'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-neutral-100 border border-neutral-400 text-[#181c18] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#3e8914] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Product Segment *
              </label>
              <select
                value={formData.segment}
                onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              >
                {SEGMENTS.map((seg) => (
                  <option key={seg} value={seg}>{seg}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                placeholder="Category name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
              Category Description
            </label>
            <textarea
              rows="2"
              placeholder="Short description shown on this category page..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Display Order
              </label>
              <input
                type="number"
                min="1"
                value={formData.priorityOrder}
                onChange={(e) => setFormData({ ...formData, priorityOrder: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              />
            </div>

            <label className="flex items-start gap-3 p-3 border border-neutral-200 bg-neutral-50 cursor-pointer mt-4 sm:mt-0">
              <input
                type="checkbox"
                checked={formData.isPrioritized}
                onChange={(e) => setFormData({ ...formData, isPrioritized: e.target.checked })}
                className="mt-0.5 accent-[#3e8914]"
              />
              <div>
                <span className="text-xs font-bold text-[#181c18] flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-[#3e8914]" /> Prioritize in Main Navbar
                </span>
                <span className="text-[10px] text-neutral-500 block">
                  Unchecked categories open inside More Categories.
                </span>
              </div>
            </label>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
              Cover Image URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-neutral-300 bg-white text-[#181c18] text-xs uppercase tracking-wider font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-wider font-semibold transition"
            >
              {saving ? 'Saving...' : (initialData ? 'Save Changes' : 'Create Category')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
