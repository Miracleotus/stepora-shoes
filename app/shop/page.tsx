"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";

const products = [
  {
    id: "STP-M-001",
    name: "The Classic Oxford",
    shortDesc: "Premium leather lace-up formal shoe for men.",
    fullDesc: "Handcrafted from full-grain leather, the Classic Oxford features a closed lacing system and a sleek silhouette. Complete with a cushioned insole for all-day office comfort and a durable welted sole.",
    price: 120.00,
    category: "Men's Formal",
  },
  {
    id: "STP-M-002",
    name: "Suede Desert Boots",
    shortDesc: "Versatile mid-ankle suede boots for everyday wear.",
    fullDesc: "Crafted with premium, water-resistant suede and a crepe rubber sole, these desert boots offer the perfect balance of rugged durability and smart-casual style. Perfect for weekend outings.",
    price: 95.00,
    category: "Men's Casual",
  },
  {
    id: "STP-M-003",
    name: "Minimalist Sneaker",
    shortDesc: "Clean, low-top white sneakers for men.",
    fullDesc: "Redefine casual comfort with our minimalist leather sneakers. Featuring a breathable cotton lining and an orthopedically designed rubber outsole to keep your feet energized.",
    price: 85.00,
    category: "Men's Casual",
  },
  {
    id: "STP-M-004",
    name: "Penny Loafer",
    shortDesc: "Slip-on leather loafer with classic detailing.",
    fullDesc: "A timeless wardrobe staple. These loafers are constructed with rich espresso leather, hand-stitched detailing, and a flexible sole for an effortless, sophisticated slip-on experience.",
    price: 110.00,
    category: "Men's Formal",
  },
  {
    id: "STP-M-005",
    name: "Chelsea Boot Classic",
    shortDesc: "Sleek leather ankle boots with elastic side panels.",
    fullDesc: "Effortlessly stylish and easy to pull on, our men's Chelsea boots feature a tapered toe, premium elastic gussets, and a stacked leather heel. Ideal for transitioning from day to night.",
    price: 135.00,
    category: "Men's Formal",
  },
  {
    id: "STP-W-001",
    name: "Stiletto Pump",
    shortDesc: "Elegant pointed-toe heels for formal occasions.",
    fullDesc: "Step into elegance with our signature stiletto pumps. Featuring a 3.5-inch heel, genuine leather lining, and a memory foam footbed, these heels promise both breathtaking style and surprising comfort.",
    price: 115.00,
    category: "Women's Formal",
  },
  {
    id: "STP-W-002",
    name: "Everyday Ballet Flat",
    shortDesc: "Lightweight, flexible flats for women.",
    fullDesc: "The ultimate everyday shoe. Made from butter-soft leather, these ballet flats mold to your feet over time. They feature a slight micro-heel for arch support and a slip-resistant sole.",
    price: 65.00,
    category: "Women's Casual",
  },
  {
    id: "STP-W-003",
    name: "Strappy Block Heel",
    shortDesc: "Chic and stable block heel sandals.",
    fullDesc: "Dance the night away without the ache. These strappy sandals feature an adjustable ankle strap, a supportive 2-inch block heel, and a stylish square toe design.",
    price: 85.00,
    category: "Women's Formal",
  },
  {
    id: "STP-W-004",
    name: "Women's Ankle Bootie",
    shortDesc: "Chic zip-up leather ankle boots.",
    fullDesc: "A versatile transitional piece. These booties feature a brass side-zipper, premium pebble-grain leather, and a low stacked heel. Perfect for pairing with jeans or autumn dresses.",
    price: 125.00,
    category: "Women's Casual",
  },
  {
    id: "STP-W-005",
    name: "Chunky Retro Sneaker",
    shortDesc: "Trendy platform sneakers for women.",
    fullDesc: "Elevate your streetwear with our chunky retro sneakers. Built with a lightweight EVA midsole, breathable mesh panels, and a padded collar for maximum shock absorption and style.",
    price: 90.00,
    category: "Women's Casual",
  },
  {
    id: "STP-M-006",
    name: "Brogue Wingtip",
    shortDesc: "Distinctive perforated leather dress shoe.",
    fullDesc: "Make a statement with these classic men's wingtips. Featuring intricate brogue perforations, a polished finish, and a sturdy leather sole, they are the epitome of vintage charm.",
    price: 130.00,
    category: "Men's Formal",
  },
  {
    id: "STP-W-006",
    name: "Knee-High Riding Boot",
    shortDesc: "Classic tall leather boots for women.",
    fullDesc: "Embrace the colder seasons in style. These knee-high riding boots feature an inner zip for easy wear, an elastic calf panel for a custom fit, and a weather-resistant leather upper.",
    price: 160.00,
    category: "Women's Casual",
  },
  {
    id: "STP-W-007",
    name: "Woven Leather Mule",
    shortDesc: "Slip-on backless mules with a woven texture.",
    fullDesc: "The perfect blend of a loafer and a sandal. These mules feature an artisanal woven leather upper and a smooth, cushioned footbed. Simply slide them on and go.",
    price: 75.00,
    category: "Women's Casual",
  },
  {
    id: "STP-M-007",
    name: "Men's Driving Shoe",
    shortDesc: "Soft leather slip-ons with pebbled rubber soles.",
    fullDesc: "Designed for the open road and beyond. These driving moccasins offer unparalleled flexibility, featuring a pebbled rubber outsole that extends up the heel for superior grip and durability.",
    price: 85.00,
    category: "Men's Casual",
  },
  {
    id: "STP-W-008",
    name: "Wedge Espadrille",
    shortDesc: "Summer-ready wedge sandals with ankle ties.",
    fullDesc: "Capture the essence of summer with our wedge espadrilles. Featuring a natural jute-wrapped heel, a canvas upper, and elegant ribbon ankle ties for a secure, picturesque fit.",
    price: 70.00,
    category: "Women's Casual",
  },
];

