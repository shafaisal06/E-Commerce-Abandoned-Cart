'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/store/CartContext';
import { formatCurrency } from '@/lib/utils';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  ShieldCheck,
  Truck,
  Sparkles,
  User,
  Clock,
  LayoutDashboard
} from 'lucide-react';
import { CustomerModal } from '@/components/store/CustomerModal';

export default function CartPage() {
  const {
    cart,
    isLoading,
    updateQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
    customer,
  } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError?: boolean } | null>(
    null
  );
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);

  const items = cart?.items || [];
  const isEmpty = items.length === 0;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = await applyCoupon(couponInput.trim());
    if (res.success) {
      setCouponMessage({ text: 'Coupon applied successfully!' });
      setCouponInput('');
    } else {
      setCouponMessage({ text: res.message || 'Invalid coupon code', isError: true });
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-slate-500 text-sm font-medium">Loading your cart...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Shopping Cart</h1>
        <p className="text-sm text-slate-500 mt-1">
          {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      {/* Abandonment Testing Notice Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3.5">
          <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl flex-shrink-0 mt-0.5">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-sm">Testing Abandoned Cart Recovery?</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                Dev Tool
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              1. Make sure a customer is identified ({customer ? <strong className="text-emerald-400">{customer.name} ({customer.email})</strong> : <span className="text-amber-400 font-semibold">No customer identified yet</span>}). <br />
              2. Leave this site or wait 1–2 minutes. The backend detector will transition this cart to <code className="bg-slate-800 px-1 py-0.5 rounded text-amber-400">ABANDONED</code>. <br />
              3. Check the <Link href="/admin/carts" className="text-emerald-400 underline font-semibold">Admin Abandoned Carts Table</Link> to start recovery.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0">
          <button
            onClick={() => setIsCustomerModalOpen(true)}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
          >
            <User className="w-3.5 h-3.5 text-emerald-400" />
            <span>{customer ? 'Change Customer' : 'Identify Customer'}</span>
          </button>
          <Link
            href="/admin"
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center space-x-1.5 shadow-sm"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Admin Hub</span>
          </Link>
        </div>
      </div>

      {isEmpty ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-5 shadow-sm max-w-lg mx-auto">
          <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Your shopping cart is empty</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              You haven't added any products to your cart yet. Explore our luxury collections to get started!
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow-md transition"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Items Table */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm divide-y divide-slate-100">
              {items.map((item) => {
                const product = item.product;
                const images = product?.images || [];
                const mainImg =
                  images[0] ||
                  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80';

                return (
                  <div
                    key={item.id}
                    className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
                        <img
                          src={mainImg}
                          alt={product?.name || 'Product'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                          {product?.brand}
                        </span>
                        <Link
                          href={`/products/${product?.id}`}
                          className="block text-sm sm:text-base font-bold text-slate-900 hover:text-emerald-600 transition"
                        >
                          {product?.name}
                        </Link>
                        <div className="text-xs font-semibold text-slate-500 mt-1">
                          Unit Price: <span className="text-slate-900 font-bold">{formatCurrency(item.unitPrice)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto space-x-6">
                      {/* Quantity Stepper */}
                      <div className="flex items-center space-x-2 border border-slate-200 rounded-xl p-1 bg-white">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold px-2.5 text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Total for this item */}
                      <div className="text-sm font-extrabold text-slate-900 min-w-[70px] text-right">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 transition"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center pt-2">
              <Link
                href="/products"
                className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center space-x-1"
              >
                <span>&larr; Continue Shopping</span>
              </Link>
              <button
                onClick={clearCart}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 underline"
              >
                Clear entire cart
              </button>
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
            <h3 className="text-base font-extrabold text-slate-900 pb-3 border-b border-slate-100">
              Order Summary
            </h3>

            {/* Promo Code Form */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Promo / Recovery Code</label>
              {cart?.couponCode ? (
                <div className="flex items-center justify-between bg-emerald-50 text-emerald-800 px-3.5 py-2 rounded-xl text-xs font-semibold border border-emerald-200">
                  <div className="flex items-center space-x-1.5">
                    <Tag className="w-4 h-4" />
                    <span>Coupon <strong>{cart.couponCode}</strong> applied</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-emerald-700 hover:text-rose-600 underline text-xs"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="e.g. WELCOME10, SAVE15"
                    className="flex-1 px-3.5 py-2 text-xs uppercase bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponMessage && (
                <p
                  className={`text-[11px] ${
                    couponMessage.isError ? 'text-rose-600' : 'text-emerald-600'
                  }`}
                >
                  {couponMessage.text}
                </p>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{formatCurrency(cart?.subtotal || 0)}</span>
              </div>

              {cart && cart.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Coupon Discount</span>
                  <span>-{formatCurrency(cart.discount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span>
                  {cart?.shipping === 0 ? (
                    <span className="text-emerald-600 font-bold uppercase">Free Express</span>
                  ) : (
                    formatCurrency(cart?.shipping || 0)
                  )}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Sales Tax (8%)</span>
                <span>{formatCurrency(cart?.tax || 0)}</span>
              </div>

              <div className="flex justify-between text-base font-black text-slate-900 pt-4 border-t border-slate-200">
                <span>Grand Total</span>
                <span className="text-emerald-700 text-lg">{formatCurrency(cart?.total || 0)}</span>
              </div>
            </div>

            {/* Proceed to Checkout CTA */}
            <Link
              href="/checkout"
              className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/25 flex items-center justify-center space-x-2 transition hover:scale-[1.02]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center space-x-4 text-slate-400 text-xs pt-2">
              <div className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>SSL Encrypted</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Truck className="w-4 h-4 text-emerald-600" />
                <span>Free Returns</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Customer Modal */}
      <CustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
      />
    </div>
  );
}
