export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  inStock: boolean;
  category: string;
  emoji: string;
  description?: string;
  rating?: number;
  reviewCount?: number;
  specifications?: Record<string, string>;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
}
