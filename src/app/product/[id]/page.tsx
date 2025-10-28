import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import ProductDetailClient from './ProductDetailClient';
import { getProductById, getRelatedProducts, getAllProducts } from '@/lib/data/mockData';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: 'Product Not Found - FOOD-MATIC',
    };
  }

  return {
    title: `${product.name} - FOOD-MATIC`,
    description: product.description || `Buy ${product.name} at ${product.price} SAR. ${product.inStock ? 'In Stock' : 'Out of Stock'}`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(id, 6);

  return (
    <main className="w-full min-h-screen bg-white">
      <Breadcrumb product={product} />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </main>
  );
}

// Generate static params for all products
export async function generateStaticParams() {
  const allProducts = getAllProducts();
  return allProducts.map((product) => ({
    id: product.id,
  }));
}
