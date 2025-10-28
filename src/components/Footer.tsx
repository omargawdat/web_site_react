'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function FooterNav() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-center">
      <Link
        href="/"
        className={`h-10 md:h-12 py-0 text-xs sm:text-sm font-medium hover:text-white transition-colors flex items-center justify-center ${
          isActive('/') ? 'text-green-300' : 'text-gray-400'
        }`}
      >
        Home
      </Link>
      <Link
        href="/about"
        className={`h-10 md:h-12 py-0 text-xs sm:text-sm font-medium hover:text-white transition-colors flex items-center justify-center ${
          isActive('/about') ? 'text-green-300' : 'text-gray-400'
        }`}
      >
        About Us
      </Link>
      <Link
        href="/contact"
        className={`h-10 md:h-12 py-0 text-xs sm:text-sm font-medium hover:text-white transition-colors flex items-center justify-center ${
          isActive('/contact') ? 'text-green-300' : 'text-gray-400'
        }`}
      >
        Contact Us
      </Link>
      <Link
        href="/terms"
        className={`h-10 md:h-12 py-0 text-xs sm:text-sm font-medium hover:text-white transition-colors whitespace-nowrap flex items-center justify-center ${
          isActive('/terms') ? 'text-green-300' : 'text-gray-400'
        }`}
      >
        Terms and Conditions
      </Link>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 px-4 sm:px-6 md:px-12 lg:px-20 py-6 md:py-8">
      <div className="max-w-[1037px] mx-auto space-y-4 md:space-y-6">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3 md:gap-4">
          <div className="w-16 h-16 md:w-[73px] md:h-[70px] bg-gradient-to-br from-green-600 to-green-800 rounded-lg flex items-center justify-center text-white font-bold text-xl md:text-2xl">
            FM
          </div>

          {/* Description */}
          <p className="text-sm md:text-base font-medium text-gray-400 text-center max-w-2xl px-4">
            A comprehensive online store offering a wide selection of fresh and canned food
            products.
            <br className="hidden sm:inline" />
            We strive to provide a convenient shopping experience, high quality in every product,
            and fast delivery to your door.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 md:gap-4">
            <a
              href="https://facebook.com/foodmatic"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 md:w-6 md:h-6 text-gray-400 hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://twitter.com/foodmatic"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 md:w-6 md:h-6 text-gray-400 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a
              href="https://discord.gg/foodmatic"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 md:w-6 md:h-6 text-gray-400 hover:text-white transition-colors"
              aria-label="Discord"
            >
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/foodmatic"
              target="_blank"
              rel="noopener noreferrer"
              className="w-5 h-5 md:w-6 md:h-6 text-gray-400 hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
              </svg>
            </a>
          </div>

          {/* Navigation Links */}
          <FooterNav />
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-400/30" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-3 md:gap-4 text-white text-center">
          {/* Phone */}
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 md:w-[18px] md:h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="text-sm md:text-base">+ 012345678910</span>
          </div>

          {/* Copyright */}
          <p className="text-xs md:text-sm order-last md:order-none">Market Bff 2024. All Rights Reserved</p>

          {/* Email */}
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 md:w-[18px] md:h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm md:text-base">Info@gmail.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
