"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Our Story: Grounded in Quality
        </h1>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-8">
          Stepora Shoes began with a simple question: Why should we have to choose between looking good and feeling good? Founded by a team of passionate shoe enthusiasts, we set out to bridge the gap between high-end fashion and ergonomic design.
        </p>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-8">
          Our journey started in a small workshop, sketching designs that respected traditional cobbling techniques while embracing modern comfort technologies. Today, Stepora is proud to outfit men and women across the globe, providing footwear that empowers them to walk confidently in every room they enter.
        </p>
        
        <h2 className="font-display text-3xl font-bold mt-12 mb-6 text-[#D4AF37]">Our Mission</h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-12">
          To craft beautiful, durable, and comfortable footwear that elevates the everyday lives of our customers, while maintaining a commitment to ethical sourcing and exceptional craftsmanship.
        </p>
      </motion.div>
    </main>
  );
}