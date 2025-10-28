'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import ProductCard from '@/components/ProductCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import { getCategoryInfo } from '@/lib/data/mockData';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [localQuantity, setLocalQuantity] = useState(1);
  const [showSpecs, setShowSpecs] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isTogglingWishlist, setIsTogglingWishlist] = useState(false);
  const { items, addItem, updateQuantity, removeItem, openCart } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const isWishlisted = isHydrated ? isInWishlist(product.id) : false;

  const category = getCategoryInfo(product.category);

  // Check if product is already in cart
  const cartItem = items.find(item => item.id === product.id);
  const isInCart = !!cartItem;
  const cartQuantity = cartItem?.quantity || 0;

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 300));
      addItem(product, localQuantity);
      const addedQty = localQuantity;
      setLocalQuantity(1); // Reset local quantity after adding

      toast.success(
        (t) => (
          <div className="flex items-center gap-3">
            <span className="text-3xl">{product.emoji}</span>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Added {addedQty} to cart!</p>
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
        { duration: 3000 }
      );
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleUpdateCart = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(product.id);
      toast.success('Item removed from cart');
    } else {
      updateQuantity(product.id, newQuantity);
      toast.success('Cart updated');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  const incrementLocalQuantity = () => setLocalQuantity(q => q + 1);
  const decrementLocalQuantity = () => setLocalQuantity(q => (q > 1 ? q - 1 : 1));

  const incrementCartQuantity = () => handleUpdateCart(cartQuantity + 1);
  const decrementCartQuantity = () => handleUpdateCart(cartQuantity - 1);

  return (
    <div className="w-full">
      {/* Product Section */}
      <section className="px-4 sm:px-6 md:px-12 lg:px-20 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Section */}
          <div className="relative">
            <div className="sticky top-8">
              {/* Discount Badge */}
              {product.discount && (
                <div className="absolute top-0 left-0 z-10 bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-lg">
                  {product.discount}% OFF
                </div>
              )}

              {/* Product Image */}
              <div className="w-full aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center group">
                <span className="text-[160px] sm:text-[200px] transition-transform duration-300 group-hover:scale-110">
                  {product.emoji}
                </span>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            {/* Category Badge */}
            {category && (
              <Link
                href={`/category/${product.category.toLowerCase()}`}
                className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-full hover:bg-green-100 transition-colors"
              >
                <span>{category.emoji}</span>
                <span className="capitalize">{category.name}</span>
              </Link>
            )}

            {/* Product Name */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating!)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300 fill-gray-300'
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold text-green-600">{product.price} SAR</span>
              {product.originalPrice && (
                <div className="flex items-center gap-2">
                  <span className="text-2xl text-gray-400 line-through">
                    {product.originalPrice} SAR
                  </span>
                  <span className="px-2 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded">
                    Save {product.originalPrice - product.price} SAR
                  </span>
                </div>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-green-600 font-medium">In Stock</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-red-600 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Description */}
            {product.description && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Cart Management Section */}
            <div className="space-y-4">
              {/* Quantity Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-900">Quantity</label>
                  {!isInCart && (
                    <span className="text-sm text-gray-500">
                      Subtotal: <span className="font-bold text-gray-900">{product.price * localQuantity} SAR</span>
                    </span>
                  )}
                </div>

                <div className="flex items-stretch gap-3">
                  {/* Quantity Controls */}
                  <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden bg-white hover:border-green-500 transition-colors">
                    <button
                      onClick={isInCart ? decrementCartQuantity : decrementLocalQuantity}
                      disabled={!isInCart && localQuantity === 1}
                      className="w-14 h-14 flex items-center justify-center hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Decrease quantity"
                    >
                      {isInCart && cartQuantity === 1 ? (
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      )}
                    </button>
                    <div className="w-20 h-14 flex items-center justify-center border-x-2 border-gray-200 bg-gray-50">
                      <span className="text-xl font-bold text-gray-900">{isInCart ? cartQuantity : localQuantity}</span>
                    </div>
                    <button
                      onClick={isInCart ? incrementCartQuantity : incrementLocalQuantity}
                      className="w-14 h-14 flex items-center justify-center hover:bg-gray-50 active:bg-gray-100 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>

                  {/* Primary Action Button */}
                  <button
                    onClick={isInCart ? openCart : handleAddToCart}
                    disabled={!product.inStock || isAddingToCart}
                    className={`flex-1 h-14 rounded-xl font-bold text-base transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2 ${
                      isInCart
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {isAddingToCart ? (
                      <>
                        <LoadingSpinner size="sm" color="white" />
                        <span>Adding...</span>
                      </>
                    ) : isInCart ? (
                      <>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>View Cart</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Secondary Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={async () => {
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
                  className={`flex-1 h-12 rounded-xl font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isWishlisted
                      ? 'bg-red-50 border-2 border-red-500 text-red-700'
                      : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {isTogglingWishlist ? (
                    <LoadingSpinner size="sm" color="gray" />
                  ) : (
                    <>
                      <svg
                        className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`}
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
                      <span className="hidden sm:inline">{isWishlisted ? 'Saved' : 'Save'}</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleShare}
                  className="flex-1 h-12 bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300 rounded-xl font-medium transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                    />
                  </svg>
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>

            {/* Product Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setShowSpecs(!showSpecs)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">Product Details</span>
                  <svg
                    className={`w-5 h-5 text-gray-600 transition-transform ${showSpecs ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showSpecs && (
                  <div className="px-6 pb-4 space-y-3">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                        <span className="text-gray-600">{key}:</span>
                        <span className="font-medium text-gray-900">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Delivery Info */}
            <div className="p-4 bg-green-50 rounded-lg flex items-start gap-3">
              <svg className="w-6 h-6 text-green-600 shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                />
              </svg>
              <div>
                <p className="font-semibold text-green-900 mb-1">Free Delivery</p>
                <p className="text-sm text-green-700">On orders over 200 SAR • Delivered within 2-3 days</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="px-4 sm:px-6 md:px-12 lg:px-20 py-12 bg-gray-50">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">You May Also Like</h2>
              <Link
                href={`/category/${product.category.toLowerCase()}`}
                className="text-green-600 hover:text-green-700 font-medium text-sm sm:text-base flex items-center gap-1"
              >
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
