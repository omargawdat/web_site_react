import { Product } from "@/types";

/**
 * Search products by query string (name and category)
 * @param query - Search query string
 * @param products - Array of products to search
 * @param limit - Maximum number of results to return (default: 8)
 * @returns Filtered and sorted array of products
 */
export function searchProducts(
  query: string,
  products: Product[],
  limit: number = 8
): Product[] {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const searchTerm = query.toLowerCase().trim();

  // Filter products by name or category
  const filtered = products.filter((product) => {
    const nameMatch = product.name.toLowerCase().includes(searchTerm);
    const categoryMatch = product.category.toLowerCase().includes(searchTerm);
    return nameMatch || categoryMatch;
  });

  // Sort by relevance
  const sorted = filtered.sort((a, b) => {
    const aName = a.name.toLowerCase();
    const bName = b.name.toLowerCase();

    // Exact match (highest priority)
    if (aName === searchTerm) return -1;
    if (bName === searchTerm) return 1;

    // Starts with query (second priority)
    if (aName.startsWith(searchTerm) && !bName.startsWith(searchTerm))
      return -1;
    if (bName.startsWith(searchTerm) && !aName.startsWith(searchTerm))
      return 1;

    // Contains query (third priority)
    // If both contain, sort alphabetically
    return aName.localeCompare(bName);
  });

  // Return limited results
  return sorted.slice(0, limit);
}

/**
 * Highlight matching text in a string
 * @param text - Text to highlight in
 * @param query - Query to highlight
 * @returns Object with parts array for rendering
 */
export function highlightMatch(
  text: string,
  query: string
): { parts: { text: string; highlight: boolean }[] } {
  if (!query || query.trim().length === 0) {
    return { parts: [{ text, highlight: false }] };
  }

  const searchTerm = query.toLowerCase().trim();
  const lowerText = text.toLowerCase();
  const index = lowerText.indexOf(searchTerm);

  if (index === -1) {
    return { parts: [{ text, highlight: false }] };
  }

  const before = text.slice(0, index);
  const match = text.slice(index, index + searchTerm.length);
  const after = text.slice(index + searchTerm.length);

  return {
    parts: [
      ...(before ? [{ text: before, highlight: false }] : []),
      { text: match, highlight: true },
      ...(after ? [{ text: after, highlight: false }] : []),
    ],
  };
}

/**
 * Debounce function for search input
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}