export default function ShopPage() {
  const { addToCart, openCart } = useCart() as any; 
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = selectedCategory === "All" ? products : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product: typeof products[0]) => {
    if (addToCart) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      });
      if (openCart) openCart();
    }
  };

  return (
    <main className="bg-[#F4ECD8] text-[#5C3A21] min-h-screen pt-32 pb-24 px-6 font-body">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto"
      >
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight text-center">
          The Stepora Collection
        </h1>
        <p className="text-[#5C3A21]/70 text-lg leading-relaxed mb-16 text-center max-w-2xl mx-auto">
          Browse our extensive range of men&apos;s and women&apos;s footwear. Whether you are searching for the perfect dress shoe for a wedding, a reliable boot for the winter months, or a casual sneaker for weekend errands, you will find your fit here. Use the filters on the left to sort by style, size, and color.
        </p>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-colors ${
              selectedCategory === category
                ? "bg-[#5C3A21] text-[#F4ECD8]"
                : "bg-[#5C3A21]/10 text-[#5C3A21]/70 hover:bg-[#5C3A21]/20 hover:text-[#5C3A21]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
            <div key={product.id} className="border border-[#5C3A21]/10 p-6 rounded-2xl bg-[#5C3A21]/5 hover:bg-[#5C3A21]/10 transition-colors flex flex-col">
              <div className="text-xs font-bold text-[#D4AF37] tracking-widest uppercase mb-2">
                {product.category}
              </div>
              <h2 className="font-display text-2xl font-bold mb-2">{product.name}</h2>
              <p className="text-[#5C3A21]/70 text-sm mb-4 grow">{product.shortDesc}</p>
              
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-[#5C3A21]/10">
                <span className="font-bold text-xl">${product.price.toFixed(2)}</span>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="bg-[#5C3A21] hover:bg-[#462d1a] text-[#F4ECD8] p-3 rounded-full transition-colors flex items-center justify-center"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}