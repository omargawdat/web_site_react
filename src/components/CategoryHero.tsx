interface CategoryHeroProps {
  categoryName: string;
  description: string;
  emoji: string;
}

export default function CategoryHero({ categoryName, description, emoji }: CategoryHeroProps) {
  return (
    <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-4 md:py-6">
      <div className="w-full space-y-4 md:space-y-6">
        {/* Hero Banner */}
        <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg overflow-hidden bg-gradient-to-br from-orange-200 via-yellow-100 to-green-100 flex items-center justify-center">
          {/* Large emoji background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <span className="text-[200px] sm:text-[250px] md:text-[300px]">{emoji}</span>
          </div>

          {/* Overlay pattern for fruit images effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        </div>

        {/* Category Info */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 capitalize">
            {categoryName}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
