"use client";

import { motion } from "framer-motion";

export default function TermsAndConditionsPage() {
  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Terms and Conditions
        </h1>
        <p className="text-[#5C3A21]/70 text-sm mb-8">Last Updated: May 21, 2026</p>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-8">
          Welcome to Stepora Shoes. By accessing or using our website, you agree to be bound by these Terms and Conditions.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">1. Use of the Site</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          You may use our site for lawful purposes only. You agree not to use the site in any way that infringes the rights of, restricts, or inhibits anyone else's use and enjoyment of the site.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">2. Product Information</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          We strive to display the colors and images of our products as accurately as possible. However, we cannot guarantee that your computer monitor's display of any color will be accurate.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">3. Pricing and Availability</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          All prices are subject to change without notice. We reserve the right to modify or discontinue a product at any time.
        </p>
      </motion.div>
    </main>
  );
}