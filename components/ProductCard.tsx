'use client';

import { useState } from 'react';
import { useCartStore, Product } from '@/lib/store';
import { ShoppingCart, Minus, Plus, Star } from 'lucide-react';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
  discount?: number;
}

export default function ProductCard({ product, discount = 0 }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const discountedPrice =
    discount > 0 ? Math.round(product.price * (1 - discount / 100)) : product.price;
  const savings = product.price - discountedPrice;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="group relative flex flex-col rounded-2xl overflow-hidden border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-slate-200">

      {/* ── Image Panel ── */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-3 left-3 rounded-full bg-amber-500 px-3 py-1 shadow-md">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white">
              −{discount}%
            </span>
          </div>
        )}

        {/* Category badge — floated bottom-left over image */}
        <div className="absolute bottom-3 left-3">
          <span className="rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-emerald-700 shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      {/* ── Content Panel ── */}
      <div className="flex flex-1 flex-col p-4">

        {/* Stars */}
        <div className="flex items-center gap-0.5 mb-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              className={`h-3 w-3 ${s <= 4 ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}`}
            />
          ))}
          <span className="ml-1.5 text-[10px] text-slate-400">(4.0)</span>
        </div>

        {/* Product name */}
        <h3 className="text-[15px] font-semibold leading-snug text-slate-900 line-clamp-2 transition-colors duration-200 group-hover:text-emerald-700 mb-1.5">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Divider */}
        <div className="my-3 border-t border-slate-100" />

        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            ₹{discountedPrice.toLocaleString('en-IN')}
          </span>
          {discount > 0 && (
            <span className="text-sm text-slate-400 line-through">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          )}
          {discount > 0 && savings > 0 && (
            <span className="ml-auto text-[11px] font-semibold text-emerald-600">
              Save ₹{savings.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Qty stepper + Add to Cart */}
        <div className="flex items-center gap-2">

          {/* Stepper */}
          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-9 w-9 items-center justify-center text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 rounded-l-xl"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-7 text-center text-sm font-semibold text-slate-800 select-none">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="flex h-9 w-9 items-center justify-center text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200 rounded-r-xl"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 active:scale-95
              ${added
                ? 'bg-emerald-500 shadow-emerald-100'
                : 'bg-slate-900 hover:bg-emerald-700 hover:shadow-emerald-100'
              }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{added ? 'Added!' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>

      {/* Top accent bar on hover */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-emerald-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}