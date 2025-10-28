import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductSectionProps {
  title: string;
  description?: string;
  products: Product[];
  showViewAll?: boolean;
}

export default function ProductSection({
  title,
  description,
  products,
  showViewAll = false,
}: ProductSectionProps) {
  return (
    <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-6 md:py-8">
      <div className="space-y-6 md:space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">{title}</h2>
            {description && (
              <p className="text-sm sm:text-base text-gray-400 max-w-xl">{description}</p>
            )}
          </div>

          {showViewAll && (
            <button className="flex items-center gap-1 text-green-600 hover:text-green-700 transition-colors shrink-0">
              <span className="text-sm sm:text-base font-medium">View All</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Products Grid - Scrollable on mobile */}
        <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {products.map((product) => (
            <div key={product.id} className="snap-start w-[180px] sm:w-[200px] md:w-[237px] shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
