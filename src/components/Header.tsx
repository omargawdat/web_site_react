'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useWishlistStore } from '@/store/wishlistStore';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'ar'>('en');
  const { getTotalItems: getWishlistTotal } = useWishlistStore();

  const languages = {
    en: { name: 'English', flag: '🇬🇧', code: 'ENG' },
    ar: { name: 'العربية', flag: '🇸🇦', code: 'AR' },
  };

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="h-16 md:h-20 px-4 sm:px-6 md:px-12 lg:px-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-12 h-12 md:w-[73px] md:h-[70px] bg-gradient-to-br from-green-600 to-green-800 rounded-lg flex items-center justify-center text-white font-bold text-lg md:text-2xl cursor-pointer hover:from-green-700 hover:to-green-900 transition-all">
            FM
          </div>
        </Link>

        {/* Search Bar - Hidden on mobile, shown on tablet+ */}
        <div className="hidden md:flex flex-1 max-w-[539px] mx-auto">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="search..."
              className="w-full h-10 md:h-12 px-4 py-2.5 pl-10 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20 text-sm text-gray-600"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-6 lg:gap-8">
          {/* Search Icon - Mobile only */}
          <button className="md:hidden p-2 hover:bg-gray-50 rounded-lg">
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Language Selector - Hidden on mobile */}
          <div className="hidden lg:block relative">
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              onBlur={() => setTimeout(() => setShowLanguageMenu(false), 200)}
              className="flex items-center gap-1 text-gray-900 hover:bg-gray-50 px-2 py-1 rounded-lg transition-colors"
            >
              <span className="text-sm">{languages[selectedLanguage].flag}</span>
              <span className="text-base">{languages[selectedLanguage].code}</span>
              <svg
                className={`w-5 h-5 transition-transform ${showLanguageMenu ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Language Dropdown */}
            {showLanguageMenu && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                {Object.entries(languages).map(([code, lang]) => (
                  <button
                    key={code}
                    onClick={() => {
                      setSelectedLanguage(code as 'en' | 'ar');
                      setShowLanguageMenu(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                      selectedLanguage === code ? 'bg-green-50 text-green-700' : 'text-gray-900'
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <div className="flex-1">
                      <div className="font-medium">{lang.name}</div>
                      <div className="text-xs text-gray-500">{lang.code}</div>
                    </div>
                    {selectedLanguage === code && (
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Icons Group */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Chat Icon - Hidden on mobile */}
            <Link href="/contact" className="hidden lg:block p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </Link>

            {/* Divider - Hidden on mobile */}
            <div className="hidden lg:block h-6 w-px bg-gray-100" />

            {/* Wishlist */}
            <Link href="/favorites" className="flex items-center gap-1 p-1 hover:bg-gray-50 rounded-lg transition-colors relative">
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-gray-600"
                fill="none"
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
              <span className="hidden sm:inline text-xs md:text-sm text-gray-600">
                {isHydrated ? getWishlistTotal() : 0}
              </span>
            </Link>

            {/* User Avatar - Smaller on mobile */}
            <button className="flex items-center gap-1 p-1">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold text-sm md:text-base">
                CN
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
