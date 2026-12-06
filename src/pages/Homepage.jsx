import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, Plus, Minus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

import img1 from "../images/Gemini_Generated_Image_xh4dfxxh4dfxxh4d.jpg";
import img2 from "../images/WhatsApp Image 2026-12-01 at 14.15.11.jpeg";
import img3 from "../images/WhatsApp Image 2026-12-01 at 14.15.15.jpeg";
import img4 from "../images/WhatsApp Image 2026-12-01 at 14.15.19 (1).jpeg";
import img5 from "../images/WhatsApp Image 2026-12-01 at 14.15.20 (1).jpeg";
import img6 from "../images/WhatsApp Image 2026-12-01 at 14.15.20.jpeg";
import img7 from "../images/WhatsApp Image 2026-12-01 at 14.15.19.jpeg";
import img8 from "../images/WhatsApp Image 2026-12-01 at 14.15.21 (1).jpeg";
import img9 from "../images/WhatsApp Image 2026-12-01 at 14.15.21 (2).jpeg";
import img10 from "../images/WhatsApp Image 2026-12-01 at 14.15.21.jpeg";
import img11 from "../images/WhatsApp Image 2026-12-01 at 14.15.23.jpeg";
import img12 from "../images/WhatsApp Image 2026-12-01 at 14.15.24 (1).jpeg";
import img13 from "../images/WhatsApp Image 2026-12-01 at 14.15.24 (2).jpeg";
import img14 from "../images/WhatsApp Image 2026-12-01 at 14.15.24.jpeg";
import img15 from "../images/WhatsApp Image 2026-12-01 at 14.15.24 (3).jpeg";

const CATEGORIES = ["All", "Headboards", "Beds", "Lounge Furniture", "Accessories"];

const PRODUCTS = [
  { id: 1, name: "Signature Cloud Bed", category: "Beds", price: 8499, oldPrice: 9999, image: img1, tag: "Sale", isNew: false },
  { id: 2, name: "Olive Velvet Headboard", category: "Headboards", price: 2899, image: img2, tag: null, isNew: true },
  { id: 3, name: "Charcoal Lounge Chair", category: "Lounge Furniture", price: 3199, image: img3, tag: null, isNew: false },
  { id: 4, name: "Alabaster Bedside Table", category: "Accessories", price: 1299, image: img4, tag: null, isNew: false },
  { id: 5, name: "Linen Wingback Chair", category: "Lounge Furniture", price: 4599, image: img5, tag: "Sale", isNew: false },
  { id: 6, name: "Tufted Panel Headboard", category: "Headboards", price: 3499, image: img6, tag: null, isNew: false },
  { id: 7, name: "Modern Platform Bed", category: "Beds", price: 7299, image: img7, tag: null, isNew: true },
  { id: 8, name: "Curved Accent Chair", category: "Lounge Furniture", price: 3899, image: img8, tag: null, isNew: false },
  { id: 9, name: "Minimalist Nightstand", category: "Accessories", price: 1499, image: img9, tag: null, isNew: false },
  { id: 10, name: "Classic Wooden Bedframe", category: "Beds", price: 5899, image: img10, tag: null, isNew: false },
  { id: 11, name: "Soft Linen Ottoman", category: "Accessories", price: 1899, image: img11, tag: "Sale", isNew: false },
  { id: 12, name: "Velvet Statement Headboard", category: "Headboards", price: 3999, image: img12, tag: null, isNew: true },
  { id: 13, name: "Reading Armchair", category: "Lounge Furniture", price: 4299, image: img13, tag: null, isNew: false },
  { id: 14, name: "Oak Bedside Drawer", category: "Accessories", price: 1699, image: img14, tag: null, isNew: false },
  { id: 15, name: "Luxury Upholstered Bed", category: "Beds", price: 9499, image: img15, tag: null, isNew: false },
];

