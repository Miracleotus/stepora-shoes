"use client";

import { motion } from "framer-motion";

export default function PhilosophyPage() {
  return (
    <main className="bg-brand-dark text-white min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          The Science of Ethereal Beauty
        </h1>
        <p className="text-brand-gray text-lg leading-relaxed mb-8">
          At Cosmxflow Beauty, we utilize &quot;Bioluminescent Technology&quot;—a method of using light-reflecting minerals that adapt to various lighting environments. Whether you are under office fluorescents or the golden hour sun, our pigments are designed to adjust, ensuring your glow remains consistent and natural.
        </p>
        
        <h2 className="font-display text-3xl font-bold mt-12 mb-6 text-[#0052CC]">Sustainability Focus</h2>
        <p className="text-brand-gray text-lg leading-relaxed mb-12">
          We recognize our responsibility to the planet. Our primary packaging is 80% recyclable, and we are working toward a 100% plastic-neutral footprint by the end of the decade. We believe beautiful skin shouldn&apos;t come at the cost of a beautiful earth.
        </p>
      </motion.div>
    </main>
  );
}