import { notFound } from 'next/navigation';
import CategoryHero from '@/components/CategoryHero';
import ProductGrid from '@/components/ProductGrid';
import { getProductsByCategory, getCategoryInfo } from '@/lib/data/mockData';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Category descriptions
const categoryDescriptions: Record<string, string> = {
  fruits: 'Fresh, organic, and locally sourced produce delivered to your door',
  vegetables: 'Farm-fresh vegetables, packed with nutrients and flavor',
  spices: 'Premium spices from around the world to enhance your cooking',
  chicken: 'High-quality chicken products, fresh and ready to cook',
  breakfast: 'Start your day right with our breakfast essentials',
  frozen: 'Convenient frozen foods that preserve quality and taste',
  tea: 'Premium tea and coffee selections for every taste',
  drinks: 'Refreshing beverages to quench your thirst',
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  // Get category info
  const categoryInfo = getCategoryInfo(slug);

  // If category doesn't exist, show 404
  if (!categoryInfo) {
    notFound();
  }

  // Get products for this category
  const products = getProductsByCategory(slug);
  const description = categoryDescriptions[slug.toLowerCase()] || `Explore our ${categoryInfo.name} collection`;

  return (
    <main className="w-full">
      <CategoryHero
        categoryName={categoryInfo.name}
        description={description}
        emoji={categoryInfo.emoji}
      />
      <ProductGrid products={products} />
    </main>
  );
}

// Generate static params for all categories (optional, for static generation)
export async function generateStaticParams() {
  const categories = [
    'fruits',
    'vegetables',
    'spices',
    'chicken',
    'breakfast',
    'frozen',
    'tea',
    'drinks',
  ];

  return categories.map((slug) => ({
    slug: slug,
  }));
}
