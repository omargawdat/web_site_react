'use client';

import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/cartStore';

interface MiniCartPreviewProps {
  isVisible: boolean;
}

export default function MiniCartPreview({ isVisible }: MiniCartPreviewProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const { items, openCart, getTotalPrice } = useCartStore();

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated || !isVisible || items.length === 0) {
    return null;
  }

  const totalPrice = getTotalPrice();
  const displayItems = items.slice(0, 3); // Show only last 3 items

  return (
    <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 animate-fade-in">
      {/* Arrow pointing up */}
      <div className="absolute -top-2 right-4 w-4 h-4 bg-white border-l border-t border-gray-200 transform rotate-45"></div>

      {/* Items List */}
      <div className="p-4 space-y-3 max-h-64 overflow-y-auto">
        {displayItems.map((item) => (
          <div key={item.id} className="flex items-center gap-3 pb-3 border-b border-gray-100 last:border-0">
            <div className="w-12 h-12 rounded bg-gray-100 flex items-center justify-center text-2xl shrink-0">
              {item.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
              <p className="text-xs text-gray-500">
                Qty: {item.quantity} × {item.price} SAR
              </p>
            </div>
            <p className="text-sm font-semibold text-green-600">{item.price * item.quantity} SAR</p>
          </div>
        ))}

        {items.length > 3 && (
          <p className="text-xs text-gray-500 text-center pt-2">
            +{items.length - 3} more items
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 bg-gray-50 rounded-b-lg space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Subtotal:</span>
          <span className="text-lg font-bold text-gray-900">{totalPrice} SAR</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={openCart}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            View Cart
          </button>
          <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors">
            Checkout
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
