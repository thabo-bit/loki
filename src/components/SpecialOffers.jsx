import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Import your local image
import specialImg from "../images/WhatsApp Image 2026-12-01 at 14.15.19 (1).jpeg";

export default function SpecialOffers() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 4); // 4 days from now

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

  return (
    /* FURTHER REDUCED SPACE: pt-8 pb-16 */
    <section className="pt-8 pb-16 bg-[#F8F6F2] relative overflow-hidden">
      
      {/* Soft, calm background shapes */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#EFECE6] rounded-full blur-[100px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#D4A359]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header - Tighter margin (mb-8) */}
        <div className="text-center mb-8">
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

        {/* Asymmetrical Layout - Tighter gap */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
          
          {/* Left: Floating Image Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-5/12 relative z-10"
          >
            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-[0_15px_40px_rgba(30,30,28,0.08)]">
              <img
                src={specialImg}
                alt="Calm Collection"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Elegant floating tag */}
            <div className="absolute -bottom-5 -right-5 bg-white px-5 py-3 rounded-2xl shadow-xl border border-[#1E1E1C]/5 flex flex-col items-center">
              <span className="font-serif text-xl text-[#1E1E1C]">20%</span>
              <span className="text-[9px] uppercase tracking-widest text-[#1E1E1C]/50 mt-0.5">Off all beds</span>
            </div>
          </motion.div>

          {/* Right: Details Box (Overlapping) */}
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
                <span className="italic text-[#6E7F29] font-light">slow living.</span>
              </h3>
              
              <p className="text-[#1E1E1C]/60 text-sm font-light leading-relaxed mb-6 max-w-md">
                Bring a sense of calm to your bedroom with our thoughtfully curated pieces. Soft textures, warm tones, and effortless design.
              </p>

              {/* Calm, inline Countdown */}
              <div className="flex items-center gap-6 mb-6 py-4 border-y border-[#1E1E1C]/5">
                <span className="text-xs uppercase tracking-[0.2em] text-[#1E1E1C]/40">Ends in</span>
                <div className="flex gap-4 text-[#1E1E1C]">
                  {Object.entries(timeLeft).map(([unit, value]) => (
                    <div key={unit} className="flex items-baseline gap-1">
                      <span className="text-lg font-serif">{value.toString().padStart(2, "0")}</span>
                      <span className="text-[10px] uppercase text-[#1E1E1C]/40">{unit.charAt(0)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-5">
                <Link
                  to="/shop"
                  className="group flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1E1E1C] text-white text-xs font-medium tracking-wide hover:bg-[#6E7F29] transition-all duration-300"
                >
                  Shop the Sale
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <span className="text-xs text-[#1E1E1C]/40 font-medium">
                  Use code: <span className="text-[#1E1E1C]">CALM20</span>
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}