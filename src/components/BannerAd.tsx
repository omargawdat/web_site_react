import React from 'react';

interface BannerAdProps {
  title: string;
  subtitle?: string;
  backgroundColor?: string;
}

export default function BannerAd({
  title,
  subtitle,
  backgroundColor = 'from-green-600 to-green-800',
}: BannerAdProps) {
  return (
    <section className="w-full px-4 sm:px-6 md:px-12 lg:px-20 py-3 md:py-4">
      <div
        className={`w-full h-[150px] sm:h-[200px] md:h-[250px] bg-gradient-to-r ${backgroundColor} rounded-lg flex items-center justify-center text-white px-4`}
      >
        <div className="text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 md:mb-2">{title}</h3>
          {subtitle && <p className="text-base sm:text-lg md:text-xl font-medium">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}
