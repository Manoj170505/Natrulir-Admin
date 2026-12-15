import React, { useState } from 'react';
import { Plus, Edit, Trash2, Image as ImageIcon, FileText } from 'lucide-react';

export default function InsightsView({ insights = [], loading, onAddNew, onEdit, onDelete }) {
  const [filterType, setFilterType] = useState('All');

  const filtered =
    filterType === 'All' ? insights : insights.filter((item) => item.type === filterType);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-neutral-200">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
            Insights Segment
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
            Gallery & Blogs
          </h1>
          <p className="text-xs text-neutral-600 mt-1">
            Publish photos to the Storefront Gallery and write articles for the Blogs page.
          </p>
        </div>

        <button
          onClick={onAddNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-[0.14em] font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Insight</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        {['All', 'Gallery', 'Blog'].map((t) => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            className={`px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-semibold border transition ${
              filterType === t
                ? 'bg-[#181c18] text-white border-[#181c18]'
                : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            {t} ({t === 'All' ? insights.length : insights.filter((i) => i.type === t).length})
          </button>
        ))}
      </div>

      <div className="bg-white border border-neutral-200">
        {loading ? (
          <div className="py-12 text-center text-xs text-neutral-500 uppercase tracking-widest">
            Loading insights...
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 px-4">
            <FileText className="w-10 h-10 text-[#3e8914] mx-auto mb-3" />
            <h3 className="font-serif text-xl font-bold text-[#181c18]">No Gallery or Blog Entries Yet</h3>
            <p className="text-xs text-neutral-500 mt-1">
              Add your own Gallery photographs or Blog articles to display in the Insights segment.
            </p>
            <button
              onClick={onAddNew}
              className="mt-4 px-5 py-2.5 bg-[#181c18] text-white text-xs uppercase tracking-widest font-semibold"
            >
              + Create Entry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-6">
            {filtered.map((item) => (
              <div key={item.id} className="border border-neutral-200 bg-white flex flex-col justify-between">
                <div>
                  {item.image ? (
                    <div className="aspect-[16/10] bg-neutral-100 border-b border-neutral-200 overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-[16/10] bg-neutral-50 border-b border-neutral-200 flex items-center justify-center text-[#3e8914]">
                      {item.type === 'Gallery' ? <ImageIcon className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
                    </div>
                  )}

                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 bg-[#181c18] text-white text-[10px] uppercase tracking-wider font-bold">
                        {item.type}
                      </span>
                      {item.tag && (
                        <span className="text-[10px] uppercase tracking-wider text-[#3e8914] font-semibold">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-base font-bold text-[#181c18] line-clamp-2">{item.title}</h3>
                    {item.subtitle && (
                      <p className="text-xs text-neutral-600 line-clamp-2">{item.subtitle}</p>
                    )}
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-neutral-200 flex items-center justify-between bg-neutral-50">
                  <span className="text-[10px] text-neutral-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onEdit(item)}
                      className="p-1.5 border border-neutral-300 bg-white hover:bg-[#181c18] text-[#181c18] hover:text-white transition"
                      title="Edit"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-1.5 border border-neutral-300 bg-white hover:bg-[#181c18] text-neutral-500 hover:text-white transition"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
