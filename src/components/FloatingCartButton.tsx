'use client';

import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/cartStore';

export default function FloatingCartButton() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [prevCount, setPrevCount] = useState(0);
  const [shouldPulse, setShouldPulse] = useState(false);
  const { openCart, isOpen, getTotalItems } = useCartStore();

  const cartItemCount = isHydrated ? getTotalItems() : 0;

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Trigger pulse animation when cart count changes
  useEffect(() => {
    if (isHydrated && cartItemCount > prevCount) {
      setShouldPulse(true);
      setTimeout(() => setShouldPulse(false), 600);
    }
    setPrevCount(cartItemCount);
  }, [cartItemCount, isHydrated]);

  // Hide button when cart sidebar is open or when there are no items
  if (!isHydrated || isOpen || cartItemCount === 0) {
    return null;
  }

  return (
    <button
      onClick={openCart}
      className={`fixed bottom-6 right-6 z-40 w-14 h-14 md:w-16 md:h-16 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group ${
        shouldPulse ? 'animate-pulse' : ''
      }`}
      aria-label="View cart"
    >
      {/* Cart Icon */}
      <svg
        className="w-6 h-6 md:w-7 md:h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>

      {/* Item Count Badge */}
      <span className="absolute -top-1 -right-1 w-5 h-5 md:w-6 md:h-6 bg-red-500 text-white text-xs md:text-sm font-bold rounded-full flex items-center justify-center ring-2 ring-white">
        {cartItemCount > 9 ? '9+' : cartItemCount}
      </span>

      {/* Ripple Effect on Pulse */}
      {shouldPulse && (
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75"></span>
      )}
    </button>
  );
}
