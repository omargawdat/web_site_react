'use client';

import React, { useState } from 'react';

const slides = [
  {
    id: 1,
    title: 'Fresh Vegetables',
    subtitle: 'Farm to table',
    color: 'from-green-500 to-green-700',
  },
  {
    id: 2,
    title: 'Organic Fruits',
    subtitle: 'Pure & Natural',
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 3,
    title: 'Daily Essentials',
    subtitle: 'Always Fresh',
    color: 'from-blue-500 to-blue-700',
  },
  {
    id: 4,
    title: 'Special Offers',
    subtitle: 'Save More',
    color: 'from-purple-500 to-purple-700',
  },
  {
    id: 5,
    title: 'Premium Quality',
    subtitle: 'Best Selection',
    color: 'from-pink-500 to-pink-700',
  },
];

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-4 md:py-6 lg:py-10">
      <div className="relative w-full h-[200px] sm:h-[300px] md:h-[350px] lg:h-[400px] rounded-lg overflow-hidden">
        {/* Carousel Slide */}
        <div
          className={`w-full h-full bg-gradient-to-r ${slides[activeSlide].color} flex items-center justify-center px-4`}
        >
          <div className="text-center text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4">
              {slides[activeSlide].title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium">
              {slides[activeSlide].subtitle}
            </p>
          </div>
        </div>

        {/* Left Arrow */}
        <button
          onClick={() => setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-900"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-900"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Indicators */}
        <div className="absolute bottom-2 md:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`h-1 rounded-full transition-all ${
                index === activeSlide ? 'w-4 md:w-6 bg-white' : 'w-4 md:w-6 bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
