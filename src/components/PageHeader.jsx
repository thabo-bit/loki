import { motion } from "framer-motion";

export default function PageHeader({ title, subtitle, image, highlightWord }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative w-full pt-40 pb-28 flex items-center justify-center overflow-hidden bg-[#1E1E1C]">
      {/* Background Image with subtle zoom */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-center opacity-40"
        />
        {/* Gradients to blend into the dark background and the page body */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1C] via-[#1E1E1C]/80 to-[#1E1E1C]" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8F6F2] to-transparent z-10" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 w-full flex flex-col items-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6"
          >
            {title} {highlightWord && <span className="text-[#D4A359] italic font-light">{highlightWord}</span>}
          </motion.h1>

          {subtitle && (
            <motion.p
              variants={itemVariants}
              className="text-[#F8F6F2]/60 text-lg max-w-xl font-light leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}