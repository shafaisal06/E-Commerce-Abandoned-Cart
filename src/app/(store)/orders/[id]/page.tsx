import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { OrderService } from '@/services/order.service';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  CreditCard,
  ArrowRight,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';

export const revalidate = 0;

interface OrderPageProps {
  params: { id: string };
}

export default async function OrderConfirmationPage({ params }: OrderPageProps) {
  const order = await OrderService.getOrderById(params.id);
  if (!order) {
    notFound();
  }

  const shipping = order.shippingAddress as any;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      
      {/* Success Hero Header */}
      <div className="bg-emerald-600 text-white rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-4 relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-white text-emerald-600 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <span className="bg-emerald-700/80 text-emerald-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Order Confirmed & Cart Converted
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
            Thank You, {order.customerName.split(' ')[0]}!
          </h1>
          <p className="text-emerald-100 text-sm mt-1">
            We received your order and are preparing your items for express delivery.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs">
          <span className="bg-emerald-700/60 px-3 py-1.5 rounded-xl font-mono font-bold">
            Order #{order.orderNumber}
          </span>
          <span className="bg-emerald-700/60 px-3 py-1.5 rounded-xl font-semibold">
            {formatDate(order.createdAt)}
          </span>
          <span className="bg-emerald-700/60 px-3 py-1.5 rounded-xl font-semibold">
            Status: {order.status}
          </span>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
        <h3 className="text-sm font-extrabold text-slate-900 mb-6 uppercase tracking-wider">
          Delivery Status
        </h3>
        <div className="grid grid-cols-4 text-center relative">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
              ✓
            </div>
            <span className="text-xs font-bold text-slate-900">Confirmed</span>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
              ✓
            </div>
            <span className="text-xs font-bold text-slate-900">Processing</span>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs">
              3
            </div>
            <span className="text-xs font-medium text-slate-500">Shipped</span>
          </div>

          <div className="flex flex-col items-center space-y-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs">
              4
            </div>
            <span className="text-xs font-medium text-slate-500">Delivered</span>
          </div>
        </div>
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Ordered Items */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 pb-3 border-b border-slate-100 flex items-center space-x-2">
            <Package className="w-4 h-4 text-emerald-600" />
            <span>Items Ordered ({order.items.length})</span>
          </h3>

          <div className="space-y-3 divide-y divide-slate-100">
            {order.items.map((item) => (
              <div key={item.id} className="pt-3 first:pt-0 flex justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{item.productName}</div>
                  <div className="text-slate-500">Qty: {item.quantity} × {formatCurrency(item.unitPrice)}</div>
                </div>
                <div className="font-bold text-slate-900">
                  {formatCurrency(item.totalPrice)}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{formatCurrency(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-bold">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{order.shipping === 0 ? 'FREE' : formatCurrency(order.shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span>Sales Tax</span>
              <span>{formatCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
              <span>Grand Total</span>
              <span className="text-emerald-700 text-base">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Shipping & Payment Summary */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Shipping Address</span>
            </h3>
            <div className="text-xs text-slate-600 space-y-0.5">
              <div className="font-bold text-slate-900">{order.customerName}</div>
              <div>{shipping.street}</div>
              <div>{shipping.city}, {shipping.state} {shipping.postalCode}</div>
              <div>{shipping.country}</div>
              <div className="pt-1 text-slate-500">{order.customerEmail} • {order.customerPhone}</div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
              <CreditCard className="w-4 h-4 text-emerald-600" />
              <span>Payment Details</span>
            </h3>
            <div className="text-xs text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Payment Method:</span>
                <span className="font-bold text-slate-900">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment Status:</span>
                <span className="font-bold text-emerald-600">{order.paymentStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer CTAs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
        <Link
          href="/products"
          className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md transition flex items-center space-x-2"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          href="/admin"
          className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm rounded-2xl border border-slate-700 transition flex items-center space-x-2"
        >
          <LayoutDashboard className="w-4 h-4 text-emerald-400" />
          <span>View in Admin Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
