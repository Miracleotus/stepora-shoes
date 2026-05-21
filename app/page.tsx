"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Footprints, Quote } from "lucide-react";
import { motion, Variants } from "framer-motion";

const categories = [
  {
    icon: <Footprints size={28} />,
    title: "The Men's Collection",
    desc: "From boardroom-ready Oxfords to weekend-ready sneakers.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "The Women's Collection",
    desc: "From elegant stilettos to everyday flats that never compromise on style.",
  },
];

const whyChooseUs = [
  { title: "Premium Materials", desc: "We use top-tier, ethically sourced leather and sustainable fabrics." },
  { title: "Cloud-Like Comfort", desc: "Every pair features custom orthopedic padding." },
  { title: "Timeless Design", desc: "Footwear designed to outlast fast-fashion trends." },
];

const process = [
  { step: "1", title: "Conceptualization", desc: "Our designers sketch modern silhouettes inspired by classic designs." },
  { step: "2", title: "Material Selection", desc: "We hand-select premium leathers and durable outsoles." },
  { step: "3", title: "Craftsmanship", desc: "Expert cobblers stitch and assemble each shoe with meticulous attention to detail." },
  { step: "4", title: "Quality Control", desc: "Every pair is rigorously tested before it makes its way to your doorstep." },
];

const testimonials = [
  { quote: "The most comfortable pair of Oxfords I've ever owned. Stepora completely changed how I feel after a long day at the office.", author: "Michael T." },
  { quote: "I bought the ankle booties last fall, and they still look brand new. Incredible quality and so chic!", author: "Sarah L." },
];

const fadeInUp: Variants = {
  initial: { opacity: 0, y: 30 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer: Variants = {
  initial: { opacity: 0 },
  whileInView: { 
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function HomePage() {
  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] font-body">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(ellipse at center, rgba(92, 58, 33, 0.08) 0%, transparent 70%)" }} />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6 max-w-4xl">
            Step Into Your Confidence.
          </h1>
          <p className="text-[#5C3A21]/70 max-w-2xl text-lg mb-10 leading-relaxed">
            Premium, handcrafted footwear for men and women. Experience the perfect harmony of timeless style and uncompromising comfort.
          </p>
          <Link
            href="/shop"
            className="bg-[#D4AF37] text-white px-8 py-4 font-bold tracking-widest uppercase text-sm hover:bg-[#c29b2b] transition-all inline-flex items-center gap-2 rounded-full"
          >
            Shop the Collection <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      {/* ABOUT SNIPPET */}
      <motion.section 
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
        className="max-w-4xl mx-auto px-6 py-24 text-center"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
          More Than Just Shoes.
        </h2>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed">
          At Stepora Shoes, we believe that every great journey begins with the right step. Born from a passion for exceptional craftsmanship, our footwear is designed to carry you through life's milestones. We source the finest leathers and materials to create shoes that don't just look magnificent—they feel like they were made just for you.
        </p>
      </motion.section>

      {/* OUR SERVICES */}
      <section className="bg-[#5C3A21]/5 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-6">
              Find Your Perfect Fit.
            </h2>
            <p className="text-[#5C3A21]/70 text-center mb-16 text-lg">
              Explore our curated collections tailored for every occasion.
            </p>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {categories.map((c) => (
              <motion.div
                variants={staggerItem}
                key={c.title}
              className="border border-[#5C3A21]/10 p-6 hover:border-[#D4AF37]/50 transition-all group rounded-2xl bg-[#5C3A21]/5 hover:bg-[#5C3A21]/10"
              >
              <div className="text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform">
                  {c.icon}
                </div>
                <h3 className="font-display text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-[#5C3A21]/70 leading-relaxed text-sm">{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h2 
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="font-display text-4xl font-bold text-center mb-16"
        >
        The <span className="text-[#D4AF37]">Stepora Difference</span>
        </motion.h2>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-8 text-center"
        >
          {whyChooseUs.map((item) => (
            <motion.div variants={staggerItem} key={item.title} className="flex flex-col items-center gap-4">
              <h3 className="font-display text-xl font-bold">{item.title}</h3>
              <p className="text-[#5C3A21]/70 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#5C3A21]/5 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            className="font-display text-4xl font-bold text-center mb-16"
          >
            From Sketch to Street.
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-8"
          >
            {process.map((p) => (
              <motion.div variants={staggerItem} key={p.step} className="flex gap-8 items-start border-b border-[#5C3A21]/10 pb-8">
                <span className="font-display text-5xl font-bold text-[#D4AF37]/60 shrink-0">
                  {p.step}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold mb-2">{p.title}</h3>
                  <p className="text-[#5C3A21]/70 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h2 
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="font-display text-4xl font-bold text-center mb-16"
        >
          Words From Our Wearers.
        </motion.h2>
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {testimonials.map((t, idx) => (
            <motion.div variants={staggerItem} key={idx} className="bg-[#5C3A21]/5 border border-[#5C3A21]/10 p-8 rounded-2xl relative">
              <Quote className="text-[#D4AF37]/30 absolute top-6 right-6" size={48} />
              <p className="text-lg leading-relaxed text-[#5C3A21]/70 mb-6 relative z-10 italic">
                &quot;{t.quote}&quot;
              </p>
              <div className="font-bold text-[#5C3A21] relative z-10">
                — {t.author}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <motion.section 
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeInUp}
        className="py-32 px-6 text-center"
      >
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
          Ready to Elevate Your Footwear?
        </h2>
        <p className="text-[#5C3A21]/70 max-w-xl mx-auto mb-10 text-lg">
          Join the Stepora family today and enjoy 10% off your first order.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/shop"
            className="bg-[#D4AF37] text-white px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-[#c29b2b] transition-all inline-block rounded-full"
          >
            Shop Men
          </Link>
          <Link
            href="/shop"
            className="border border-[#D4AF37] text-[#D4AF37] px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-[#D4AF37] hover:text-white transition-all inline-block rounded-full"
          >
            Shop Women
          </Link>
        </div>
      </motion.section>

    </main>
  );
}