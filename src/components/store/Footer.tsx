import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ShieldCheck, Truck, RotateCcw, Headphones, Sparkles, Terminal } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-20">
      {/* Value Proposition Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-slate-800 text-emerald-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Free Express Shipping</h4>
              <p className="text-xs text-slate-400 mt-0.5">Complimentary express shipping on all orders over $100.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-slate-800 text-emerald-400">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">30-Day Hassle-Free Returns</h4>
              <p className="text-xs text-slate-400 mt-0.5">Full refunds & easy returns with prepaid return labels.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-slate-800 text-emerald-400">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">AI-Powered Assistance</h4>
              <p className="text-xs text-slate-400 mt-0.5">Intelligent conversational recovery and order guidance.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3.5">
            <div className="p-2.5 rounded-xl bg-slate-800 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Safe & Encrypted Checkout</h4>
              <p className="text-xs text-slate-400 mt-0.5">Industry standard 256-bit encryption for simulated orders.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-white tracking-tight">
                Nova<span className="text-emerald-400">Luxe</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Modern mock e-commerce platform built as the Phase 1 Foundation for an AI-powered Agentic Abandoned Cart Recovery System.
            </p>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Recovery Architecture Ready</span>
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Shop Categories</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/products?category=Electronics" className="hover:text-white transition">Electronics</Link></li>
              <li><Link href="/products?category=Gadgets" className="hover:text-white transition">Smart Gadgets</Link></li>
              <li><Link href="/products?category=Fashion" className="hover:text-white transition">Luxury Fashion</Link></li>
              <li><Link href="/products?category=Home" className="hover:text-white transition">Home & Living</Link></li>
              <li><Link href="/products?category=Beauty" className="hover:text-white transition">Beauty & Wellness</Link></li>
              <li><Link href="/products?category=Accessories" className="hover:text-white transition">EDC & Accessories</Link></li>
            </ul>
          </div>

          {/* Developer & Admin */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3">Developer & Admin</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/admin" className="text-emerald-400 hover:underline">Admin Overview Dashboard</Link></li>
              <li><Link href="/admin/carts" className="hover:text-white transition">Abandoned Carts Hub</Link></li>
              <li><Link href="/admin/recovery" className="hover:text-white transition">Recovery Attempts & Logs</Link></li>
              <li><Link href="/admin/events" className="hover:text-white transition">Real-Time Event Stream</Link></li>
              <li><Link href="/cart" className="hover:text-white transition">Abandonment Simulator</Link></li>
            </ul>
          </div>

          {/* Integration Roadmap */}
          <div>
            <h4 className="text-sm font-bold text-white mb-3">System Roadmap</h4>
            <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/60 text-xs space-y-2">
              <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Phase 1: Mock Store & Events (Active)</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Next: AI Voice & WhatsApp Recovery Agent (Phases 2–8) connecting via REST API & Event hooks.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} NovaLuxe Commerce. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span>PostgreSQL & Prisma</span>
            <span>•</span>
            <span>Next.js App Router</span>
            <span>•</span>
            <span>Event Tracking Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
