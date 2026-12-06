// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Search, Plus, Minus } from "lucide-react";
// import { Link } from "react-router-dom";

// // Import your local images
// import img1 from "../images/Gemini_Generated_Image_xh4dfxxh4dfxxh4d.jpg";
// import img2 from "../images/WhatsApp Image 2026-12-01 at 14.15.11.jpeg";
// import img3 from "../images/WhatsApp Image 2026-12-01 at 14.15.15.jpeg";
// import img4 from "../images/WhatsApp Image 2026-12-01 at 14.15.19 (1).jpeg";
// import img5 from "../images/WhatsApp Image 2026-12-01 at 14.15.20 (1).jpeg";
// import img6 from "../images/WhatsApp Image 2026-12-01 at 14.15.20.jpeg";
// import img7 from "../images/WhatsApp Image 2026-12-01 at 14.15.19.jpeg";
// import img8 from "../images/WhatsApp Image 2026-12-01 at 14.15.21 (1).jpeg";
// import img9 from "../images/WhatsApp Image 2026-12-01 at 14.15.21 (2).jpeg";
// import img10 from "../images/WhatsApp Image 2026-12-01 at 14.15.21.jpeg";
// import img11 from "../images/WhatsApp Image 2026-12-01 at 14.15.23.jpeg";
// import img12 from "../images/WhatsApp Image 2026-12-01 at 14.15.24 (1).jpeg";
// import img13 from "../images/WhatsApp Image 2026-12-01 at 14.15.24 (2).jpeg";
// import img14 from "../images/WhatsApp Image 2026-12-01 at 14.15.24.jpeg";
// import img15 from "../images/WhatsApp Image 2026-12-01 at 14.15.24 (3).jpeg";

// const CATEGORIES = ["All", "Headboards", "Beds", "Lounge Furniture", "Accessories"];

// const PRODUCTS = [
//   { id: 1, name: "Signature Cloud Bed", category: "Beds", price: 8499, oldPrice: 9999, image: img1, tag: "Sale", isNew: false },
//   { id: 2, name: "Olive Velvet Headboard", category: "Headboards", price: 2899, image: img2, tag: null, isNew: true },
//   { id: 3, name: "Charcoal Lounge Chair", category: "Lounge Furniture", price: 3199, image: img3, tag: null, isNew: false },
//   { id: 4, name: "Alabaster Bedside Table", category: "Accessories", price: 1299, image: img4, tag: null, isNew: false },
//   { id: 5, name: "Linen Wingback Chair", category: "Lounge Furniture", price: 4599, image: img5, tag: "Sale", isNew: false },
//   { id: 6, name: "Tufted Panel Headboard", category: "Headboards", price: 3499, image: img6, tag: null, isNew: false },
//   { id: 7, name: "Modern Platform Bed", category: "Beds", price: 7299, image: img7, tag: null, isNew: true },
//   { id: 8, name: "Curved Accent Chair", category: "Lounge Furniture", price: 3899, image: img8, tag: null, isNew: false },
//   { id: 9, name: "Minimalist Nightstand", category: "Accessories", price: 1499, image: img9, tag: null, isNew: false },
//   { id: 10, name: "Classic Wooden Bedframe", category: "Beds", price: 5899, image: img10, tag: null, isNew: false },
//   { id: 11, name: "Soft Linen Ottoman", category: "Accessories", price: 1899, image: img11, tag: "Sale", isNew: false },
//   { id: 12, name: "Velvet Statement Headboard", category: "Headboards", price: 3999, image: img12, tag: null, isNew: true },
//   { id: 13, name: "Reading Armchair", category: "Lounge Furniture", price: 4299, image: img13, tag: null, isNew: false },
//   { id: 14, name: "Oak Bedside Drawer", category: "Accessories", price: 1699, image: img14, tag: null, isNew: false },
//   { id: 15, name: "Luxury Upholstered Bed", category: "Beds", price: 9499, image: img15, tag: null, isNew: false },
// ];

// export default function ShopPage() {
//   const [activeCategory, setActiveCategory] = useState("All");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [showAll, setShowAll] = useState(false); // State to handle View More

//   const filteredProducts = PRODUCTS.filter((product) => {
//     const matchesCategory = activeCategory === "All" || product.category === activeCategory;
//     const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   // Slice to 8 products if "showAll" is false
//   const displayedProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: { opacity: 1, transition: { staggerChildren: 0.05 } }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 15 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
//   };

//   return (
//     <div id="shop" className="pt-24 pb-32 bg-[#F8F6F2] scroll-mt-32 font-sans">
//       <div className="max-w-7xl mx-auto px-6">
        
//         {/* Calm Page Header */}
//         <div className="flex flex-col items-center text-center mb-16">
//           <motion.div 
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="flex items-center gap-4 mb-4"
//           >
//             <span className="h-[1px] w-12 bg-[#D4A359]"></span>
//             <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4A359] font-semibold">
//               The Collection
//             </span>
//             <span className="h-[1px] w-12 bg-[#D4A359]"></span>
//           </motion.div>
//           <motion.h1 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 }}
//             className="font-serif text-4xl md:text-5xl text-[#1E1E1C] mb-4 font-light"
//           >
//             Shop Our Furniture
//           </motion.h1>
//         </div>

