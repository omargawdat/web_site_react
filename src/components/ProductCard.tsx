'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Product } from '../types';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import LoadingSpinner from './LoadingSpinner';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isTogglingWishlist, setIsTogglingWishlist] = useState(false);
  const { items, addItem, updateQuantity, removeItem, openCart } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const isWishlisted = isHydrated ? isInWishlist(product.id) : false;

  // Check if product is in cart and get quantity
  const cartItem = items.find(item => item.id === product.id);
  const quantity = cartItem?.quantity || 0;
  const isInCart = quantity > 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsAddingToCart(true);
    try {
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 300));
      addItem(product, 1);

      // Show toast notification
      toast.success(
        (t) => (
          <div className="flex items-center gap-3">
            <span className="text-3xl">{product.emoji}</span>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Added to cart!</p>
              <p className="text-sm text-gray-600">{product.name}</p>
            </div>
            <button
              onClick={() => {
                toast.dismiss(t.id);
                openCart();
              }}
              className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded-lg transition-colors"
            >
              View Cart
            </button>
          </div>
        ),
        {
          duration: 3000,
          style: {
            padding: '12px',
            maxWidth: '500px',
          },
        }
      );
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1);
    } else {
      removeItem(product.id);
    }
  };

  return (
    <Link href={`/product/${product.id}`} className="block">
      <div className="relative w-full bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-2 cursor-pointer">
        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-0 left-0 bg-red-500 text-white text-xs font-medium px-3 py-1 rounded-tl-lg rounded-br-lg">
            {product.discount}%
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={async (e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsTogglingWishlist(true);
            try {
              // Simulate async operation
              await new Promise(resolve => setTimeout(resolve, 200));
              if (isWishlisted) {
                removeFromWishlist(product.id);
                toast.success('Removed from favorites');
              } else {
                addToWishlist(product);
                toast.success('Added to favorites');
              }
            } finally {
              setIsTogglingWishlist(false);
            }
          }}
          disabled={isTogglingWishlist}
          className="absolute top-2 right-2 w-[30px] h-[30px] rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors z-10 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isTogglingWishlist ? (
            <LoadingSpinner size="sm" color="gray" />
          ) : (
            <svg
              className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
              fill={isWishlisted ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          )}
        </button>

        {/* Product Image Placeholder */}
        <div className="w-full h-[159px] bg-white rounded flex items-center justify-center mb-3 text-7xl">
          {product.emoji}
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          {/* Stock Status */}
          <p className="text-xs font-medium text-green-600">
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </p>

          {/* Product Name */}
          <h3 className="text-base font-medium text-gray-900 line-clamp-1">{product.name}</h3>

          {/* Price */}
          <div className="flex items-center gap-1">
            <span className="text-base font-medium text-green-600">{product.price} SAR</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {product.originalPrice} SAR
              </span>
            )}
          </div>

          {/* Add to Cart Button / Quantity Controls */}
          {!isInCart ? (
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || isAddingToCart}
              className="w-full h-[30px] bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white text-xs font-medium rounded-lg flex items-center justify-center gap-1 transition-all duration-300"
            >
              {isAddingToCart ? (
                <>
                  <LoadingSpinner size="sm" color="white" />
                  <span>Adding...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </>
              )}
            </button>
          ) : (
            <div className="flex items-center gap-2 w-full h-[30px]">
              {/* Decrement / Remove Button */}
              <button
                onClick={handleDecrement}
                className="flex-shrink-0 w-8 h-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center justify-center transition-colors"
                aria-label={quantity === 1 ? 'Remove from cart' : 'Decrease quantity'}
              >
                {quantity === 1 ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                )}
              </button>

              {/* Quantity Display */}
              <div className="flex-1 h-full bg-green-50 border border-green-200 rounded-lg flex items-center justify-center">
                <span className="text-xs font-semibold text-green-700">{quantity}</span>
              </div>

              {/* Increment Button */}
              <button
                onClick={handleIncrement}
                className="flex-shrink-0 w-8 h-full bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center transition-colors"
                aria-label="Increase quantity"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
