import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - FOOD-MATIC",
  description:
    "Get to know Food Matic - We build memorable food experiences for discerning customers and prestigious partners",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pt-10 pb-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold text-gray-900">
            Get To Know Us
          </h1>
          <p className="text-base text-gray-400">
            We build memorable food experiences for discerning customers and
            prestigious partners
          </p>
        </div>
      </div>

      {/* Hero Banner with Logo */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pb-10">
        <div className="relative h-[300px] w-full overflow-hidden rounded-lg">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1280&h=300&fit=crop")',
            }}
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />
          {/* Centered Logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="h-32 w-32 rounded-lg bg-gradient-to-br from-primary-green-500 to-primary-green-300 p-4 shadow-lg">
                <div className="flex h-full items-center justify-center">
                  <span className="text-5xl font-bold text-white">FM</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">FOOD-MATIC</p>
                <p className="text-sm text-primary-green-300">
                  Fresh Quality Products
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Who We Are Section */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pb-20">
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold text-gray-900">Who We Are</h2>
          <div className="flex flex-col gap-4 text-base text-gray-600">
            <p>
              At Food Matic, we believe that great food brings people together.
            </p>
            <p>
              Our journey started with a passion for delivering fresh,
              high-quality meals that turn everyday dining into something
              special.
            </p>
            <p>
              We combine creativity, precision, and the finest ingredients to
              craft experiences that delight every customer.
            </p>
            <p>
              From concept to delivery, our team pays attention to every detail
              — taste, presentation, and timing — ensuring every order reflects
              the quality and care our customers deserve.
            </p>
            <p>
              With a history of serving trusted brands and individual food
              lovers alike, Food Matic continues to grow as a symbol of taste,
              trust, and excellence.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
