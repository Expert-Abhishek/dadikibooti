'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, Search } from 'lucide-react';
import { useCartStore } from '@/lib/store';

export default function Header() {
  const { items } = useCartStore();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = useCartStore((state) => state.getTotal());

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-center py-2 text-sm font-semibold">
        🚚 Free Delivery on orders above ₹300 | Premium Quality Guaranteed
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
         <Link 
      href="/" 
      className="inline-block transition-transform duration-200 active:scale-95 hover:opacity-90"
    >
      {/* Responsive Container:
        - Mobile: height 40px (h-10)
        - Tablet/Desktop: height 56px (md:h-14)
      */}
      <div className="relative h-10 w-auto md:h-14 flex items-center">
        <img
          src="/logo.png"
          alt="Dadi Ki Booti Logo"
          className="h-full w-auto object-contain max-w-full"
          loading="eager"
          decoding="async"
        />
      </div>
    </Link>

          {/* Search Bar - Hidden on Mobile */}
          <div className="hidden md:flex flex-1 mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-3 rounded-full border border-slate-200 bg-slate-50 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            </div>
          </div>

          {/* Navigation & Cart */}
          <nav className="hidden lg:flex space-x-10 mr-8">
            <Link href="/" className="text-slate-700 hover:text-emerald-700 font-semibold transition-colors text-sm">
              Home
            </Link>
            <Link href="/products" className="text-slate-700 hover:text-emerald-700 font-semibold transition-colors text-sm">
              Products
            </Link>
            <Link href="/about" className="text-slate-700 hover:text-emerald-700 font-semibold transition-colors text-sm">
              About
            </Link>
          </nav>

          {/* Cart Icon */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative group">
              <div className="p-2 rounded-full hover:bg-emerald-50 transition-colors duration-200">
                <ShoppingCart className="h-6 w-6 text-slate-700 group-hover:text-emerald-700 transition-colors duration-200" />
              </div>
              {itemCount > 0 && (
                <div className="absolute -top-1 -right-1 bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg">
                  {itemCount}
                </div>
              )}
              {/* Cart Preview */}
              {itemCount > 0 && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-lg shadow-xl p-4 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-200">
                  <p className="text-sm font-bold text-emerald-700">₹{total.toFixed(2)}</p>
                  <p className="text-xs text-slate-600">{itemCount} item{itemCount > 1 ? 's' : ''}</p>
                </div>
              )}
            </Link>
            <button className="lg:hidden p-2 rounded-full hover:bg-slate-100 transition-colors">
              <Menu className="h-6 w-6 text-slate-700" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}