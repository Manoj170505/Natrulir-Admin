import React, { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';

export default function InsightFormModal({ isOpen, onClose, initialData, onSave }) {
  const [formData, setFormData] = useState({
    type: 'Gallery',
    title: '',
    subtitle: '',
    content: '',
    image: '',
    tag: ''
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        type: initialData.type || 'Gallery',
        title: initialData.title || '',
        subtitle: initialData.subtitle || '',
        content: initialData.content || '',
        image: initialData.image || '',
        tag: initialData.tag || ''
      });
    } else {
      setFormData({
        type: 'Gallery',
        title: '',
        subtitle: '',
        content: '',
        image: '',
        tag: ''
      });
    }
    setError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!formData.title.trim()) {
      setError('Title is required.');
      return;
    }

    try {
      setSaving(true);
      await onSave(formData);
      setSaving(false);
      onClose();
    } catch (err) {
      setSaving(false);
      setError(err.message || 'Failed to save entry.');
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
              Insights Manager
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#181c18]">
              {initialData ? 'Edit Insight' : 'Add Gallery / Blog Entry'}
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Insight Type *
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              >
                <option value="Gallery">Gallery</option>
                <option value="Blog">Blog</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Tag
              </label>
              <input
                type="text"
                placeholder="e.g. Farm Harvest, Growing Guide"
                value={formData.tag}
                onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
              Title *
            </label>
            <input
              type="text"
              required
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
              Subtitle / Summary
            </label>
            <input
              type="text"
              placeholder="Short summary"
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
              Image URL
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
            />
          </div>

          {formData.type === 'Blog' && (
            <div>
              <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1">
                Article Content
              </label>
              <textarea
                rows="4"
                placeholder="Write your blog content..."
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
              />
            </div>
          )}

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
              {saving ? 'Saving...' : (initialData ? 'Save Changes' : 'Publish')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
