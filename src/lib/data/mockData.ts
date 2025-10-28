import { Product, Category } from '../../types';

export const categories: Category[] = [
  { id: '1', name: 'fruits', emoji: '🍎' },
  { id: '2', name: 'Vegetables', emoji: '🥬' },
  { id: '3', name: 'Spices', emoji: '🌶️' },
  { id: '4', name: 'chicken', emoji: '🍗' },
  { id: '5', name: 'breakfast', emoji: '🥐' },
  { id: '6', name: 'frozen', emoji: '🧊' },
  { id: '7', name: 'Tea', emoji: '☕' },
  { id: '8', name: 'Drinks', emoji: '🥤' },
];

export const discountedProducts: Product[] = [
  {
    id: 'd1',
    name: 'Strawberry',
    price: 50,
    originalPrice: 60,
    discount: 50,
    inStock: true,
    category: 'fruits',
    emoji: '🍓',
  },
  {
    id: 'd2',
    name: 'Fresh Lettuce',
    price: 25,
    originalPrice: 35,
    discount: 30,
    inStock: true,
    category: 'vegetables',
    emoji: '🥬',
  },
  {
    id: 'd3',
    name: 'Organic Tomatoes',
    price: 40,
    originalPrice: 55,
    discount: 27,
    inStock: true,
    category: 'vegetables',
    emoji: '🍅',
  },
  {
    id: 'd4',
    name: 'Fresh Milk',
    price: 30,
    originalPrice: 45,
    discount: 33,
    inStock: true,
    category: 'breakfast',
    emoji: '🥛',
  },
  {
    id: 'd5',
    name: 'Orange Juice',
    price: 35,
    originalPrice: 50,
    discount: 30,
    inStock: true,
    category: 'drinks',
    emoji: '🍊',
  },
];

export const buyAgainProducts: Product[] = [
  {
    id: 'b1',
    name: 'Corn Flakes',
    price: 45,
    inStock: true,
    category: 'breakfast',
    emoji: '🌽',
  },
  {
    id: 'b2',
    name: 'Fresh Broccoli',
    price: 30,
    inStock: true,
    category: 'vegetables',
    emoji: '🥦',
  },
  {
    id: 'b3',
    name: 'Chicken Breast',
    price: 85,
    originalPrice: 95,
    discount: 10,
    inStock: true,
    category: 'chicken',
    emoji: '🍗',
  },
  {
    id: 'b4',
    name: 'Frozen Pizza',
    price: 60,
    inStock: true,
    category: 'frozen',
    emoji: '🍕',
  },
  {
    id: 'b5',
    name: 'Fresh Bread',
    price: 20,
    inStock: true,
    category: 'breakfast',
    emoji: '🍞',
  },
];

export const spicesProducts: Product[] = [
  {
    id: 's1',
    name: 'Black Pepper',
    price: 35,
    inStock: true,
    category: 'spices',
    emoji: '🌶️',
  },
  {
    id: 's2',
    name: 'Cinnamon Sticks',
    price: 40,
    inStock: true,
    category: 'spices',
    emoji: '🥘',
  },
  {
    id: 's3',
    name: 'Turmeric Powder',
    price: 30,
    inStock: true,
    category: 'spices',
    emoji: '🧡',
  },
  {
    id: 's4',
    name: 'Cumin Seeds',
    price: 28,
    inStock: true,
    category: 'spices',
    emoji: '🌰',
  },
  {
    id: 's5',
    name: 'Cardamom',
    price: 55,
    inStock: true,
    category: 'spices',
    emoji: '💚',
  },
];

export const drinksProducts: Product[] = [
  {
    id: 'dr1',
    name: 'Apple Juice',
    price: 38,
    originalPrice: 45,
    discount: 15,
    inStock: true,
    category: 'drinks',
    emoji: '🍎',
  },
  {
    id: 'dr2',
    name: 'Mineral Water',
    price: 15,
    inStock: true,
    category: 'drinks',
    emoji: '💧',
  },
  {
    id: 'dr3',
    name: 'Lemonade',
    price: 32,
    inStock: true,
    category: 'drinks',
    emoji: '🍋',
  },
  {
    id: 'dr4',
    name: 'Mango Smoothie',
    price: 48,
    inStock: true,
    category: 'drinks',
    emoji: '🥭',
  },
  {
    id: 'dr5',
    name: 'Energy Drink',
    price: 42,
    inStock: true,
    category: 'drinks',
    emoji: '⚡',
  },
];

