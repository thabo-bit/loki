// import { motion } from "framer-motion";
// import { ArrowRight } from "lucide-react";

// export default function Hero() {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.3,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
//     },
//   };

//   return (
//     /* Changed to relative, and used h-screen so it takes up exactly 100vh */
//     <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#1E1E1C]">
      
//       {/* Background Image */}
//       <motion.div
//         initial={{ scale: 1.1, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 2, ease: "easeOut" }}
//         className="absolute inset-0 z-0"
//       >
//         <img
//           src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2000&auto=format&fit=crop"
//           alt="Lokife Premium Bedroom Furniture"
//           className="w-full h-full object-cover object-center"
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1C]/80 via-[#1E1E1C]/50 to-[#1E1E1C]/90" />
//       </motion.div>

//       {/* Main Content */}
//       <div className="relative z-20 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center pt-32 pb-16">
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="max-w-3xl flex flex-col items-center"
//         >
//           <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
//             <span className="h-[1px] w-8 bg-[#D4A359]"></span>
//             <span className="text-xs uppercase tracking-[0.3em] text-[#D4A359] font-medium">
//               Style • Comfort • Quality
//             </span>
//             <span className="h-[1px] w-8 bg-[#D4A359]"></span>
//           </motion.div>

//           <motion.h1
//             variants={itemVariants}
//             className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
//           >
//             Furniture that feels <br className="hidden md:block" />
//             like <span className="text-[#D4A359] italic font-light">home.</span>
//           </motion.h1>

//           <motion.p
//             variants={itemVariants}
//             className="text-lg md:text-xl text-[#F8F6F2]/80 mb-10 max-w-xl font-light"
//           >
//             Premium headboards, beds, and lounge pieces — thoughtfully designed for
//             your space and delivered with care across South Africa.
//           </motion.p>

//           <motion.div
//             variants={itemVariants}
//             className="flex items-center justify-center w-full"
//           >
//             <a
//               href="#shop"
//               className="group flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-[#6E7F29] text-white text-sm font-medium hover:bg-[#5c6b22] transition-all duration-300 hover:shadow-[0_0_20px_rgba(110,127,41,0.4)]"
//             >
//               Shop the Collection
//               <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
//             </a>
//           </motion.div>
//         </motion.div>
//       </div>
      
//       {/* Bottom Fade to blend perfectly into the Alabaster background */}
//       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8F6F2] to-transparent z-10 pointer-events-none" />
//     </section>
//   );
// }