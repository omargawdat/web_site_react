import { Product } from "@/types";
import SearchResult from "./SearchResult";
import Link from "next/link";

interface SearchDropdownProps {
  results: Product[];
  query: string;
  isLoading: boolean;
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export default function SearchDropdown({
  results,
  query,
  isLoading,
  selectedIndex,
  onSelectIndex,
  onClose,
}: SearchDropdownProps) {
  // Don't show dropdown if no query
  if (!query || query.trim().length === 0) {
    return null;
  }

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-lg shadow-lg overflow-hidden z-50 max-h-[400px] overflow-y-auto">
      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-green-600 rounded-full animate-spin" />
            <p className="text-sm text-gray-500">Searching...</p>
          </div>
        </div>
      )}

      {/* Results */}
      {!isLoading && results.length > 0 && (
        <div>
          {/* Results Header */}
          <div className="px-4 py-2 bg-gray-50 border-b border-gray-100">
            <p className="text-xs font-medium text-gray-600">
              Found {results.length} result{results.length !== 1 ? "s" : ""} for
              "{query}"
            </p>
          </div>

          {/* Results List */}
          <div className="divide-y divide-gray-100">
            {results.map((product, index) => (
              <SearchResult
                key={product.id}
                product={product}
                query={query}
                isSelected={selectedIndex === index}
                onMouseEnter={() => onSelectIndex(index)}
              />
            ))}
          </div>

          {/* View All Link */}
          <div className="border-t border-gray-100 bg-gray-50">
            <Link
              href={`/search?q=${encodeURIComponent(query)}`}
              className="block px-4 py-3 text-sm font-medium text-center transition-colors hover:bg-gray-100"
              style={{ color: "#007f18" }}
              onClick={onClose}
            >
              View all results for "{query}"
            </Link>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && results.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 px-4">
          {/* Empty Icon */}
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Empty Message */}
          <h3 className="text-sm font-medium text-gray-900 mb-1">
            No products found
          </h3>
          <p className="text-sm text-gray-500 text-center mb-4">
            We couldn't find any products matching "{query}"
          </p>

          {/* Suggestions */}
          <div className="text-xs text-gray-500 text-center mb-4">
            <p className="mb-2">Try searching for:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {["fruits", "vegetables", "spices", "chicken", "drinks"].map(
                (category) => (
                  <Link
                    key={category}
                    href={`/category/${category}`}
                    className="px-3 py-1 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                    onClick={onClose}
                  >
                    {category}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Browse All Products */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors"
            style={{ backgroundColor: "#007f18" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#006614";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#007f18";
            }}
            onClick={onClose}
          >
            Browse all products
            <svg
              className="w-4 h-4"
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
          </Link>
        </div>
      )}
    </div>
  );
}
