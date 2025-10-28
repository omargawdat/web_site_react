import React from 'react';
import Link from 'next/link';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.name.toLowerCase()}`}
      className="flex flex-col items-center gap-1.5 md:gap-2 hover:opacity-80 transition-opacity shrink-0"
    >
      <div className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] rounded-full bg-gray-100 flex items-center justify-center text-3xl sm:text-4xl md:text-5xl">
        {category.emoji}
      </div>
      <span className="text-xs sm:text-sm md:text-base font-medium text-gray-900 text-center capitalize max-w-[80px] sm:max-w-[100px] md:max-w-full">
        {category.name}
      </span>
    </Link>
  );
}
