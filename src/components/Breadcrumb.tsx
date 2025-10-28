import Link from 'next/link';
import { Product } from '@/types';

interface BreadcrumbProps {
  product: Product;
}

export default function Breadcrumb({ product }: BreadcrumbProps) {
  return (
    <nav className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-4 bg-gray-50">
      <ol className="flex items-center gap-2 text-sm">
        <li>
          <Link href="/" className="text-gray-600 hover:text-green-600 transition-colors">
            Home
          </Link>
        </li>
        <li className="text-gray-400">/</li>
        <li>
          <Link
            href={`/category/${product.category.toLowerCase()}`}
            className="text-gray-600 hover:text-green-600 transition-colors capitalize"
          >
            {product.category}
          </Link>
        </li>
        <li className="text-gray-400">/</li>
        <li className="text-gray-900 font-medium truncate">{product.name}</li>
      </ol>
    </nav>
  );
}
