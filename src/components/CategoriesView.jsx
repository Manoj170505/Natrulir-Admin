import React, { useState } from 'react';
import { Plus, Edit, Trash2, Star, ArrowUp, ArrowDown, Layers, Eye, ChevronDown } from 'lucide-react';

export default function CategoriesView({
  categories,
  loading,
  onAddNew,
  onEdit,
  onDelete,
  onTogglePriority,
  onMoveOrder
}) {
  const [segmentFilter, setSegmentFilter] = useState('All');

  const prioritized = categories.filter((c) => c.isPrioritized);
  const moreMenu = categories.filter((c) => !c.isPrioritized);
  const filteredCategories =
    segmentFilter === 'All' ? categories : categories.filter((c) => (c.segment || 'Microgreens') === segmentFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-neutral-200">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
            Segments, Categories & Nav Priority
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
            Category Architecture
          </h1>
          <p className="text-xs text-neutral-600 mt-1 max-w-2xl">
            Manage <strong>Microgreens</strong> and <strong>Food Products</strong> categories, set their page-to-page order, and select which ones appear directly in the main navbar vs <strong>More Categories</strong>.
          </p>
        </div>

        <button
          onClick={onAddNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-[0.14em] font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Live Storefront Navbar Preview */}
      <div className="bg-neutral-50 border border-neutral-200 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-bold text-[#181c18]">
            <Eye className="w-3.5 h-3.5 text-[#3e8914]" />
            <span>Live Storefront Navbar Preview</span>
          </div>
          <span className="text-[11px] text-neutral-600">
            <strong>{prioritized.length}</strong> prioritized in bar • <strong>{moreMenu.length}</strong> in More Categories
          </span>
        </div>

        <div className="bg-[#181c18] border border-neutral-800 px-5 py-3 flex flex-wrap items-center gap-3 text-xs font-medium text-white">
          <span className="px-2.5 py-1 bg-white/15">Home</span>
          {prioritized.map((cat) => (
            <span key={cat.id} className="px-2.5 py-1 bg-white/10 border border-white/15">
              {cat.name}
            </span>
          ))}
          {moreMenu.length > 0 && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 border border-white/25">
              More Categories ({moreMenu.length}) <ChevronDown className="w-3 h-3" />
            </span>
          )}
          <span className="px-2.5 py-1 text-white/80">Insights</span>
        </div>
      </div>

      {/* Segment Filter Tabs */}
      <div className="flex items-center gap-2">
        {['All', 'Microgreens', 'Food Products'].map((seg) => (
          <button
            key={seg}
            onClick={() => setSegmentFilter(seg)}
            className={`px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-semibold border transition ${
              segmentFilter === seg
                ? 'bg-[#181c18] text-white border-[#181c18]'
                : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            {seg} ({seg === 'All' ? categories.length : categories.filter((c) => (c.segment || 'Microgreens') === seg).length})
          </button>
        ))}
      </div>

      {/* Categories Table */}
      <div className="bg-white border border-neutral-200">
        {loading ? (
          <div className="py-12 text-center text-xs text-neutral-500 uppercase tracking-widest">
            Loading categories...
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-16 px-4">
            <Layers className="w-10 h-10 text-[#3e8914] mx-auto mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#181c18]">No Categories Found</h3>
            <button
              onClick={onAddNew}
              className="mt-4 px-5 py-2.5 bg-[#181c18] text-white text-xs uppercase tracking-widest font-semibold"
            >
              + Add Category
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-[0.14em] text-[10px]">
                  <th className="py-3.5 px-4">Order</th>
                  <th className="py-3.5 px-4">Segment</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Products</th>
                  <th className="py-3.5 px-4">Navbar Placement</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {filteredCategories.map((cat, idx) => (
                  <tr key={cat.id} className="hover:bg-neutral-50 transition">
                    <td className="py-3.5 px-4 align-middle">
                      <div className="flex items-center gap-1.5">
                        <span className="w-7 h-7 bg-neutral-100 border border-neutral-300 flex items-center justify-center font-bold text-[#181c18]">
                          {cat.priorityOrder ?? idx + 1}
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <button
                            onClick={() => onMoveOrder(cat, -1)}
                            className="p-0.5 border border-neutral-300 hover:bg-[#181c18] hover:text-white text-[#181c18] transition"
                            title="Move earlier"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => onMoveOrder(cat, 1)}
                            className="p-0.5 border border-neutral-300 hover:bg-[#181c18] hover:text-white text-[#181c18] transition"
                            title="Move later"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 align-middle">
                      <span className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold border border-neutral-300 bg-neutral-100 text-[#181c18]">
                        {cat.segment || 'Microgreens'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 align-middle">
                      <div className="font-serif text-sm font-bold text-[#181c18]">{cat.name}</div>
                      <div className="text-[11px] text-neutral-500 line-clamp-1 max-w-xs">{cat.description || `/${cat.slug}`}</div>
                    </td>

                    <td className="py-3.5 px-4 align-middle">
                      <span className="inline-block px-2.5 py-1 bg-neutral-100 border border-neutral-200 font-bold text-[#181c18]">
                        {cat.productCount || 0} items
                      </span>
                    </td>

                    <td className="py-3.5 px-4 align-middle">
                      <button
                        onClick={() => onTogglePriority(cat)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-wider font-bold border transition ${
                          cat.isPrioritized
                            ? 'bg-[#3e8914] text-white border-[#3e8914]'
                            : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
                        }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${cat.isPrioritized ? 'fill-white text-white' : 'text-neutral-400'}`} />
                        <span>{cat.isPrioritized ? 'Prioritized (Top Bar)' : 'More Categories'}</span>
                      </button>
                    </td>

                    <td className="py-3.5 px-4 align-middle text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEdit(cat)}
                          className="p-2 border border-neutral-300 bg-white hover:bg-[#181c18] text-[#181c18] hover:text-white transition"
                          title="Edit Category"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(cat)}
                          className="p-2 border border-neutral-300 bg-white hover:bg-[#181c18] text-neutral-500 hover:text-white transition"
                          title="Delete Category"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
