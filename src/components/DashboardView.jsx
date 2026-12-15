import React from 'react';
import { IndianRupee, ShoppingCart, Package, Clock, TrendingUp, ArrowRight, Layers, Truck } from 'lucide-react';

export default function DashboardView({ stats, onSelectTab, onUpdateOrderStatus, onViewOrder, categoriesCount = 0, prioritizedCount = 0 }) {
  if (!stats) return null;

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
            Overview & Metrics
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
            Operations Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onSelectTab('settings')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-neutral-100 text-[#181c18] border border-neutral-300 text-xs uppercase tracking-[0.14em] font-semibold transition"
          >
            <Truck className="w-3.5 h-3.5 text-[#3e8914]" />
            <span>Delivery Settings</span>
          </button>

          <button
            onClick={() => onSelectTab('categories')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-[#181c18] text-[#181c18] hover:text-white border border-neutral-300 text-xs uppercase tracking-[0.14em] font-semibold transition"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Category Priority ({prioritizedCount}/{categoriesCount})</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-neutral-200 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.18em]">Total Sales</span>
            <div className="w-9 h-9 bg-[#181c18] text-white flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-5">
            <span className="font-serif text-3xl font-bold text-[#181c18]">
              ₹{stats.totalRevenue?.toFixed(2) || '0.00'}
            </span>
            <span className="text-[11px] text-[#3e8914] font-semibold mt-1.5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Store Revenue
            </span>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.18em]">Total Orders</span>
            <div className="w-9 h-9 bg-[#3e8914] text-white flex items-center justify-center">
              <ShoppingCart className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-5">
            <span className="font-serif text-3xl font-bold text-[#181c18]">
              {stats.totalOrders || 0}
            </span>
            <button
              onClick={() => onSelectTab('orders')}
              className="text-[11px] text-[#3e8914] hover:text-[#181c18] hover:underline font-semibold block mt-1.5"
            >
              Manage all customer orders →
            </button>
          </div>
        </div>

        <div className="bg-white border border-neutral-200 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.18em]">Live Catalog</span>
            <div className="w-9 h-9 bg-neutral-100 border border-neutral-200 text-[#181c18] flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-5">
            <span className="font-serif text-3xl font-bold text-[#181c18]">
              {stats.totalProducts || 0}
            </span>
            <span className="text-[11px] text-neutral-500 font-medium block mt-1.5">
              {stats.totalStock || 0} units across {categoriesCount} categories
            </span>
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#181c18] uppercase tracking-[0.18em]">Pending Orders</span>
            <div className="w-9 h-9 bg-[#181c18] text-white flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-5">
            <span className="font-serif text-3xl font-bold text-[#181c18]">
              {stats.statusCounts?.Pending || 0}
            </span>
            <span className="text-[11px] text-[#3e8914] font-semibold block mt-1.5">
              Awaiting processing
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-neutral-200 p-6">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3e8914] mb-4">
          Order Status Pipeline
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Pending', value: stats.statusCounts?.Pending || 0, tint: 'bg-neutral-50' },
            { label: 'Processing', value: stats.statusCounts?.Processing || 0, tint: 'bg-neutral-50' },
            { label: 'Order Picked', value: stats.statusCounts?.['Order Picked'] || 0, tint: 'bg-neutral-100' },
            { label: 'Delivered', value: stats.statusCounts?.Delivered || 0, tint: 'bg-[#181c18] text-white' },
            { label: 'Denied / Cancelled', value: stats.statusCounts?.Denied || 0, tint: 'bg-white' }
          ].map((item) => (
            <div key={item.label} className={`p-4 border border-neutral-200 ${item.tint}`}>
              <span className={`text-[10px] uppercase tracking-wider font-semibold block ${item.tint.includes('bg-[#181c18]') ? 'text-neutral-300' : 'text-neutral-500'}`}>
                {item.label}
              </span>
              <span className={`font-serif text-2xl font-bold mt-1 block ${item.tint.includes('bg-[#181c18]') ? 'text-white' : 'text-[#181c18]'}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-neutral-200 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#181c18]">
              Recent Customer Orders
            </h2>
            <p className="text-xs text-neutral-500">Quickly update order status as Order Picked or Denied</p>
          </div>
          <button
            onClick={() => onSelectTab('orders')}
            className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#181c18] hover:bg-[#181c18] hover:text-white flex items-center gap-1.5 bg-neutral-100 border border-neutral-300 px-4 py-2 transition"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-500 font-bold uppercase tracking-[0.14em] text-[10px]">
                <th className="pb-3">Order ID</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Items</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {stats.recentOrders?.map((order) => (
                <tr key={order.id} className="hover:bg-neutral-50 transition">
                  <td className="py-4 font-bold text-[#181c18]">
                    <button
                      onClick={() => onViewOrder(order)}
                      className="hover:underline text-[#3e8914]"
                    >
                      {order.orderNumber}
                    </button>
                  </td>
                  <td className="py-4">
                    <div className="font-semibold text-[#181c18]">{order.customerName}</div>
                    <div className="text-[10px] text-neutral-500">{order.city} • {order.customerPhone}</div>
                  </td>
                  <td className="py-4 text-neutral-600">
                    {order.items?.length || 0} items ({order.items?.map((i) => i.productName).join(', ').slice(0, 26)}...)
                  </td>
                  <td className="py-4 font-serif font-bold text-[#181c18]">
                    ₹{order.totalAmount?.toFixed(2)}
                  </td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold border ${
                      order.status === 'Delivered'
                        ? 'bg-[#181c18] text-white border-[#181c18]'
                        : order.status === 'Order Picked'
                        ? 'bg-[#3e8914] text-white border-[#3e8914]'
                        : order.status === 'Denied'
                        ? 'bg-white text-neutral-400 border-neutral-300 line-through'
                        : 'bg-neutral-100 text-[#181c18] border-neutral-300'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'Order Picked')}
                        disabled={order.status === 'Order Picked'}
                        className="px-3 py-1.5 bg-[#3e8914] hover:bg-[#181c18] disabled:opacity-35 text-white text-[10px] uppercase tracking-wider font-semibold transition"
                      >
                        Pick Order
                      </button>
                      <button
                        onClick={() => onUpdateOrderStatus(order.id, 'Denied')}
                        disabled={order.status === 'Denied'}
                        className="px-3 py-1.5 border border-neutral-300 bg-white hover:bg-[#181c18] hover:text-white disabled:opacity-35 text-[#181c18] text-[10px] uppercase tracking-wider font-semibold transition"
                      >
                        Deny
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
