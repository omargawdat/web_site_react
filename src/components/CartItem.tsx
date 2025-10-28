'use client';

import { useState } from 'react';
import { CartItem as CartItemType } from '@/types/cart';
import { useCartStore } from '@/store/cartStore';
import LoadingSpinner from './LoadingSpinner';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleIncrement = async () => {
    setIsUpdating(true);
    try {
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 150));
      updateQuantity(item.id, item.quantity + 1);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDecrement = async () => {
    if (item.quantity > 1) {
      setIsUpdating(true);
      try {
        // Simulate async operation
        await new Promise(resolve => setTimeout(resolve, 150));
        updateQuantity(item.id, item.quantity - 1);
      } finally {
        setIsUpdating(false);
      }
    }
  };

  const handleRemove = () => {
    removeItem(item.id);
  };

  const itemTotal = item.price * item.quantity;

  return (
    <div className="flex gap-4 py-4 border-b border-gray-200 animate-fade-in-up">
      {/* Product Image */}
      <div className="w-20 h-20 rounded-lg bg-gray-100 flex items-center justify-center text-4xl shrink-0">
        {item.emoji}
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Name and Remove Button */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</h3>
          <button
            onClick={handleRemove}
            className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
            aria-label="Remove item"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>

        {/* Price and Quantity Controls */}
        <div className="flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-1 py-1">
            <button
              onClick={handleDecrement}
              disabled={isUpdating}
              className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              {isUpdating ? (
                <LoadingSpinner size="sm" color="gray" className="!w-3 !h-3" />
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              )}
            </button>
            <span className="w-8 text-center text-sm font-medium text-gray-900">{item.quantity}</span>
            <button
              onClick={handleIncrement}
              disabled={isUpdating}
              className="w-6 h-6 rounded flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              {isUpdating ? (
                <LoadingSpinner size="sm" color="gray" className="!w-3 !h-3" />
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              )}
            </button>
          </div>

          {/* Price */}
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-green-600">{itemTotal} SAR</span>
            {item.quantity > 1 && (
              <span className="text-xs text-gray-500">{item.price} SAR each</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
