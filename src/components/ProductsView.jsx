import React from 'react';
import { Plus, Search, Edit, Trash2, Package, AlertTriangle } from 'lucide-react';

export default function ProductsView({
  products,
  categories = [],
  loading,
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  onAddNew,
  onEdit,
  onDelete
}) {
  const categoryOptions = ['All', ...categories.map((c) => c.name)];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-neutral-200">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
            Inventory & Store Catalog
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
            Microgreen & Food Products
          </h1>
          <p className="text-xs text-neutral-600 mt-1">
            Add products, assign them to admin-managed categories, and manage stock & pricing.
          </p>
        </div>

        <button
          onClick={onAddNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-[0.14em] font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categoryOptions.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap border transition ${
                categoryFilter === cat
                  ? 'bg-[#181c18] text-white border-[#181c18]'
                  : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#3e8914]" />
          <input
            type="text"
            placeholder="Search products by title or tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-neutral-300 text-[#181c18] focus:outline-none focus:border-[#3e8914]"
          />
        </div>
      </div>

      <div className="bg-white border border-neutral-200">
        {loading ? (
          <div className="py-12 text-center text-xs text-neutral-500 uppercase tracking-widest">
            Loading products...
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-10 h-10 text-[#3e8914] mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#181c18]">No Products Found</h3>
            <p className="text-xs text-neutral-500 mt-1">Try resetting your filter or add a new product.</p>
            <button
              onClick={onAddNew}
              className="mt-4 px-5 py-2 bg-[#181c18] text-white text-xs uppercase tracking-wider font-semibold"
            >
              + Create Product
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-[0.14em] text-[10px]">
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Stock Units</th>
                  <th className="py-3.5 px-4">Badge</th>
                  <th className="py-3.5 px-4">Harvest Cycle</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-neutral-50 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover border border-neutral-200 bg-neutral-100 shrink-0"
                        />
                        <div>
                          <h4 className="font-bold text-[#181c18] line-clamp-1">{product.name}</h4>
                          <span className="text-[10px] text-neutral-500 line-clamp-1">{product.tagline || product.tasteProfile}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="bg-neutral-100 text-[#181c18] px-2.5 py-1 text-[11px] font-semibold border border-neutral-200">
                        {product.category}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-serif font-bold text-[#181c18]">
                      ₹{parseFloat(product.price).toFixed(2)}
                      {product.originalPrice && (
                        <span className="text-[10px] text-neutral-400 line-through block font-sans font-normal">
                          ₹{parseFloat(product.originalPrice).toFixed(2)}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 border ${
                        product.stock < 15
                          ? 'bg-white text-[#181c18] border-[#181c18]'
                          : 'bg-neutral-100 text-[#181c18] border-neutral-200'
                      }`}>
                        {product.stock < 15 && <AlertTriangle className="w-3 h-3 text-[#3e8914]" />}
                        {product.stock} units
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      {product.badge ? (
                        <span className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 bg-[#181c18] text-white">
                          {product.badge}
                        </span>
                      ) : (
                        <span className="text-neutral-400 text-[11px]">—</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-neutral-600 text-[11px]">
                      {product.harvestTime || '—'}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onEdit(product)}
                          className="p-2 border border-neutral-300 bg-white hover:bg-[#181c18] text-[#181c18] hover:text-white transition"
                          title="Edit Product"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDelete(product.id)}
                          className="p-2 border border-neutral-300 bg-white hover:bg-[#181c18] text-neutral-500 hover:text-white transition"
                          title="Delete Product"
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
