import React from 'react';
import Link from 'next/link';
import { ProductService } from '@/services/product.service';
import { ProductCard } from '@/components/store/ProductCard';
import { SlidersHorizontal, Search, RotateCcw } from 'lucide-react';

export const revalidate = 0;

interface ProductsPageProps {
  searchParams: {
    category?: string;
    search?: string;
    brand?: string;
    sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
    inStock?: string;
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category, search, brand, sortBy, inStock } = searchParams;

  const inStockOnly = inStock === 'true';

  const products = await ProductService.getAllProducts({
    category: category || undefined,
    search: search || undefined,
    brand: brand || undefined,
    sortBy: sortBy || undefined,
    inStockOnly,
  });

  const categories = await ProductService.getCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header & Breadcrumb */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 text-xs text-slate-500 mb-2">
          <Link href="/" className="hover:text-slate-900 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Catalog</span>
          {category && (
            <>
              <span>/</span>
              <span className="text-emerald-600 font-semibold">{category}</span>
            </>
          )}
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {category ? `${category} Collection` : 'All Products'}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Showing {products.length} {products.length === 1 ? 'product' : 'products'} available in store
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <aside className="space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 space-y-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2 font-bold text-sm text-slate-900">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <span>Filters</span>
              </div>
              <Link
                href="/products"
                className="text-xs font-semibold text-slate-400 hover:text-emerald-600 flex items-center space-x-1 transition"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </Link>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Categories
              </h3>
              <div className="space-y-1.5 text-sm">
                <Link
                  href={`/products?${new URLSearchParams({
                    ...(search ? { search } : {}),
                    ...(sortBy ? { sortBy } : {}),
                  }).toString()}`}
                  className={`block px-3 py-1.5 rounded-xl font-medium transition ${
                    !category
                      ? 'bg-emerald-50 text-emerald-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  All Categories
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/products?${new URLSearchParams({
                      category: cat,
                      ...(search ? { search } : {}),
                      ...(sortBy ? { sortBy } : {}),
                    }).toString()}`}
                    className={`block px-3 py-1.5 rounded-xl font-medium transition ${
                      category === cat
                        ? 'bg-emerald-50 text-emerald-700 font-bold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            {/* Stock Filter Toggle */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Availability
              </h3>
              <Link
                href={`/products?${new URLSearchParams({
                  ...(category ? { category } : {}),
                  ...(search ? { search } : {}),
                  ...(sortBy ? { sortBy } : {}),
                  ...(!inStockOnly ? { inStock: 'true' } : {}),
                }).toString()}`}
                className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition ${
                  inStockOnly
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>In Stock Only</span>
                <span className={`w-3.5 h-3.5 rounded-full ${inStockOnly ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              </Link>
            </div>
          </div>
        </aside>

        {/* Product Grid & Sorting Toolbar */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Sorting Bar */}
          <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            {search ? (
              <div className="text-xs text-slate-600 font-medium">
                Results for search: <strong className="text-slate-900">"{search}"</strong>
              </div>
            ) : (
              <div className="text-xs text-slate-500 font-medium">
                Showing all matching items
              </div>
            )}

            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-500 font-medium">Sort by:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Featured', value: 'featured' },
                  { label: 'Price: Low to High', value: 'price-asc' },
                  { label: 'Price: High to Low', value: 'price-desc' },
                  { label: 'Top Rated', value: 'rating' },
                  { label: 'Newest', value: 'newest' },
                ].map((s) => {
                  const isActive = (sortBy || 'featured') === s.value;
                  return (
                    <Link
                      key={s.value}
                      href={`/products?${new URLSearchParams({
                        ...(category ? { category } : {}),
                        ...(search ? { search } : {}),
                        ...(inStockOnly ? { inStock: 'true' } : {}),
                        sortBy: s.value,
                      }).toString()}`}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {s.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grid */}
          {products.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">No products found</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Try adjusting your filters, clearing the search query, or browsing other categories.
                </p>
              </div>
              <Link
                href="/products"
                className="inline-block px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition"
              >
                Clear All Filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
