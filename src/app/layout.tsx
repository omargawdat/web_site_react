import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import Header from "@/components/Header";
import CategoryNav from "@/components/CategoryNav";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import FloatingCartButton from "@/components/FloatingCartButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FOOD-MATIC - Fresh Quality Products",
  description: "A comprehensive online store offering a wide selection of fresh and canned food products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#111',
            },
            success: {
              iconTheme: {
                primary: '#007f18',
                secondary: '#fff',
              },
            },
          }}
        />
        <div className="min-h-screen flex flex-col">
          <Header />
          <CategoryNav />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
          <CartSidebar />
          <FloatingCartButton />
        </div>
      </body>
    </html>
  );
}
