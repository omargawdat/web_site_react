import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions - FOOD-MATIC",
  description: "Read our terms and conditions for using Food Matic services",
};

export default function TermsPage() {
  return (
    <>
      {/* Page Header */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pt-10 pb-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold text-gray-900">
            Terms and Conditions
          </h1>
          <p className="text-base text-gray-400">
            Please read these terms and conditions carefully before using our
            service
          </p>
        </div>
      </div>

      {/* Terms Content */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pb-20">
        <div className="flex flex-col gap-8 text-base text-gray-600 max-w-4xl">
          {/* Section 1 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              1. Introduction
            </h2>
            <p>
              Welcome to Food Matic. These Terms and Conditions govern your use
              of our website and services. By accessing or using our website,
              you agree to be bound by these terms.
            </p>
          </section>

          {/* Section 2 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              2. Use of Service
            </h2>
            <p>
              You may use our service only in compliance with these Terms and
              all applicable laws. You are responsible for maintaining the
              confidentiality of your account information and for all activities
              that occur under your account.
            </p>
          </section>

          {/* Section 3 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              3. Product Information
            </h2>
            <p>
              We strive to provide accurate product descriptions and pricing.
              However, we do not warrant that product descriptions, pricing, or
              other content is accurate, complete, reliable, current, or
              error-free. If a product offered by Food Matic is not as
              described, your sole remedy is to return it in unused condition.
            </p>
          </section>

          {/* Section 4 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              4. Orders and Payment
            </h2>
            <div className="flex flex-col gap-3">
              <p>By placing an order, you agree to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Provide accurate and complete information for order processing
                </li>
                <li>Pay the full amount for all products ordered</li>
                <li>
                  Accept delivery at the address provided during checkout
                </li>
                <li>
                  Acknowledge that all payments are processed securely through
                  our payment partners
                </li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              5. Delivery Policy
            </h2>
            <p>
              We aim to deliver your order within the estimated delivery time.
              Delivery times may vary based on your location and product
              availability. Food Matic is not responsible for delays caused by
              circumstances beyond our control, including but not limited to
              weather conditions, traffic, or other unforeseen events.
            </p>
          </section>

          {/* Section 6 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              6. Returns and Refunds
            </h2>
            <p>
              Due to the nature of fresh food products, returns are only
              accepted for items that are damaged, defective, or incorrectly
              delivered. Please contact our customer service within 24 hours of
              delivery to report any issues. Refunds will be processed within
              7-10 business days after approval.
            </p>
          </section>

          {/* Section 7 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              7. Privacy Policy
            </h2>
            <p>
              Your privacy is important to us. We collect and use your personal
              information in accordance with our Privacy Policy. By using our
              service, you consent to the collection and use of your information
              as described in our Privacy Policy.
            </p>
          </section>

          {/* Section 8 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              8. Intellectual Property
            </h2>
            <p>
              All content on this website, including text, graphics, logos,
              images, and software, is the property of Food Matic and is
              protected by copyright and other intellectual property laws. You
              may not reproduce, distribute, or create derivative works from our
              content without express written permission.
            </p>
          </section>

          {/* Section 9 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              9. Limitation of Liability
            </h2>
            <p>
              Food Matic shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages resulting from your
              use of or inability to use the service. Our total liability to you
              for any damages shall not exceed the amount you paid for the
              products or services.
            </p>
          </section>

          {/* Section 10 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              10. Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these Terms and Conditions at any
              time. Changes will be effective immediately upon posting to the
              website. Your continued use of the service after changes are
              posted constitutes your acceptance of the modified terms.
            </p>
          </section>

          {/* Section 11 */}
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              11. Contact Information
            </h2>
            <p>
              If you have any questions about these Terms and Conditions, please
              contact us:
            </p>
            <div className="flex flex-col gap-2 pl-4">
              <p>
                <strong>Email:</strong> Info@gmail.com
              </p>
              <p>
                <strong>Phone:</strong> + 012345678910
              </p>
            </div>
          </section>

          {/* Last Updated */}
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-400">
              Last updated: October 28, 2024
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
