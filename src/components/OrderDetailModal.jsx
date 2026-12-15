import React from 'react';
import { X, MapPin, Phone } from 'lucide-react';

export default function OrderDetailModal({ order, isOpen, onClose, onUpdateStatus }) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="relative w-full max-w-2xl bg-white border border-neutral-300 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-2xl font-bold text-[#181c18]">
                Order #{order.orderNumber}
              </h2>
              <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-bold bg-[#181c18] text-white">
                {order.status}
              </span>
            </div>
            <p className="text-xs text-neutral-500 mt-0.5">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="p-4 bg-neutral-50 border border-neutral-200 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#181c18]">Change Status:</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {['Pending', 'Processing', 'Order Picked', 'Delivered', 'Denied'].map((st) => (
                <button
                  key={st}
                  onClick={() => onUpdateStatus(order.id, st)}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold border transition ${
                    order.status === st
                      ? 'bg-[#181c18] text-white border-[#181c18]'
                      : 'bg-white text-[#181c18] border-neutral-300 hover:bg-neutral-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-4 border border-neutral-200 text-xs space-y-2">
              <h4 className="font-bold text-[#3e8914] uppercase tracking-[0.16em] text-[10px] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> Customer Information
              </h4>
              <p><strong>Name:</strong> {order.customerName}</p>
              <p><strong>Email:</strong> {order.customerEmail}</p>
              <p><strong>Phone:</strong> {order.customerPhone}</p>
              <p><strong>Payment:</strong> {order.paymentMethod} ({order.paymentStatus || 'Pending'})</p>
            </div>

            <div className="bg-white p-4 border border-neutral-200 text-xs space-y-2">
              <h4 className="font-bold text-[#3e8914] uppercase tracking-[0.16em] text-[10px] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Shipping Destination
              </h4>
              <p><strong>Street:</strong> {order.shippingAddress}</p>
              <p><strong>City/State:</strong> {order.city} {order.state} {order.postalCode}</p>
              {order.notes && (
                <p className="italic text-neutral-600 bg-neutral-50 p-2 border border-neutral-200">
                  <strong>Notes:</strong> "{order.notes}"
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3e8914]">
              Ordered Items ({order.items?.length || 0})
            </h4>
            <div className="space-y-2">
              {order.items?.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3.5 bg-white border border-neutral-200">
                  <div className="flex items-center gap-3">
                    {item.productImage && (
                      <img src={item.productImage} alt={item.productName} className="w-12 h-12 object-cover border border-neutral-200" />
                    )}
                    <div>
                      <h5 className="text-xs font-bold text-[#181c18]">{item.productName}</h5>
                      <span className="text-[11px] text-neutral-500">
                        {item.category} • ₹{item.price?.toFixed(2)} each
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-neutral-600 block">Qty: {item.quantity}</span>
                    <span className="font-serif font-bold text-xs text-[#181c18]">
                      ₹{((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-neutral-50 border border-neutral-200 text-xs space-y-1.5">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal:</span>
              <span>₹{order.subtotal?.toFixed(2)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#3e8914] font-semibold">
                <span>Discount Applied:</span>
                <span>-₹{order.discount?.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-600">
              <span>Shipping Fee:</span>
              <span>₹{order.shippingFee?.toFixed(2) || '0.00'}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-[#181c18] border-t border-neutral-200 pt-2">
              <span>Total Invoice:</span>
              <span className="font-serif text-base">₹{order.totalAmount?.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
