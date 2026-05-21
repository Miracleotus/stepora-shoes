"use client";

import { motion } from "framer-motion";

export default function ShippingPolicyPage() {
  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Shipping Policy
        </h1>
        <p className="text-[#5C3A21]/70 text-sm mb-8">Last Updated: May 21, 2026</p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">1. Processing Time</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          All orders are processed within 1 to 2 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">2. Shipping Rates and Estimates</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          Shipping charges for your order will be calculated and displayed at checkout.<br/>
          Standard Shipping: 3-5 business days.<br/>
          Express Shipping: 1-2 business days.<br/>
          Free Standard Shipping is available on all domestic orders over $150.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">3. International Shipping</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          We currently offer international shipping to select countries. International shipping times and rates vary by destination and will be calculated at checkout. Customers are responsible for any customs and import taxes that may apply.
        </p>
      </motion.div>
    </main>
  );
}