'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from './CartContext';
import { CustomerModal } from './CustomerModal';
import {
  ShoppingBag,
  Search,
  User,
  Sparkles,
  LayoutDashboard,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';

export function Header() {
  const router = useRouter();
  const { totalItemCount, setIsCartOpen, customer } = useCart();
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="bg-emerald-500 text-slate-950 font-bold px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">
              Phase 1
            </span>
            <span>
              Mock Store Foundation for <strong>Agentic Abandoned Cart Recovery</strong>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-1 text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Use code <strong>WELCOME10</strong> for 10% off</span>
            </div>
            <Link
              href="/admin"
              className="flex items-center space-x-1 font-semibold text-emerald-400 hover:text-emerald-300 bg-slate-800/80 px-2.5 py-0.5 rounded-full border border-slate-700 transition"
            >
              <LayoutDashboard className="w-3 h-3" />
              <span>Admin & Recovery Hub</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 -ml-2 text-slate-600 hover:text-slate-900 md:hidden"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <Link href="/" className="flex items-center space-x-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
                    Nova<span className="text-emerald-600">Luxe</span>
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase mt-0.5">
                    Commerce
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Category Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-600">
              <Link href="/products" className="hover:text-emerald-600 transition">
                All Products
              </Link>
              <Link href="/products?category=Electronics" className="hover:text-emerald-600 transition">
                Electronics
              </Link>
              <Link href="/products?category=Gadgets" className="hover:text-emerald-600 transition">
                Gadgets
              </Link>
              <Link href="/products?category=Fashion" className="hover:text-emerald-600 transition">
                Fashion
              </Link>
              <Link href="/products?category=Home" className="hover:text-emerald-600 transition">
                Home
              </Link>
              <Link href="/products?category=Beauty" className="hover:text-emerald-600 transition">
                Beauty
              </Link>
            </nav>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="hidden sm:flex flex-1 max-w-xs relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100/90 border border-slate-200/80 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </form>

            {/* Actions */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Customer ID Widget */}
              <button
                onClick={() => setIsCustomerModalOpen(true)}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                  customer
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
                title="Identify or Switch Test Customer"
              >
                <User className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">
                  {customer ? customer.name.split(' ')[0] : 'Identify User'}
                </span>
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl bg-slate-900 text-white hover:bg-emerald-600 transition-colors shadow-sm flex items-center justify-center"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-emerald-500 text-slate-950 text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    {totalItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-100 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </form>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-slate-700 pt-2">
              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700"
              >
                All Products
              </Link>
              <Link
                href="/products?category=Electronics"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Electronics
              </Link>
              <Link
                href="/products?category=Gadgets"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Gadgets
              </Link>
              <Link
                href="/products?category=Fashion"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Fashion
              </Link>
              <Link
                href="/products?category=Home"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Home
              </Link>
              <Link
                href="/products?category=Beauty"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700"
              >
                Beauty
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Customer Modal */}
      <CustomerModal
        isOpen={isCustomerModalOpen}
        onClose={() => setIsCustomerModalOpen(false)}
      />
    </>
  );
}
