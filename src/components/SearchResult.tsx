import Link from "next/link";
import { Product } from "@/types";
import { highlightMatch } from "@/lib/utils/searchUtils";

interface SearchResultProps {
  product: Product;
  query: string;
  isSelected: boolean;
  onMouseEnter: () => void;
}

export default function SearchResult({
  product,
  query,
  isSelected,
  onMouseEnter,
}: SearchResultProps) {
  const nameHighlight = highlightMatch(product.name, query);
  const hasDiscount = product.originalPrice && product.discount;

  return (
    <Link
      href={`/product/${product.id}`}
      className={`flex items-center gap-3 px-4 py-3 transition-colors cursor-pointer ${
        isSelected ? "bg-gray-100" : "hover:bg-gray-50"
      }`}
      onMouseEnter={onMouseEnter}
    >
      {/* Product Emoji */}
      <div className="flex items-center justify-center w-12 h-12 text-2xl bg-gray-50 rounded-lg shrink-0">
        {product.emoji}
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        {/* Product Name with Highlight */}
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium text-gray-900 truncate">
            {nameHighlight.parts.map((part, index) => (
              <span
                key={index}
                className={part.highlight ? "bg-yellow-200" : ""}
              >
                {part.text}
              </span>
            ))}
          </h3>
          {/* Stock Status */}
          {!product.inStock && (
            <span className="text-xs text-red-500 font-medium shrink-0">
              Out of Stock
            </span>
          )}
        </div>

        {/* Category and Price Row */}
        <div className="flex items-center gap-2 mt-1">
          {/* Category Badge */}
          <span className="inline-block px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 rounded">
            {product.category}
          </span>

          {/* Price */}
          <div className="flex items-center gap-1 text-sm">
            <span className="font-semibold" style={{ color: "#007f18" }}>
              SAR {product.price}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xs text-gray-400 line-through">
                  SAR {product.originalPrice}
                </span>
                <span className="text-xs font-medium text-red-500">
                  {product.discount}% OFF
                </span>
              </>
            )}
          </div>
        </div>

        {/* Rating (if available) */}
        {product.rating && (
          <div className="flex items-center gap-1 mt-1">
            <span className="text-yellow-400">⭐</span>
            <span className="text-xs text-gray-600">
              {product.rating} ({product.reviewCount || 0})
            </span>
          </div>
        )}
      </div>

      {/* Arrow Icon */}
      <svg
        className="w-4 h-4 text-gray-400 shrink-0"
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
  );
}
