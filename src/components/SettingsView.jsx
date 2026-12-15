import React, { useState, useEffect } from 'react';
import { Truck, IndianRupee, Check, AlertCircle } from 'lucide-react';

export default function SettingsView({ settings, onSaveSettings }) {
  const [deliveryCharge, setDeliveryCharge] = useState('50');
  const [freeDeliveryThreshold, setFreeDeliveryThreshold] = useState('499');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (settings) {
      setDeliveryCharge(String(settings.deliveryCharge ?? 50));
      setFreeDeliveryThreshold(String(settings.freeDeliveryThreshold ?? 499));
    }
  }, [settings]);

  const parsedCharge = Number(deliveryCharge);
  const parsedThreshold = Number(freeDeliveryThreshold);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSavedNotice(false);

    if (!Number.isFinite(parsedCharge) || parsedCharge < 0) {
      setError('Delivery charge must be 0 or higher.');
      return;
    }
    if (!Number.isFinite(parsedThreshold) || parsedThreshold < 0) {
      setError('Free delivery limit must be 0 or higher.');
      return;
    }

    try {
      setSaving(true);
      await onSaveSettings({
        deliveryCharge: parsedCharge,
        freeDeliveryThreshold: parsedThreshold
      });
      setSaving(false);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (err) {
      setSaving(false);
      setError(err.message || 'Failed to save delivery settings.');
    }
  };

  const isAlwaysFree = parsedCharge <= 0 || parsedThreshold <= 0;

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-neutral-200">
        <span className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
          Storefront Checkout Rules
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
          Delivery Charge & Free Limit
        </h1>
        <p className="text-xs text-neutral-600 mt-1 max-w-2xl">
          Control the flat delivery fee and minimum subtotal required for free delivery across the Storefront bag and checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white border border-neutral-200 p-6 space-y-5">
          {error && (
            <div className="p-3 bg-neutral-100 border border-neutral-400 text-[#181c18] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#3e8914] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1.5">
              Standard Delivery Charge (₹)
            </label>
            <div className="relative">
              <IndianRupee className="w-4 h-4 absolute left-3 top-2.5 text-[#3e8914]" />
              <input
                type="number"
                min="0"
                step="1"
                required
                value={deliveryCharge}
                onChange={(e) => setDeliveryCharge(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm font-semibold bg-white border border-neutral-300 text-[#181c18] focus:outline-none focus:border-[#3e8914]"
              />
            </div>
            <p className="text-[11px] text-neutral-500 mt-1">
              Set to <strong>0</strong> to offer free delivery on every order regardless of cart value.
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#181c18] uppercase tracking-[0.14em] mb-1.5">
              Free Delivery Minimum Order Limit (₹)
            </label>
            <div className="relative">
              <IndianRupee className="w-4 h-4 absolute left-3 top-2.5 text-[#3e8914]" />
              <input
                type="number"
                min="0"
                step="1"
                required
                value={freeDeliveryThreshold}
                onChange={(e) => setFreeDeliveryThreshold(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm font-semibold bg-white border border-neutral-300 text-[#181c18] focus:outline-none focus:border-[#3e8914]"
              />
            </div>
            <p className="text-[11px] text-neutral-500 mt-1">
              Orders with subtotal equal to or above this amount automatically get free delivery. Set to <strong>0</strong> for always free delivery.
            </p>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-[0.14em] font-semibold transition"
            >
              {saving ? 'Saving...' : 'Save Delivery Settings'}
            </button>

            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3e8914]">
                <Check className="w-4 h-4" /> Saved & Synced Live
              </span>
            )}
          </div>
        </form>

        <div className="lg:col-span-5 bg-neutral-50 border border-neutral-200 p-6 space-y-4">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
            <Truck className="w-4 h-4" />
            <span>Live Storefront Checkout Rule</span>
          </div>

          <div className="bg-white border border-neutral-200 p-5 space-y-3">
            {isAlwaysFree ? (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#181c18]">Free Delivery Active</h3>
                <p className="text-xs text-neutral-600 mt-1">
                  All customer orders currently qualify for <strong>₹0 delivery fee</strong>.
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-between text-xs border-b border-neutral-200 pb-2">
                  <span className="text-neutral-600">Orders below ₹{parsedThreshold.toFixed(0)}</span>
                  <strong className="text-[#181c18]">₹{parsedCharge.toFixed(2)} delivery</strong>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-600">Orders ₹{parsedThreshold.toFixed(0)} and above</span>
                  <strong className="text-[#3e8914]">FREE delivery</strong>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
