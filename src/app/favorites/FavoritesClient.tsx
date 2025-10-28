'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useWishlistStore } from '@/store/wishlistStore';
import ProductCard from '@/components/ProductCard';

export default function FavoritesClient() {
  const [isHydrated, setIsHydrated] = useState(false);
  const { items, clearWishlist, getTotalItems } = useWishlistStore();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const totalItems = isHydrated ? getTotalItems() : 0;

  if (!isHydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-4 sm:px-6 md:px-12 lg:px-20 py-8 md:py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">My Favorites</h1>
              <p className="text-gray-600">
                {totalItems === 0
                  ? 'No items saved yet'
                  : `${totalItems} ${totalItems === 1 ? 'item' : 'items'} saved`}
              </p>
            </div>
            {totalItems > 0 && (
              <button
                onClick={clearWishlist}
                className="px-4 py-2 border-2 border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 py-8 md:py-12">
        {totalItems === 0 ? (
          // Empty State
          <div className="flex flex-col items-center justify-center py-16 md:py-24">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-16 h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No favorites yet</h2>
            <p className="text-gray-600 mb-8 text-center max-w-md">
              Start adding your favorite products by clicking the heart icon on any product
            </p>
            <Link
              href="/"
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          // Products Grid
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
