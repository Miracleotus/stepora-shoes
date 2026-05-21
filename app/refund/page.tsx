"use client";

import { motion } from "framer-motion";

export default function RefundPolicyPage() {
  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Refund Policy
        </h1>
        <p className="text-[#5C3A21]/70 text-sm mb-8">Last Updated: May 21, 2026</p>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-8">
          We want you to love your Stepora Shoes. If you are not completely satisfied with your purchase, we are here to help.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">1. Returns</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          You have 30 days to return an item from the date you received it. To be eligible for a return, your item must be unused, in the same condition that you received it, and in the original packaging.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">2. Refunds</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          Once we receive your item, we will inspect it and notify you that we have received your returned item. If your return is approved, we will initiate a refund to your original method of payment.
        </p>

        <h2 className="font-display text-2xl font-bold mt-8 mb-4 text-[#D4AF37]">3. Non-Refundable Items</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-6">
          Gift cards and items marked as "Final Sale" cannot be returned or refunded.
        </p>
      </motion.div>
    </main>
  );
}