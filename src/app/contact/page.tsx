import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us - FOOD-MATIC",
  description:
    "Get in touch with Food Matic. Feel free to contact us and we will get back to you as soon as we can.",
};

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pt-10 pb-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold text-gray-900">Get In Touch</h1>
          <p className="text-base text-gray-400">
            Feel free to contact us and we will get back to you as soon as we
            can.
          </p>
        </div>
      </div>

      {/* Contact Form and Info */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-20 pb-20">
        <ContactClient />
      </div>
    </>
  );
}
