import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Send,
} from "lucide-react";
import whatsappIcon from "../images/whatsappicon.png";

const CALM_EASE = [0.22, 1, 0.36, 1];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-[#F8F6F2] text-[#161614] min-h-screen selection:bg-[#6E7F29] selection:text-white">
      {/* Main Contact Section */}
      <section className="pt-14 pb-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Editorial Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: CALM_EASE }}
            className="lg:col-span-7 bg-white rounded-[2rem] p-8 sm:p-12 border border-[#161614]/[0.06] shadow-[0_20px_60px_rgba(22,22,20,0.04)]"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-7 bg-[#6E7F29]" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#6E7F29] font-medium">
                Correspondence
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#161614] tracking-tight mb-3">
              Send us a <span className="italic font-light text-[#6E7F29]">note.</span>
            </h2>
            <p className="text-[#161614]/60 mb-9 font-light leading-relaxed max-w-xl">
              Whether you have a question about a piece, need help with an order, or want to discuss custom upholstery, our team is happy to assist.
            </p>

            <AnimatePresence mode="wait">
              {isSent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, ease: CALM_EASE }}
                  className="py-10 px-6 rounded-2xl bg-[#F8F6F2] border border-[#6E7F29]/20 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#6E7F29]/15 text-[#6E7F29] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={22} />
                  </div>
                  <h3 className="font-serif text-2xl text-[#161614] mb-2">
                    Message Received
                  </h3>
                  <p className="text-sm text-[#161614]/60 font-light max-w-md mx-auto mb-6">
                    Thank you for reaching out. We will reply to your inquiry during showroom hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSent(false)}
                    className="text-xs uppercase tracking-[0.2em] font-medium text-[#6E7F29] hover:text-[#161614] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.22em] text-[#161614]/50 mb-2.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F6F2]/70 border border-[#161614]/10 rounded-xl focus:outline-none focus:bg-white focus:border-[#6E7F29] text-sm text-[#161614] placeholder-[#161614]/30 transition-all duration-300"
                        placeholder="Jane Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.22em] text-[#161614]/50 mb-2.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F6F2]/70 border border-[#161614]/10 rounded-xl focus:outline-none focus:bg-white focus:border-[#6E7F29] text-sm text-[#161614] placeholder-[#161614]/30 transition-all duration-300"
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.22em] text-[#161614]/50 mb-2.5">
                      Message
                    </label>
                    <textarea
                      required
                      rows="5"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3.5 bg-[#F8F6F2]/70 border border-[#161614]/10 rounded-xl focus:outline-none focus:bg-white focus:border-[#6E7F29] text-sm text-[#161614] placeholder-[#161614]/30 transition-all duration-300 resize-none"
                      placeholder="Tell us about the piece, room, or inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="group relative w-full py-4 px-8 rounded-full bg-[#161614] text-[#F8F6F2] text-sm font-medium tracking-wide overflow-hidden transition-transform duration-300 hover:scale-[1.01] cursor-pointer"
                  >
                    <span className="absolute inset-0 bg-[#6E7F29] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                    <span className="relative z-10 inline-flex items-center justify-center gap-2">
                      <span>Send Message</span>
                      <Send
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Showroom Ledger & WhatsApp Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: CALM_EASE }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div className="bg-white rounded-[2rem] p-8 sm:p-10 border border-[#161614]/[0.06] shadow-[0_20px_60px_rgba(22,22,20,0.04)]">
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4A359] font-medium block mb-2">
                Atelier & Showroom
              </span>
              <h2 className="font-serif text-3xl text-[#161614] tracking-tight mb-8">
                Visit in person
              </h2>

              <div className="divide-y divide-[#161614]/10">
                {/* Address */}
                <div className="flex items-start gap-4 pb-6">
                  <div className="w-10 h-10 rounded-full bg-[#F8F6F2] border border-[#161614]/10 flex items-center justify-center shrink-0">
                    <MapPin size={17} className="text-[#6E7F29]" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.18em] text-[#161614]/45 mb-1">
                      Showroom Address
                    </h4>
                    <p className="font-serif text-lg text-[#161614]">
                      143 Transvaal Road
                    </p>
                    <p className="text-sm text-[#161614]/60 font-light">
                      South Africa
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 py-6">
                  <div className="w-10 h-10 rounded-full bg-[#F8F6F2] border border-[#161614]/10 flex items-center justify-center shrink-0">
                    <Phone size={17} className="text-[#6E7F29]" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.18em] text-[#161614]/45 mb-1">
                      Phone & WhatsApp
                    </h4>
                    <p className="text-sm text-[#161614] font-medium">
                      063 572 5936
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 py-6">
                  <div className="w-10 h-10 rounded-full bg-[#F8F6F2] border border-[#161614]/10 flex items-center justify-center shrink-0">
                    <Mail size={17} className="text-[#6E7F29]" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.18em] text-[#161614]/45 mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:hello@lokife.co.za"
                      className="text-sm text-[#161614] hover:text-[#6E7F29] transition-colors"
                    >
                      hello@lokife.co.za
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 pt-6">
                  <div className="w-10 h-10 rounded-full bg-[#F8F6F2] border border-[#161614]/10 flex items-center justify-center shrink-0">
                    <Clock size={17} className="text-[#6E7F29]" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.18em] text-[#161614]/45 mb-1">
                      Operating Hours
                    </h4>
                    <p className="text-sm text-[#161614]/70 font-light leading-relaxed">
                      Mon – Fri: 9:00 – 17:00
                      <br />
                      Sat: 9:00 – 14:00
                      <br />
                      Sun: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Concierge Card */}
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.35, ease: CALM_EASE }}
              className="p-7 bg-[#161614] text-[#F8F6F2] rounded-[1.75rem] border border-white/10 shadow-[0_18px_45px_rgba(22,22,20,0.12)]"
            >
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4A359] block mb-2">
                Direct Line
              </span>
              <h4 className="font-serif text-2xl mb-2">Need a quick answer?</h4>
              <p className="text-sm text-[#F8F6F2]/65 mb-5 font-light leading-relaxed">
                Message us directly on WhatsApp for availability, sizing, or delivery updates.
              </p>
              <a
                href="https://wa.me/27635725936"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#6E7F29] text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#D4A359] hover:text-[#161614] transition-colors duration-300"
              >
                <img
                  src={whatsappIcon}
                  alt="WhatsApp"
                  className="w-4 h-4 object-contain"
                />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight size={14} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <div className="h-[380px] w-full bg-[#EFECE6] rounded-[2rem] border border-[#161614]/10 relative overflow-hidden">
          {/* Placeholder for Google Map - Replace with iframe when ready */}
          <div className="absolute inset-0 flex items-center justify-center flex-col text-center px-6 text-[#161614]/45">
            <div className="w-12 h-12 rounded-full bg-white/80 border border-[#161614]/10 flex items-center justify-center mb-3">
              <MapPin size={22} className="text-[#6E7F29]" />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.24em]">
              Google Map Embed Here
            </p>
            <p className="font-serif text-lg text-[#161614]/70 mt-1">
              143 Transvaal Road
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}