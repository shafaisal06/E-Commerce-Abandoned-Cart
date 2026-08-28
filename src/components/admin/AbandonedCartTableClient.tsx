'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CartDTO, RecoveryChannel } from '@/types';
import { formatCurrency, formatDate, formatTimeAgo } from '@/lib/utils';
import {
  PhoneCall,
  Mail,
  MessageSquare,
  MessageCircle,
  Clock,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  X,
  Send,
  User,
  ShoppingBag,
} from 'lucide-react';

interface Props {
  initialCarts: CartDTO[];
}

export function AbandonedCartTableClient({ initialCarts }: Props) {
  const router = useRouter();
  const [carts, setCarts] = useState<CartDTO[]>(initialCarts);
  const [selectedCart, setSelectedCart] = useState<CartDTO | null>(null);
  const [recoveryModalCart, setRecoveryModalCart] = useState<CartDTO | null>(null);

  // Recovery Modal Form State
  const [channel, setChannel] = useState<RecoveryChannel>('VOICE');
  const [notes, setNotes] = useState('Customer left at checkout step. Offer 10% coupon.');
  const [incentive, setIncentive] = useState('10% off code: RECOVER10');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const handleStartRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryModalCart) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/recovery/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartId: recoveryModalCart.id,
          customerId: recoveryModalCart.customerId,
          channel,
          notes,
          incentiveOffered: incentive,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setActionSuccess(`Recovery attempt created for cart ${recoveryModalCart.id.slice(0, 8)} via ${channel}!`);
        setRecoveryModalCart(null);
        router.refresh();
      } else {
        alert('Failed: ' + data.error);
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickRecover = async (cartId: string) => {
    try {
      const res = await fetch(`/api/cart/${cartId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'RECOVERED' }),
      });
      const data = await res.json();
      if (data.success) {
        setActionSuccess(`Cart ${cartId.slice(0, 8)} marked as RECOVERED.`);
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      
      {actionSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center justify-between animate-fade-in">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{actionSuccess}</span>
          </div>
          <button onClick={() => setActionSuccess(null)} className="text-emerald-400 hover:text-emerald-200">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Table Container */}
      <div className="bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Abandoned Carts Queue</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Carts identified with inactivity exceeding the configured timeout.
            </p>
          </div>
          <span className="bg-slate-900 text-slate-300 text-xs font-mono font-bold px-3 py-1.5 rounded-xl border border-slate-700">
            {carts.length} records
          </span>
        </div>

        {carts.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-900 text-slate-500 flex items-center justify-center mx-auto">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-slate-300">No abandoned carts currently recorded.</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Add items in the store, wait 1–2 minutes, or click "Run Abandoned Cart Detector" in the top bar to trigger detection.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/60 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800 text-[10px]">
                <tr>
                  <th className="p-4 pl-6">Customer & Contact</th>
                  <th className="p-4">Items & Basket</th>
                  <th className="p-4">Cart Total</th>
                  <th className="p-4">Inactivity / Last Activity</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {carts.map((cart) => {
                  const customer = cart.customer;
                  const itemsCount = cart.items?.length || 0;
                  const attemptsCount = (cart as any).recoveryAttempts?.length || 0;

                  return (
                    <tr key={cart.id} className="hover:bg-slate-900/40 transition">
                      
                      {/* Customer Info */}
                      <td className="p-4 pl-6">
                        {customer ? (
                          <div className="space-y-0.5">
                            <div className="font-bold text-white flex items-center space-x-1.5">
                              <User className="w-3.5 h-3.5 text-emerald-400" />
                              <span>{customer.name}</span>
                            </div>
                            <div className="text-slate-400 text-[11px]">{customer.email}</div>
                            {customer.phone && (
                              <div className="text-slate-400 text-[11px] font-mono">{customer.phone}</div>
                            )}
                          </div>
                        ) : (
                          <div className="text-slate-500 italic">
                            <span>Anonymous Session</span>
                            <div className="text-[10px] font-mono text-slate-600">{cart.sessionId.slice(0, 16)}...</div>
                          </div>
                        )}
                      </td>

                      {/* Items */}
                      <td className="p-4">
                        <div className="space-y-1">
                          <span className="font-bold text-white">{itemsCount} {itemsCount === 1 ? 'item' : 'items'}</span>
                          <div className="text-[11px] text-slate-400 truncate max-w-[200px]">
                            {cart.items?.map((it) => it.product?.name || 'Item').join(', ')}
                          </div>
                        </div>
                      </td>

                      {/* Value */}
                      <td className="p-4">
                        <div className="font-mono font-extrabold text-white text-sm">
                          {formatCurrency(cart.total)}
                        </div>
                        {cart.discount > 0 && (
                          <div className="text-[10px] text-emerald-400 font-semibold">
                            Discount: -{formatCurrency(cart.discount)}
                          </div>
                        )}
                      </td>

                      {/* Inactivity */}
                      <td className="p-4">
                        <div className="space-y-0.5">
                          <span className="font-semibold text-amber-400 flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{formatTimeAgo(cart.lastActivityAt)}</span>
                          </span>
                          <span className="text-[10px] text-slate-400 block">
                            {formatDate(cart.lastActivityAt)}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="p-4">
                        <div className="space-y-1">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              cart.status === 'ABANDONED'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                : cart.status === 'RECOVERY_IN_PROGRESS'
                                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                : cart.status === 'RECOVERED'
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {cart.status}
                          </span>
                          {attemptsCount > 0 && (
                            <div className="text-[10px] text-slate-400">
                              {attemptsCount} recovery attempt(s)
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => setSelectedCart(cart)}
                            className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-700 transition"
                            title="View Cart Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {cart.status !== 'RECOVERED' && (
                            <button
                              onClick={() => setRecoveryModalCart(cart)}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center space-x-1.5"
                            >
                              <PhoneCall className="w-3 h-3" />
                              <span>Start Recovery</span>
                            </button>
                          )}

                          {cart.status === 'ABANDONED' && (
                            <button
                              onClick={() => handleQuickRecover(cart.id)}
                              className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-emerald-400 text-xs font-semibold rounded-xl border border-slate-700 transition"
                              title="Mark as Recovered"
                            >
                              Recover
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recovery Modal */}
      {recoveryModalCart && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 text-white shadow-2xl relative">
            <button
              onClick={() => setRecoveryModalCart(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-900 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Start Recovery Dispatch</h3>
                <p className="text-xs text-slate-400">
                  Phase 1 preparation for Agentic AI voice & message recovery.
                </p>
              </div>
            </div>

            {/* Target info */}
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Target Customer:</span>
                <span className="font-bold text-white">
                  {recoveryModalCart.customer?.name || 'Anonymous User'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Contact Email:</span>
                <span className="font-mono text-emerald-400">
                  {recoveryModalCart.customer?.email || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Contact Phone:</span>
                <span className="font-mono text-emerald-400">
                  {recoveryModalCart.customer?.phone || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-800 font-bold">
                <span className="text-slate-400">Cart Total:</span>
                <span className="text-white">{formatCurrency(recoveryModalCart.total)}</span>
              </div>
            </div>

            <form onSubmit={handleStartRecovery} className="space-y-4">
              {/* Channel Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Recovery Channel
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {(['VOICE', 'SMS', 'WHATSAPP', 'EMAIL', 'CHAT'] as RecoveryChannel[]).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setChannel(ch)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition text-center ${
                        channel === ch
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>

              {/* Incentive Code */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Incentive / Coupon Offered
                </label>
                <input
                  type="text"
                  value={incentive}
                  onChange={(e) => setIncentive(e.target.value)}
                  placeholder="e.g. 15% discount: SAVE15"
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none font-mono"
                />
              </div>

              {/* Agent Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Context / Objection Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setRecoveryModalCart(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-900 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Initiating...' : 'Dispatch Recovery Request'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cart Details Drawer */}
      {selectedCart && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 text-white shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedCart(null)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-900 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">
                Cart ID: {selectedCart.id}
              </span>
              <h3 className="text-xl font-bold text-white mt-1">Cart Items Breakdown</h3>
            </div>

            <div className="space-y-3 divide-y divide-slate-800">
              {selectedCart.items?.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{item.product?.name}</div>
                    <div className="text-slate-400">Qty: {item.quantity} × {formatCurrency(item.unitPrice)}</div>
                  </div>
                  <div className="font-mono font-bold text-white">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-slate-900 rounded-2xl space-y-1.5 text-xs text-slate-400 border border-slate-800">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="text-white">{formatCurrency(selectedCart.subtotal)}</span>
              </div>
              {selectedCart.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount:</span>
                  <span>-{formatCurrency(selectedCart.discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Tax:</span>
                <span className="text-white">{formatCurrency(selectedCart.tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-white pt-2 border-t border-slate-800">
                <span>Total:</span>
                <span className="text-emerald-400">{formatCurrency(selectedCart.total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