//         {/* Filters & Search Bar */}
//         <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12">
//           {/* Categories */}
//           <div className="flex flex-wrap items-center justify-center gap-2">
//             {CATEGORIES.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => {
//                   setActiveCategory(cat);
//                   setShowAll(false); // Reset view more when changing category
//                 }}
//                 className={`px-5 py-2 rounded-full text-[11px] font-medium tracking-wide uppercase transition-all duration-300 ${
//                   activeCategory === cat
//                     ? "bg-[#1E1E1C] text-white"
//                     : "bg-transparent text-[#1E1E1C]/50 hover:text-[#1E1E1C] hover:bg-[#1E1E1C]/5"
//                 }`}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>

//           {/* Search */}
//           <div className="relative w-full lg:w-64">
//             <input
//               type="text"
//               placeholder="Search..."
//               value={searchQuery}
//               onChange={(e) => {
//                 setSearchQuery(e.target.value);
//                 setShowAll(false); // Reset view more when searching
//               }}
//               className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white border border-[#1E1E1C]/5 focus:outline-none focus:border-[#D4A359] text-sm text-[#1E1E1C] placeholder-[#1E1E1C]/30 transition-colors shadow-sm"
//             />
//             <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1E1E1C]/30" />
//           </div>
//         </div>

//         {/* Product Grid - Now 4 columns */}
//         {filteredProducts.length === 0 ? (
//           <div className="text-center py-20">
//             <p className="text-[#1E1E1C]/40 mb-4 font-light">No products found.</p>
//             <button 
//               onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
//               className="text-[#6E7F29] text-sm font-medium hover:underline underline-offset-4"
//             >
//               Clear filters
//             </button>
//           </div>
//         ) : (
//           <>
//             <motion.div 
//               layout
//               variants={containerVariants}
//               initial="hidden"
//               animate="show"
//               className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
//             >
//               <AnimatePresence>
//                 {displayedProducts.map((product) => (
//                   <motion.div 
//                     layout
//                     key={product.id} 
//                     variants={itemVariants} 
//                     initial="hidden"
//                     animate="show"
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     className="group cursor-pointer flex flex-col"
//                   >
//                     {/* Smaller Image Container */}
//                     <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#EFECE6] mb-4">
//                       <img
//                         src={product.image}
//                         alt={product.name}
//                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
//                       />
                      
//                       {/* Badges */}
//                       <div className="absolute top-3 left-3 flex flex-col gap-1.5">
//                         {product.tag === "Sale" && (
//                           <span className="bg-[#1E1E1C] text-white text-[8px] uppercase font-bold tracking-widest px-2 py-1 rounded-sm">
//                             Sale
//                           </span>
//                         )}
//                         {product.isNew && (
//                           <span className="bg-white/90 backdrop-blur-md text-[#1E1E1C] text-[8px] uppercase font-bold tracking-widest px-2 py-1 rounded-sm">
//                             New
//                           </span>
//                         )}
//                       </div>

//                       {/* Refined Quick View Button */}
//                       <div className="absolute inset-x-0 bottom-4 flex justify-center translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
//                         <button className="px-5 py-2 rounded-full bg-white/95 backdrop-blur-md text-[#1E1E1C] text-[10px] font-semibold uppercase tracking-wider hover:bg-[#6E7F29] hover:text-white transition-colors duration-300 shadow-lg">
//                           Quick View
//                         </button>
//                       </div>
//                     </div>

//                     {/* Product Details */}
//                     <div className="flex flex-col flex-1">
//                       <p className="text-[9px] uppercase tracking-[0.15em] text-[#1E1E1C]/40 mb-1">
//                         {product.category}
//                       </p>
//                       <Link to={`/product/${product.id}`} className="mt-auto">
//                         <h3 className="font-serif text-base text-[#1E1E1C] group-hover:text-[#6E7F29] transition-colors leading-snug mb-1">
//                           {product.name}
//                         </h3>
//                       </Link>
//                       <div className="flex items-center gap-2">
//                         <p className="font-medium text-[#1E1E1C] text-xs">
//                           R{product.price.toLocaleString()}
//                         </p>
//                         {product.oldPrice && (
//                           <p className="text-[10px] text-[#1E1E1C]/40 line-through">
//                             R{product.oldPrice.toLocaleString()}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </AnimatePresence>
//             </motion.div>

//             {/* View More Button */}
//             {filteredProducts.length > 8 && (
//               <div className="flex justify-center mt-16">
//                 <button
//                   onClick={() => setShowAll(!showAll)}
//                   className="group flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#1E1E1C]/15 text-[#1E1E1C] text-xs font-semibold uppercase tracking-widest hover:border-[#1E1E1C] hover:bg-[#1E1E1C] hover:text-white transition-all duration-300"
//                 >
//                   {showAll ? (
//                     <>
//                       Show Less <Minus size={14} className="group-hover:-translate-y-0.5 transition-transform" />
//                     </>
//                   ) : (
//                     <>
//                       View More <Plus size={14} className="group-hover:translate-y-0.5 transition-transform" />
//                     </>
//                   )}
//                 </button>
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// }