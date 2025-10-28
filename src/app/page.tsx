import HeroCarousel from '@/components/HeroCarousel';
import CategoryCard from '@/components/CategoryCard';
import ProductSection from '@/components/ProductSection';
import BannerAd from '@/components/BannerAd';
import {
  categories,
  discountedProducts,
  buyAgainProducts,
  spicesProducts,
  drinksProducts,
  teaCoffeeProducts,
} from '@/lib/data/mockData';

export default function Home() {
  return (
    <main className="w-full">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Shop by Category Section */}
      <section className="w-full px-4 sm:px-8 md:px-12 lg:px-20 py-6 md:py-8">
        <div className="space-y-6 md:space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">Shop by Category</h2>
            <p className="text-sm sm:text-base text-gray-400 px-4">
              Explore our wide range of fresh, quality products organized by category for your
              convenience
            </p>
          </div>

          {/* Categories Grid with Navigation Arrows */}
          <div className="relative px-0 md:px-12">
            {/* Left Arrow - Hidden on mobile */}
            <button className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md items-center justify-center hover:bg-gray-50 transition-colors">
              <svg
                className="w-6 h-6 text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Categories - Scrollable on mobile */}
            <div className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
              {categories.map((category) => (
                <div key={category.id} className="snap-start">
                  <CategoryCard category={category} />
                </div>
              ))}
            </div>

            {/* Right Arrow - Hidden on mobile */}
            <button className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md items-center justify-center hover:bg-gray-50 transition-colors">
              <svg
                className="w-6 h-6 text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Discounted Items Section */}
      <ProductSection title="Discounted items" products={discountedProducts} showViewAll={false} />

      {/* Banner Ad 1 */}
      <BannerAd
        title="VEGETABLE"
        subtitle="Fresh & Organic"
        backgroundColor="from-green-600 to-green-800"
      />

      {/* Buy Again Section */}
      <ProductSection
        title="Buy Again"
        description="Quickly reorder your frequently purchased items"
        products={buyAgainProducts}
        showViewAll={false}
      />

      {/* Banner Ad 2 */}
      <BannerAd
        title="Premium Meats"
        subtitle="Fresh Daily"
        backgroundColor="from-pink-600 to-red-700"
      />

      {/* Spices Section */}
      <ProductSection
        title="Spices"
        description="Discover luxurious flavors that add a distinctive touch to every recipe."
        products={spicesProducts}
        showViewAll={true}
      />

      {/* Drinks Section */}
      <ProductSection
        title="Drinks"
        description="Juices and drinks to cool and refresh your day"
        products={drinksProducts}
        showViewAll={true}
      />

      {/* Tea and Coffee Section */}
      <ProductSection
        title="Tea and Coffee"
        description="Enjoy rich flavors that express your distinctive taste."
        products={teaCoffeeProducts}
        showViewAll={true}
      />
    </main>
  );
}
