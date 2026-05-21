import type { Metadata } from "next";
import { Montserrat, Lora } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Stepora Shoes | Step Into Your Confidence",
  description: "Premium, handcrafted footwear for men and women. Experience the perfect harmony of timeless style and uncompromising comfort.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${lora.variable}`}>
      <body className="bg-[#F4ECD8] text-[#5C3A21] antialiased" suppressHydrationWarning>
        <CartProvider>
          <Navbar />
          <CartDrawer />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}