'use client';

import React from 'react';
import Link from 'next/link';
import { categories } from '@/lib/data/mockData';

export default function CategoryNav() {
  return (
    <nav className="w-full bg-gray-900 h-auto md:h-[60px]">
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 py-3 md:py-0 h-full flex items-center justify-start md:justify-center gap-3 md:gap-6 lg:gap-8 overflow-x-auto scrollbar-hide">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.name.toLowerCase()}`}
            className="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-2 hover:bg-gray-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span className="text-lg md:text-xl lg:text-2xl">{category.emoji}</span>
            <span className="text-white text-xs sm:text-sm md:text-base font-medium capitalize">
              {category.name}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
