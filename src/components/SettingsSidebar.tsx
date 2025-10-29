'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useSettingsStore, type SettingsSection } from '@/store/settingsStore';
import { useUserStore } from '@/store/userStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useCartStore } from '@/store/cartStore';
import LoadingSpinner from './LoadingSpinner';

export default function SettingsSidebar({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isOpen, activeSection, closeSettings, setActiveSection } = useSettingsStore();
  const { user, logout } = useUserStore();
  const { items: wishlistItems, getTotalItems: getWishlistTotal, removeItem } = useWishlistStore();
  const { addItem: addToCart, items: cartItems } = useCartStore();
  const [isHydrated, setIsHydrated] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      logout();
      toast.success('Logged out successfully');
      closeSettings();
      router.push('/');
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (!isOpen) return <>{children}</>;

  const menuItems: Array<{
    id: SettingsSection;
    label: string;
    icon: JSX.Element;
    danger?: boolean;
  }> = [
    {
      id: 'profile',
      label: 'Profile',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
    },
    {
      id: 'addresses',
      label: 'Addresses',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      ),
    },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
    {
      id: 'logout',
      label: 'Logout',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>
      ),
      danger: true,
    },
  ];

  const renderContent = () => {
    if (!isHydrated) {
      return (
        <div className="flex items-center justify-center h-full">
          <LoadingSpinner size="lg" color="green" />
        </div>
      );
    }

    switch (activeSection) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Profile Information</h2>
              <p className="text-sm text-gray-600 mt-1">Manage your personal details</p>
            </div>

            {user && (
              <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl bg-white border-2 border-gray-100 flex items-center justify-center shadow-sm p-2 overflow-hidden">
                    <Image
                      src="/foodmatic-logo.svg"
                      alt="Food Matic Logo"
                      width={72}
                      height={72}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    {user.phone && <p className="text-sm text-gray-500 mt-1">{user.phone}</p>}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <button
                    disabled
                    className="w-full sm:w-auto h-12 px-6 bg-green-600 hover:bg-green-700 text-white text-base font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                    <span>Edit Profile</span>
                  </button>
                  <p className="text-xs text-gray-400 mt-2">Coming soon</p>
                </div>
              </div>
            )}
          </div>
        );

      case 'addresses':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Delivery Addresses</h2>
              <p className="text-sm text-gray-600 mt-1">Manage your saved addresses</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              {user && user.addressCount > 0 ? (
                <div className="space-y-4">
                  <p className="text-base text-gray-600">
                    You have <span className="font-semibold text-gray-900">{user.addressCount}</span> saved address{user.addressCount !== 1 ? 'es' : ''}
                  </p>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-500 mb-4">Address management coming soon</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No saved addresses</h3>
                  <p className="text-sm text-gray-500 mb-6">Add your first delivery address</p>
                </div>
              )}

              <button
                disabled
                className="w-full sm:w-auto h-12 px-6 bg-green-600 hover:bg-green-700 text-white text-base font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                <span>Add New Address</span>
              </button>
              <p className="text-xs text-gray-400 mt-2">Coming soon</p>
            </div>
          </div>
        );

      case 'orders':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Order History</h2>
              <p className="text-sm text-gray-600 mt-1">View your past orders</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              {user && user.orderCount > 0 ? (
                <div className="space-y-4">
                  <p className="text-base text-gray-600">
                    You have placed <span className="font-semibold text-gray-900">{user.orderCount}</span> order{user.orderCount !== 1 ? 's' : ''}
                  </p>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-500 mb-4">Order history coming soon</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
                  <p className="text-sm text-gray-500 mb-6">Start shopping to see your order history</p>
                </div>
              )}

              <button
                disabled
                className="w-full sm:w-auto h-12 px-6 bg-green-600 hover:bg-green-700 text-white text-base font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span>View All Orders</span>
              </button>
              <p className="text-xs text-gray-400 mt-2">Coming soon</p>
            </div>
          </div>
        );

      case 'favorites':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">My Favorites</h2>
              <p className="text-sm text-gray-600 mt-1">
                {wishlistItems && wishlistItems.length > 0
                  ? `${getWishlistTotal()} item${getWishlistTotal() !== 1 ? 's' : ''} saved`
                  : 'Products you\'ve saved for later'}
              </p>
            </div>

            {wishlistItems && wishlistItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlistItems.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    {/* Product Image/Emoji */}
                    <div
                      onClick={() => {
                        closeSettings();
                        router.push(`/product/${product.id}`);
                      }}
                      className="h-40 bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center cursor-pointer hover:from-green-100 hover:to-green-200 transition-colors"
                    >
                      <span className="text-6xl">{product.emoji}</span>
                    </div>

                    {/* Product Info */}
                    <div className="p-4 space-y-3">
                      <div>
                        <h3
                          onClick={() => {
                            closeSettings();
                            router.push(`/product/${product.id}`);
                          }}
                          className="text-base font-semibold text-gray-900 mb-1 hover:text-green-600 cursor-pointer line-clamp-2"
                        >
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-green-600">
                            {product.price.toFixed(2)} SAR
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              {product.originalPrice.toFixed(2)} SAR
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {(() => {
                          const cartItem = cartItems.find(item => item.id === product.id);
                          const cartQuantity = cartItem ? cartItem.quantity : 0;
                          const isInCart = cartQuantity > 0;

                          return (
                            <button
                              onClick={() => {
                                addToCart(product, 1);
                                toast.success(`${product.name} added to cart`);
                              }}
                              className={`flex-1 h-10 px-4 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 ${
                                isInCart
                                  ? 'bg-blue-600 hover:bg-blue-700'
                                  : 'bg-green-600 hover:bg-green-700'
                              }`}
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                                />
                              </svg>
                              <span>
                                {isInCart ? `In Cart (${cartQuantity})` : 'Add to Cart'}
                              </span>
                            </button>
                          );
                        })()}
                        <button
                          onClick={() => {
                            removeItem(product.id);
                            toast.success(`${product.name} removed from favorites`);
                          }}
                          className="h-10 w-10 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors flex items-center justify-center"
                          aria-label="Remove from favorites"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12">
                <div className="text-center">
                  <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No favorites yet</h3>
                  <p className="text-sm text-gray-500 mb-6">Start adding products to your favorites</p>
                  <button
                    onClick={() => {
                      closeSettings();
                      router.push('/');
                    }}
                    className="h-12 px-6 bg-green-600 hover:bg-green-700 text-white text-base font-medium rounded-lg transition-colors flex items-center justify-center gap-2 mx-auto"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                    <span>Start Shopping</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      case 'logout':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Sign Out</h2>
              <p className="text-sm text-gray-600 mt-1">Logout from your account</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center">
                  <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Are you sure you want to logout?</h3>
                  <p className="text-sm text-gray-500 max-w-md">
                    Signing out will clear your cart and saved items from this device. You can always sign back in to access your account.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-4">
                  <button
                    onClick={closeSettings}
                    disabled={isLoggingOut}
                    className="h-12 px-6 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 text-base font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <span>Cancel</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="h-12 px-6 bg-white border-2 border-red-500 text-red-600 hover:bg-red-50 text-base font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoggingOut ? (
                      <>
                        <LoadingSpinner size="sm" color="gray" />
                        <span>Logging out...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        <span>Logout</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white flex animate-fade-in-fast">
      {/* Left Navigation */}
      <div className="w-20 md:w-64 bg-gray-900 flex flex-col min-h-screen sticky top-0">
        {/* Header */}
        <div className="h-16 md:h-20 flex items-center justify-between px-4 border-b border-gray-800">
          <span className="hidden md:block text-white font-semibold text-lg">Settings</span>
          <button
            onClick={closeSettings}
            className="w-10 h-10 rounded-lg hover:bg-gray-800 flex items-center justify-center transition-colors text-gray-400 hover:text-white"
            aria-label="Close settings"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full h-14 flex items-center gap-4 px-4 md:px-6 transition-all ${
                activeSection === item.id
                  ? 'bg-green-600 text-white border-l-4 border-green-400'
                  : item.danger
                  ? 'text-red-400 hover:bg-gray-800 hover:text-red-300'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <div className="shrink-0">{item.icon}</div>
              <span className="hidden md:block text-base font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Right Content */}
      <div className="flex-1 bg-gray-50">
        <div className="p-6 md:p-8">
          {renderContent()}
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-fast {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in-fast {
          animation: fade-in-fast 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
