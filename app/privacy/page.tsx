"use client";

import { motion } from "framer-motion";

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Privacy Policy
        </h1>
        <p className="text-[#5C3A21]/70 text-sm mb-8">Last Updated: May 21, 2026</p>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-8">
          At Stepora Shoes, protecting your privacy is our priority. This Privacy Policy outlines how we collect, use, and safeguard your personal information when you visit our website or make a purchase.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">1. Information We Collect</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          When you make a purchase or attempt to make a purchase, we collect certain information, including your name, billing address, shipping address, payment information, email address, and phone number.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">2. How We Use Your Information</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          We use the information we collect to fulfill orders, process payments, arrange shipping, and provide you with invoices and order confirmations. We may also use this information to communicate with you about our products, subject to your preferences.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">3. Data Security</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet is 100% secure.
        </p>
      </motion.div>
    </main>
  );
}