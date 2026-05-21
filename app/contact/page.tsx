"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-10 leading-tight">
          Let's Connect
        </h1>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-8">
          Have a question about sizing? Need help with an order? Our customer care team is here to ensure your Stepora experience is nothing short of exceptional.
        </p>
        <div className="space-y-4 text-[#5C3A21]/70 text-lg leading-relaxed mb-12">
          <h2 className="font-display text-3xl font-bold mt-12 mb-6 text-[#D4AF37]">Get in Touch</h2>
          <p><strong className="text-[#5C3A21]">Email:</strong> support@steporashoes.com</p>
          <p><strong className="text-[#5C3A21]">Phone:</strong> 1-800-STEPORA (Available Mon-Fri, 9 AM - 6 PM)</p>
        </div>

        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-bold mb-2 text-[#D4AF37]">Name</label>
            <input type="text" id="name" className="w-full bg-[#5C3A21]/5 border border-[#5C3A21]/10 rounded-lg px-4 py-3 text-[#5C3A21] focus:outline-none focus:border-[#D4AF37] transition-colors" placeholder="Your Name" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-bold mb-2 text-[#D4AF37]">Email</label>
            <input type="email" id="email" className="w-full bg-[#5C3A21]/5 border border-[#5C3A21]/10 rounded-lg px-4 py-3 text-[#5C3A21] focus:outline-none focus:border-[#D4AF37] transition-colors" placeholder="your@email.com" />
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-bold mb-2 text-[#D4AF37]">Subject</label>
            <input type="text" id="subject" className="w-full bg-[#5C3A21]/5 border border-[#5C3A21]/10 rounded-lg px-4 py-3 text-[#5C3A21] focus:outline-none focus:border-[#D4AF37] transition-colors" placeholder="How can we help?" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-bold mb-2 text-[#D4AF37]">Message</label>
            <textarea id="message" rows={5} className="w-full bg-[#5C3A21]/5 border border-[#5C3A21]/10 rounded-lg px-4 py-3 text-[#5C3A21] focus:outline-none focus:border-[#D4AF37] transition-colors" placeholder="Your message..."></textarea>
          </div>
          <button type="button" className="bg-[#D4AF37] text-white px-8 py-3 rounded-full font-bold tracking-widest uppercase text-sm hover:bg-[#c29b2b] transition-all">
            Send Message
          </button>
        </form>
      </motion.div>
    </main>
  );
}