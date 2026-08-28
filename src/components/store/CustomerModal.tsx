'use client';

import React, { useState } from 'react';
import { useCart } from './CartContext';
import { setStoredCustomer, clearStoredCustomer } from '@/lib/session';
import { User, Check, X, Sparkles } from 'lucide-react';

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_CUSTOMERS = [
  { name: 'Sarah Jenkins', email: 'sarah.jenkins@example.com', phone: '+1 (555) 234-8901' },
  { name: 'Marcus Vance', email: 'marcus.vance@techcorp.io', phone: '+1 (555) 876-5432' },
  { name: 'Elena Rostova', email: 'elena.rostova@designstudio.org', phone: '+1 (555) 345-6789' },
  { name: 'David Chen', email: 'david.chen@innovate.co', phone: '+1 (555) 901-2345' },
  { name: 'Amara Patel', email: 'amara.patel@gmail.com', phone: '+1 (555) 432-1098' },
];

export function CustomerModal({ isOpen, onClose }: CustomerModalProps) {
  const { customer, cart, refreshCart } = useCart();
  const [name, setName] = useState(customer?.name || '');
  const [email, setEmail] = useState(customer?.email || '');
  const [phone, setPhone] = useState(customer?.phone || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSave = async (custData: { name: string; email: string; phone?: string }) => {
    if (!custData.name || !custData.email) return;
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...custData,
          cartId: cart?.id,
        }),
      });
      const data = await res.json();
      if (data.success && data.customer) {
        setStoredCustomer({
          id: data.customer.id,
          name: data.customer.name,
          email: data.customer.email,
          phone: data.customer.phone || undefined,
        });
        await refreshCart();
        onClose();
      }
    } catch (err) {
      console.error('Failed to update customer:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePresetSelect = (preset: typeof PRESET_CUSTOMERS[0]) => {
    setName(preset.name);
    setEmail(preset.email);
    setPhone(preset.phone);
    handleSave(preset);
  };

  const handleClear = () => {
    clearStoredCustomer();
    setName('');
    setEmail('');
    setPhone('');
    refreshCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-100 overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Customer Identification</h3>
            <p className="text-xs text-slate-500">
              Links your active session & cart to customer contact details for recovery testing.
            </p>
          </div>
        </div>

        {/* Quick Demo Switcher */}
        <div className="mb-5 bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
          <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Quick Test Profiles:</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {PRESET_CUSTOMERS.map((preset) => (
              <button
                key={preset.email}
                onClick={() => handlePresetSelect(preset)}
                className={`text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  customer?.email === preset.email
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200'
                }`}
              >
                <div className="truncate font-semibold">{preset.name}</div>
                <div className="truncate text-[10px] opacity-75">{preset.email.split('@')[0]}</div>
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSave({ name, email, phone });
          }}
          className="space-y-3.5"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Morgan"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
            />
          </div>

          <div className="pt-2 flex items-center space-x-2">
            {customer && (
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-2 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition"
              >
                Clear / Sign Out
              </button>
            )}
            <button
              type="submit"
              disabled={isSubmitting || !name || !email}
              className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold text-sm rounded-xl shadow-sm transition flex items-center justify-center space-x-1.5"
            >
              {isSubmitting ? (
                <span>Saving...</span>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Save Identification</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
