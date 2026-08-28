'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProductDTO } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { useCart } from './CartContext';
import { trackEvent } from '@/lib/events';
import {
  Star,
  ShoppingBag,
  Zap,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
} from 'lucide-react';

interface ProductDetailClientProps {
  product: ProductDTO;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem, cart } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const images = product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'];

  const currentPrice = product.discountPrice ?? product.price;
  const discountPercent =
    product.discountPrice && product.price > product.discountPrice
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : null;

  const handleAddToCart = async () => {
    setIsAdding(true);
    await addItem(product.id, quantity);
    setIsAdding(false);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = async () => {
    setIsAdding(true);
    await addItem(product.id, quantity);
    router.push('/checkout');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
      
      {/* Product Gallery */}
      <div className="space-y-4">
        {/* Main Image Display */}
        <div className="relative aspect-square w-full rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-sm">
          <img
            src={images[selectedImageIndex]}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-300"
          />
          {discountPercent && (
            <span className="absolute top-4 left-4 bg-rose-600 text-white text-xs font-black px-3 py-1 rounded-full shadow-md">
              SAVE {discountPercent}%
            </span>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border-2 transition ${
                  selectedImageIndex === idx
                    ? 'border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:border-slate-300 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Details & Actions */}
      <div className="flex flex-col justify-between space-y-8">
        <div className="space-y-4">
          
          {/* Brand & SKU */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold tracking-wider uppercase text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
              {product.brand}
            </span>
            <span className="font-mono text-slate-400">SKU: {product.sku}</span>
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center space-x-3 text-sm">
            <div className="flex items-center space-x-1 text-amber-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-bold text-slate-800">{product.rating}</span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500 font-medium">
              {product.reviewCount} customer reviews
            </span>
          </div>

          {/* Price Box */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/70 space-y-1">
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl sm:text-4xl font-black text-slate-900">
                {formatCurrency(currentPrice)}
              </span>
              {product.discountPrice && (
                <span className="text-base text-slate-400 line-through">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>
            {discountPercent && (
              <p className="text-xs text-emerald-700 font-semibold">
                You save {formatCurrency(product.price - product.discountPrice!)} ({discountPercent}% discount)
              </p>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-slate-600 leading-relaxed pt-2">
            {product.description}
          </p>

          {/* Stock Status & Quantity */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold">
                {product.stock > 0 ? (
                  <span className="inline-flex items-center space-x-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>In Stock ({product.stock} units available)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center space-x-1.5 text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    <span>Out of Stock</span>
                  </span>
                )}
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center space-x-2 border border-slate-200 rounded-xl p-1 bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-bold px-3 text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 transition"
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0 || isAdding}
                className={`py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 shadow-sm transition ${
                  isAdded
                    ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0 || isAdding}
                className="py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/25 flex items-center justify-center space-x-2 transition hover:scale-[1.02]"
              >
                <Zap className="w-4 h-4" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-6 text-center text-xs text-slate-500 border-t border-slate-100">
            <div className="p-2.5 rounded-xl bg-slate-50">
              <Truck className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
              <span>Fast Shipping</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50">
              <ShieldCheck className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
              <span>Authentic Guaranteed</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50">
              <RotateCcw className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
              <span>30-Day Return</span>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Technical Specifications
            </h3>
            <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/80 divide-y divide-slate-200/60 text-xs">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="grid grid-cols-2 p-3">
                  <span className="font-semibold text-slate-600">{key}</span>
                  <span className="text-slate-900 font-medium">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
