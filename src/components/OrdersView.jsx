import React from 'react';
import { Search, ShoppingCart, XCircle, Truck, Eye, Trash2 } from 'lucide-react';

const STATUSES = ['All', 'Pending', 'Processing', 'Order Picked', 'Denied', 'Delivered'];

export default function OrdersView({
  orders,
  loading,
  statusFilter,
  setStatusFilter,
  searchQuery,
  setSearchQuery,
  onUpdateStatus,
  onViewOrder,
  onDeleteOrder
}) {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Order Picked':
        return 'bg-[#3e8914] text-white border-[#3e8914]';
      case 'Denied':
        return 'bg-white text-neutral-400 border-neutral-300 line-through';
      case 'Delivered':
        return 'bg-[#181c18] text-white border-[#181c18]';
      case 'Processing':
        return 'bg-neutral-100 text-[#181c18] border-neutral-300';
      default:
        return 'bg-white text-[#181c18] border-neutral-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-200">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
            Customer Operations
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
            Order Management
          </h1>
          <p className="text-xs text-neutral-600 mt-1">
            Review incoming orders, process fresh harvests, and update status as <strong>Order Picked</strong> or <strong>Denied</strong>.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#3e8914]" />
          <input
            type="text"
            placeholder="Search by ID, name, city, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-neutral-300 text-[#181c18] focus:outline-none focus:border-[#3e8914]"
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-neutral-200">
        {STATUSES.map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap border transition ${
              statusFilter === status
                ? 'bg-[#181c18] text-white border-[#181c18]'
                : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
            }`}
          >
            {status} {status === 'All' ? `(${orders.length})` : ''}
          </button>
        ))}
      </div>

      <div className="bg-white border border-neutral-200">
        {loading ? (
          <div className="py-12 text-center text-xs text-neutral-500 uppercase tracking-widest">
            Loading customer orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="w-10 h-10 text-[#3e8914] mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#181c18]">No Orders Found</h3>
            <p className="text-xs text-neutral-500 mt-1">No customer orders match the current filter criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-600 font-bold uppercase tracking-[0.14em] text-[10px]">
                  <th className="py-3.5 px-4">Order Number</th>
                  <th className="py-3.5 px-4">Customer & Delivery</th>
                  <th className="py-3.5 px-4">Items</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-center">Update Status</th>
                  <th className="py-3.5 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-neutral-50 transition">
                    <td className="py-4 px-4 align-top">
                      <button
                        onClick={() => onViewOrder(order)}
                        className="font-bold text-[#181c18] hover:text-[#3e8914] hover:underline block text-xs"
                      >
                        {order.orderNumber}
                      </button>
                      <span className="text-[10px] text-neutral-500 block mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      <span className="text-[10px] text-[#181c18] bg-neutral-100 border border-neutral-200 px-2 py-0.5 inline-block mt-1">
                        {order.paymentMethod}
                      </span>
                    </td>

                    <td className="py-4 px-4 align-top">
                      <div className="font-bold text-[#181c18]">{order.customerName}</div>
                      <div className="text-[11px] text-neutral-600">{order.customerPhone}</div>
                      <div className="text-[10px] text-neutral-500 line-clamp-1 max-w-xs mt-0.5">
                        {order.shippingAddress}, {order.city}
                      </div>
                    </td>

                    <td className="py-4 px-4 align-top">
                      <div className="space-y-1 max-w-xs">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-[11px] text-neutral-700">
                            <span className="font-bold text-[#3e8914]">{item.quantity}x</span>
                            <span className="line-clamp-1">{item.productName}</span>
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className="py-4 px-4 align-top font-serif font-bold text-sm text-[#181c18]">
                      ₹{order.totalAmount?.toFixed(2)}
                    </td>

                    <td className="py-4 px-4 align-top">
                      <span className={`inline-block px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold border ${getStatusBadge(order.status)}`}>
                        {order.status}
                      </span>
                    </td>

                    <td className="py-4 px-4 align-top text-center">
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        <button
                          onClick={() => onUpdateStatus(order.id, 'Order Picked')}
                          disabled={order.status === 'Order Picked'}
                          className="px-2.5 py-1.5 bg-[#3e8914] hover:bg-[#181c18] disabled:opacity-35 text-white text-[10px] uppercase tracking-wider font-bold transition flex items-center gap-1"
                        >
                          <Truck className="w-3 h-3" />
                          <span>Pick</span>
                        </button>

                        <button
                          onClick={() => onUpdateStatus(order.id, 'Denied')}
                          disabled={order.status === 'Denied'}
                          className="px-2.5 py-1.5 border border-neutral-300 bg-white hover:bg-[#181c18] hover:text-white disabled:opacity-35 text-[#181c18] text-[10px] uppercase tracking-wider font-bold transition flex items-center gap-1"
                        >
                          <XCircle className="w-3 h-3" />
                          <span>Deny</span>
                        </button>

                        <select
                          value={order.status}
                          onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                          className="bg-white text-[11px] font-semibold text-[#181c18] border border-neutral-300 px-2 py-1 focus:outline-none focus:border-[#3e8914]"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Order Picked">Order Picked</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Denied">Denied</option>
                        </select>
                      </div>
                    </td>

                    <td className="py-4 px-4 align-top text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onViewOrder(order)}
                          className="p-2 border border-neutral-300 bg-white hover:bg-[#181c18] text-[#181c18] hover:text-white transition"
                          title="View Full Invoice"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteOrder(order.id)}
                          className="p-2 border border-neutral-300 bg-white hover:bg-[#181c18] text-neutral-500 hover:text-white transition"
                          title="Delete Order"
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