export default function HomePage() {
  const cartContext = typeof useCart === "function" ? useCart() : null;
  const addToCart = cartContext?.addToCart;
  const openCart = cartContext?.openCart;

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 4);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, 8);

  const handleAddProduct = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    if (addToCart) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
    }
    if (openCart) {
      openCart();
    }
  };

  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const gridContainerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const gridItemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="bg-[#F8F6F2] font-sans text-[#1E1E1C]">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#1E1E1C]">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2000&auto=format&fit=crop"
            alt="Lokife Premium Bedroom Furniture"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1C]/80 via-[#1E1E1C]/50 to-[#1E1E1C]/90" />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center pt-32 pb-16">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl flex flex-col items-center"
          >
            <motion.div
              variants={heroItemVariants}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-8 bg-[#D4A359]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#D4A359] font-medium">
                Style Comfort Quality
              </span>
              <span className="h-[1px] w-8 bg-[#D4A359]" />
            </motion.div>

            <motion.h1
              variants={heroItemVariants}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
            >
              Furniture that feels <br className="hidden md:block" />
              like{" "}
              <span className="text-[#D4A359] italic font-light">home.</span>
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="text-lg md:text-xl text-[#F8F6F2]/80 mb-10 max-w-xl font-light"
            >
              Premium headboards, beds, and lounge pieces - thoughtfully designed
              for your space and delivered with care across South Africa.
            </motion.p>

            <motion.div
              variants={heroItemVariants}
              className="flex items-center justify-center w-full"
            >
              <a
                href="#shop"
                className="group flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-[#6E7F29] text-white text-sm font-medium hover:bg-[#5c6b22] transition-all duration-300 hover:shadow-[0_0_20px_rgba(110,127,41,0.4)]"
              >
                Shop the Collection
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8F6F2] to-transparent z-10 pointer-events-none" />
      </section>

      {/* 2. SHOP COLLECTION SECTION */}
      <section id="shop" className="pt-24 pb-24 bg-[#F8F6F2] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-4"
            >
              <span className="h-[1px] w-12 bg-[#D4A359]" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A359] font-semibold">
                The Collection
              </span>
              <span className="h-[1px] w-12 bg-[#D4A359]" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-[#1E1E1C] mb-4 font-light"
            >
              Shop Our Furniture
            </motion.h2>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowAll(false);
                  }}
                  className={`px-5 py-2 rounded-full text-[11px] font-medium tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#1E1E1C] text-white"
                      : "bg-transparent text-[#1E1E1C]/50 hover:text-[#1E1E1C] hover:bg-[#1E1E1C]/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowAll(false);
                }}
                className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white border border-[#1E1E1C]/5 focus:outline-none focus:border-[#D4A359] text-sm text-[#1E1E1C] placeholder-[#1E1E1C]/30 transition-colors shadow-sm"
              />
              <Search
                size={14}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1E1E1C]/30"
              />
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#1E1E1C]/40 mb-4 font-light">
                No products found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="text-[#6E7F29] text-sm font-medium hover:underline underline-offset-4 cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <motion.div
                layout
                variants={gridContainerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
              >
                <AnimatePresence>
                  {displayedProducts.map((product) => (
                    <motion.div
                      layout
                      key={product.id}
                      variants={gridItemVariants}
                      initial="hidden"
                      animate="show"
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="group cursor-pointer flex flex-col"
                    >
                      <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#EFECE6] mb-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />

                        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                          {product.tag === "Sale" && (
                            <span className="bg-[#1E1E1C] text-white text-[8px] uppercase font-bold tracking-widest px-2 py-1 rounded-sm">
                              Sale
                            </span>
                          )}
                          {product.isNew && (
                            <span className="bg-white/90 backdrop-blur-md text-[#1E1E1C] text-[8px] uppercase font-bold tracking-widest px-2 py-1 rounded-sm">
                              New
                            </span>
                          )}
                        </div>

                        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2 px-3 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                          <button
                            type="button"
                            onClick={(e) => handleAddProduct(e, product)}
                            className="px-4 py-2 rounded-full bg-[#6E7F29] text-white text-[10px] font-semibold uppercase tracking-wider hover:bg-[#5c6b22] transition-colors duration-300 shadow-lg inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingBag size={12} />
                            Add to Cart
                          </button>
                          <Link
                            to={`/product/${product.id}`}
                            className="px-4 py-2 rounded-full bg-white/95 backdrop-blur-md text-[#1E1E1C] text-[10px] font-semibold uppercase tracking-wider hover:bg-[#1E1E1C] hover:text-white transition-colors duration-300 shadow-lg"
                          >
                            View
                          </Link>
                        </div>
                      </div>

                      <div className="flex flex-col flex-1">
                        <p className="text-[9px] uppercase tracking-[0.15em] text-[#1E1E1C]/40 mb-1">
                          {product.category}
                        </p>
                        <Link to={`/product/${product.id}`} className="mt-auto">
                          <h3 className="font-serif text-base text-[#1E1E1C] group-hover:text-[#6E7F29] transition-colors leading-snug mb-1">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-[#1E1E1C] text-xs">
                            R{product.price.toLocaleString()}
                          </p>
                          {product.oldPrice && (
                            <p className="text-[10px] text-[#1E1E1C]/40 line-through">
                              R{product.oldPrice.toLocaleString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredProducts.length > 8 && (
                <div className="flex justify-center mt-16">
                  <button
                    type="button"
                    onClick={() => setShowAll(!showAll)}
                    className="group flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#1E1E1C]/15 text-[#1E1E1C] text-xs font-semibold uppercase tracking-widest hover:border-[#1E1E1C] hover:bg-[#1E1E1C] hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    {showAll ? (
                      <>
                        Show Less{" "}
                        <Minus
                          size={14}
                          className="group-hover:-translate-y-0.5 transition-transform"
                        />
                      </>
                    ) : (
                      <>
                        View More{" "}
                        <Plus
                          size={14}
                          className="group-hover:translate-y-0.5 transition-transform"
                        />
                      </>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* 3. SPECIAL OFFERS SECTION */}
      <section
        id="special-offers"
        className="pt-12 pb-28 bg-[#F8F6F2] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#EFECE6] rounded-full blur-[100px] opacity-60 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#D4A359]/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] uppercase tracking-[0.4em] text-[#6E7F29] font-semibold mb-2"
            >
              Limited Time
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl md:text-4xl text-[#1E1E1C] font-light"
            >
              The Calm Collection
            </motion.h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-5/12 relative z-10"
            >
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-[0_15px_40px_rgba(30,30,28,0.08)]">
                <img
                  src={img4}
                  alt="Calm Collection"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-5 -right-5 bg-white px-5 py-3 rounded-2xl shadow-xl border border-[#1E1E1C]/5 flex flex-col items-center">
                <span className="font-serif text-xl text-[#1E1E1C]">20%</span>
                <span className="text-[9px] uppercase tracking-widest text-[#1E1E1C]/50 mt-0.5">
                  Off all beds
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="w-full lg:w-7/12 lg:-ml-10 relative z-20"
            >
              <div className="bg-[#F8F6F2]/95 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] border border-white shadow-[0_10px_30px_rgba(30,30,28,0.04)]">
                <h3 className="font-serif text-2xl md:text-3xl text-[#1E1E1C] leading-[1.2] mb-3">
                  Timeless pieces for <br />
                  <span className="italic text-[#6E7F29] font-light">
                    slow living.
                  </span>
                </h3>

                <p className="text-[#1E1E1C]/60 text-sm font-light leading-relaxed mb-6 max-w-md">
                  Bring a sense of calm to your bedroom with our thoughtfully
                  curated pieces. Soft textures, warm tones, and effortless
                  design.
                </p>

                <div className="flex items-center gap-6 mb-6 py-4 border-y border-[#1E1E1C]/5">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#1E1E1C]/40">
                    Ends in
                  </span>
                  <div className="flex gap-4 text-[#1E1E1C]">
                    {Object.entries(timeLeft).map(([unit, value]) => (
                      <div key={unit} className="flex items-baseline gap-1">
                        <span className="text-lg font-serif">
                          {value.toString().padStart(2, "0")}
                        </span>
                        <span className="text-[10px] uppercase text-[#1E1E1C]/40">
                          {unit.charAt(0)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-5">
                  <a
                    href="#shop"
                    onClick={() => {
                      setActiveCategory("Beds");
                      setShowAll(true);
                    }}
                    className="group flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1E1E1C] text-white text-xs font-medium tracking-wide hover:bg-[#6E7F29] transition-all duration-300"
                  >
                    Shop the Sale
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>

                  <span className="text-xs text-[#1E1E1C]/40 font-medium">
                    Use code: <span className="text-[#1E1E1C]">CALM20</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}