export const teaCoffeeProducts: Product[] = [
  {
    id: 'tc1',
    name: 'Green Tea',
    price: 55,
    inStock: true,
    category: 'tea',
    emoji: '🍵',
  },
  {
    id: 'tc2',
    name: 'Arabica Coffee',
    price: 75,
    originalPrice: 85,
    discount: 12,
    inStock: true,
    category: 'coffee',
    emoji: '☕',
  },
  {
    id: 'tc3',
    name: 'Earl Grey Tea',
    price: 48,
    inStock: true,
    category: 'tea',
    emoji: '🫖',
  },
  {
    id: 'tc4',
    name: 'Espresso Beans',
    price: 90,
    inStock: true,
    category: 'coffee',
    emoji: '☕',
  },
  {
    id: 'tc5',
    name: 'Herbal Tea Mix',
    price: 42,
    inStock: true,
    category: 'tea',
    emoji: '🌿',
  },
];

// All fruits products
export const fruitsProducts: Product[] = [
  {
    id: 'f1',
    name: 'Strawberry',
    price: 50,
    originalPrice: 60,
    discount: 50,
    inStock: true,
    category: 'fruits',
    emoji: '🍓',
    description: 'Sweet, juicy strawberries handpicked from local farms. Perfect for desserts, smoothies, or eating fresh.',
    rating: 4.8,
    reviewCount: 34,
    specifications: {
      'Weight': '500g',
      'Origin': 'Local Farms',
      'Shelf Life': '3-4 days refrigerated',
      'Storage': 'Keep refrigerated',
    },
  },
  {
    id: 'f2',
    name: 'Fresh Apples',
    price: 45,
    inStock: true,
    category: 'fruits',
    emoji: '🍎',
    description: 'Crisp and refreshing apples with natural sweetness. Great for snacking and packed with fiber.',
    rating: 4.6,
    reviewCount: 28,
    specifications: {
      'Weight': '1kg (4-5 apples)',
      'Variety': 'Mixed varieties',
      'Origin': 'Imported',
      'Shelf Life': '1-2 weeks refrigerated',
    },
  },
  {
    id: 'f3',
    name: 'Bananas',
    price: 30,
    inStock: true,
    category: 'fruits',
    emoji: '🍌',
  },
  {
    id: 'f4',
    name: 'Oranges',
    price: 40,
    inStock: true,
    category: 'fruits',
    emoji: '🍊',
  },
  {
    id: 'f5',
    name: 'Watermelon',
    price: 35,
    inStock: true,
    category: 'fruits',
    emoji: '🍉',
  },
  {
    id: 'f6',
    name: 'Grapes',
    price: 55,
    inStock: true,
    category: 'fruits',
    emoji: '🍇',
  },
  {
    id: 'f7',
    name: 'Pineapple',
    price: 60,
    inStock: true,
    category: 'fruits',
    emoji: '🍍',
  },
  {
    id: 'f8',
    name: 'Mango',
    price: 65,
    inStock: true,
    category: 'fruits',
    emoji: '🥭',
  },
  {
    id: 'f9',
    name: 'Peach',
    price: 48,
    inStock: true,
    category: 'fruits',
    emoji: '🍑',
  },
  {
    id: 'f10',
    name: 'Pear',
    price: 42,
    inStock: true,
    category: 'fruits',
    emoji: '🍐',
  },
  {
    id: 'f11',
    name: 'Cherries',
    price: 70,
    inStock: true,
    category: 'fruits',
    emoji: '🍒',
  },
  {
    id: 'f12',
    name: 'Kiwi',
    price: 52,
    inStock: true,
    category: 'fruits',
    emoji: '🥝',
  },
  {
    id: 'f13',
    name: 'Blueberries',
    price: 75,
    inStock: true,
    category: 'fruits',
    emoji: '🫐',
  },
  {
    id: 'f14',
    name: 'Lemon',
    price: 28,
    inStock: true,
    category: 'fruits',
    emoji: '🍋',
  },
  {
    id: 'f15',
    name: 'Avocado',
    price: 80,
    inStock: true,
    category: 'fruits',
    emoji: '🥑',
  },
  {
    id: 'f16',
    name: 'Coconut',
    price: 45,
    inStock: true,
    category: 'fruits',
    emoji: '🥥',
  },
  {
    id: 'f17',
    name: 'Dragon Fruit',
    price: 85,
    inStock: true,
    category: 'fruits',
    emoji: '🐲',
  },
];

