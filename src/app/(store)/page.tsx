import React from 'react';
import Link from 'next/link';
import { ProductService } from '@/services/product.service';
import { ProductCard } from '@/components/store/ProductCard';
import {
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Watch,
  Shirt,
  Coffee,
  HeartPulse,
  Package,
} from 'lucide-react';

export const revalidate = 0; // Fresh dynamic data

const CATEGORY_TILES = [
  {
    name: 'Electronics',
    icon: Cpu,
    count: '4+ items',
    href: '/products?category=Electronics',
    bg: 'from-blue-600/20 to-indigo-600/20',
    border: 'hover:border-blue-400',
  },
  {
    name: 'Gadgets',
    icon: Watch,
    count: '4+ items',
    href: '/products?category=Gadgets',
    bg: 'from-amber-600/20 to-orange-600/20',
    border: 'hover:border-amber-400',
  },
  {
    name: 'Fashion',
    icon: Shirt,
    count: '4+ items',
    href: '/products?category=Fashion',
    bg: 'from-emerald-600/20 to-teal-600/20',
    border: 'hover:border-emerald-400',
  },
  {
    name: 'Home',
    icon: Coffee,
    count: '4+ items',
    href: '/products?category=Home',
    bg: 'from-purple-600/20 to-pink-600/20',
    border: 'hover:border-purple-400',
  },
  {
    name: 'Beauty',
    icon: HeartPulse,
    count: '3+ items',
    href: '/products?category=Beauty',
    bg: 'from-rose-600/20 to-pink-600/20',
    border: 'hover:border-rose-400',
  },
  {
    name: 'Accessories',
    icon: Package,
    count: '4+ items',
    href: '/products?category=Accessories',
    bg: 'from-slate-600/20 to-zinc-600/20',
    border: 'hover:border-slate-400',
  },
];

export default async function HomePage() {
  const featuredProducts = await ProductService.getAllProducts({ isFeatured: true });
  const popularProducts = await ProductService.getAllProducts({ isPopular: true });

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-24 lg:py-32">
        {/* Background gradient decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none opacity-40">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
              <span>Phase 1 Architecture Foundation Active</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight sm:leading-none">
              Modern Commerce <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                Engineered for Agentic Recovery
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Experience a realistic, high-conversion online store with built-in event tracking,
              session telemetry, and automated cart abandonment detection ready for AI recovery agents.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/products"
                className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/25 flex items-center space-x-2 transition hover:scale-105"
              >
                <span>Shop All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/admin"
                className="px-6 py-3.5 bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl border border-slate-700 backdrop-blur-sm transition flex items-center space-x-2"
              >
                <span>Open Recovery Dashboard</span>
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/80 text-xs text-slate-400">
              <div>
                <span className="block font-bold text-white text-lg sm:text-xl">25+</span>
                <span>Curated Products</span>
              </div>
              <div>
                <span className="block font-bold text-emerald-400 text-lg sm:text-xl">15+</span>
                <span>Telemetry Events</span>
              </div>
              <div>
                <span className="block font-bold text-cyan-400 text-lg sm:text-xl">1-Min</span>
                <span>Configurable Timeout</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Callout Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm flex-shrink-0">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg">Special Welcome Offer: 10% Off Everything</h3>
              <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
                Apply coupon code <code className="bg-slate-950/40 px-2 py-0.5 rounded font-mono font-bold">WELCOME10</code> or <code className="bg-slate-950/40 px-2 py-0.5 rounded font-mono font-bold">RECOVER10</code> at checkout.
              </p>
            </div>
          </div>
          <Link
            href="/products"
            className="whitespace-nowrap px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-white text-xs sm:text-sm font-bold rounded-xl transition"
          >
            Claim Offer
          </Link>
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore Collections
            </h2>
            <p className="text-sm text-slate-500 mt-1">Browse our top department categories</p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORY_TILES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className={`p-5 rounded-2xl bg-white border border-slate-200/80 ${cat.border} hover:shadow-md transition-all group flex flex-col justify-between`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.bg} flex items-center justify-center text-slate-800 group-hover:scale-110 transition-transform mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-emerald-600 transition">
                    {cat.name}
                  </h3>
                  <span className="text-xs text-slate-400">{cat.count}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 text-emerald-600 font-semibold text-xs tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handpicked Selection</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Featured Flagships
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Popular Best-Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 text-amber-500 font-semibold text-xs tracking-wider uppercase">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Popular & Trending
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center space-x-1"
          >
            <span>See More</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Architecture & Recovery Testing Helper Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
              <span>Developer & Testing Flow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Test the Abandoned Cart Recovery Loop in 60 Seconds
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              1. Add any item to cart &rarr; 2. Identify yourself or switch test customer &rarr; 3. Leave the cart &rarr; 4. Open the Admin Dashboard to see it marked as <span className="text-amber-400 font-mono">ABANDONED</span> &rarr; 5. Click <span className="text-emerald-400 font-mono">"Start Recovery"</span>.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition"
              >
                Add Item to Cart
              </Link>
              <Link
                href="/admin/carts"
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl border border-slate-700 transition"
              >
                View Abandoned Carts Table
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
