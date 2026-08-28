import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductService } from '@/services/product.service';
import { ProductDetailClient } from '@/components/store/ProductDetailClient';
import { ProductCard } from '@/components/store/ProductCard';
import { ArrowLeft, Sparkles } from 'lucide-react';

export const revalidate = 0;

interface ProductPageProps {
  params: { id: string };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await ProductService.getProductById(params.id);
  if (!product) {
    notFound();
  }

  const relatedProducts = await ProductService.getRelatedProducts(params.id, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      
      {/* Breadcrumb / Back Link */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <Link
          href="/products"
          className="inline-flex items-center space-x-1 hover:text-slate-900 transition font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-slate-900 transition font-medium"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold truncate max-w-xs">{product.name}</span>
      </div>

      {/* Main Product Details Client */}
      <ProductDetailClient product={product} />

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>You might also like</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                Related in {product.category}
              </h2>
            </div>
            <Link
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700"
            >
              Explore Category &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