// All vegetables products
export const vegetablesProducts: Product[] = [
  {
    id: 'v1',
    name: 'Fresh Lettuce',
    price: 25,
    originalPrice: 35,
    discount: 30,
    inStock: true,
    category: 'vegetables',
    emoji: '🥬',
  },
  {
    id: 'v2',
    name: 'Organic Tomatoes',
    price: 40,
    originalPrice: 55,
    discount: 27,
    inStock: true,
    category: 'vegetables',
    emoji: '🍅',
  },
  {
    id: 'v3',
    name: 'Fresh Broccoli',
    price: 30,
    inStock: true,
    category: 'vegetables',
    emoji: '🥦',
  },
  {
    id: 'v4',
    name: 'Carrots',
    price: 22,
    inStock: true,
    category: 'vegetables',
    emoji: '🥕',
  },
  {
    id: 'v5',
    name: 'Bell Peppers',
    price: 35,
    inStock: true,
    category: 'vegetables',
    emoji: '🫑',
  },
  {
    id: 'v6',
    name: 'Cucumber',
    price: 20,
    inStock: true,
    category: 'vegetables',
    emoji: '🥒',
  },
  {
    id: 'v7',
    name: 'Potatoes',
    price: 18,
    inStock: true,
    category: 'vegetables',
    emoji: '🥔',
  },
  {
    id: 'v8',
    name: 'Onions',
    price: 15,
    inStock: true,
    category: 'vegetables',
    emoji: '🧅',
  },
  {
    id: 'v9',
    name: 'Garlic',
    price: 25,
    inStock: true,
    category: 'vegetables',
    emoji: '🧄',
  },
  {
    id: 'v10',
    name: 'Spinach',
    price: 28,
    inStock: true,
    category: 'vegetables',
    emoji: '🥬',
  },
  {
    id: 'v11',
    name: 'Cauliflower',
    price: 32,
    inStock: true,
    category: 'vegetables',
    emoji: '🥦',
  },
  {
    id: 'v12',
    name: 'Eggplant',
    price: 30,
    inStock: true,
    category: 'vegetables',
    emoji: '🍆',
  },
  {
    id: 'v13',
    name: 'Mushrooms',
    price: 45,
    inStock: true,
    category: 'vegetables',
    emoji: '🍄',
  },
  {
    id: 'v14',
    name: 'Corn',
    price: 25,
    inStock: true,
    category: 'vegetables',
    emoji: '🌽',
  },
  {
    id: 'v15',
    name: 'Zucchini',
    price: 28,
    inStock: true,
    category: 'vegetables',
    emoji: '🥒',
  },
  {
    id: 'v16',
    name: 'Pumpkin',
    price: 35,
    inStock: true,
    category: 'vegetables',
    emoji: '🎃',
  },
  {
    id: 'v17',
    name: 'Sweet Potato',
    price: 30,
    inStock: true,
    category: 'vegetables',
    emoji: '🍠',
  },
];

// Helper function to get products by category
export function getProductsByCategory(categoryName: string): Product[] {
  const categoryMap: Record<string, Product[]> = {
    fruits: fruitsProducts,
    vegetables: vegetablesProducts,
    spices: spicesProducts,
    chicken: buyAgainProducts.filter(p => p.category === 'chicken'),
    breakfast: buyAgainProducts.filter(p => p.category === 'breakfast'),
    frozen: buyAgainProducts.filter(p => p.category === 'frozen'),
    tea: teaCoffeeProducts,
    drinks: drinksProducts,
  };

  return categoryMap[categoryName.toLowerCase()] || [];
}

// Helper function to get category info by slug
export function getCategoryInfo(slug: string): Category | undefined {
  return categories.find(cat => cat.name.toLowerCase() === slug.toLowerCase());
}

// Get all products
export function getAllProducts(): Product[] {
  return [
    ...fruitsProducts,
    ...vegetablesProducts,
    ...spicesProducts,
    ...drinksProducts,
    ...teaCoffeeProducts,
    ...discountedProducts,
    ...buyAgainProducts,
  ];
}

// Get single product by ID
export function getProductById(id: string): Product | undefined {
  const allProducts = getAllProducts();
  return allProducts.find(p => p.id === id);
}

// Get related products (same category, exclude current)
export function getRelatedProducts(productId: string, limit = 6): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  const categoryProducts = getProductsByCategory(product.category);
  return categoryProducts
    .filter(p => p.id !== productId)
    .slice(0, limit);
}
