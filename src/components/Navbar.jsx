import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/items" },
  { name: "Special Offers", path: "/special-offers" },
  { name: "Custom Order", path: "/customization" },
  { name: "Track Order", path: "/track-order" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const { openCart, cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="absolute top-6 left-0 right-0 z-50 px-4 w-full flex justify-center transition-all duration-500 pointer-events-none">
        <header
          className={`pointer-events-auto w-full max-w-4xl transition-all duration-500 rounded-full ${
            scrolled
              ? "bg-[#1E1E1C]/90 backdrop-blur-xl shadow-2xl shadow-[#6E7F29]/20 border border-white/10"
              : "bg-[#1E1E1C]/80 backdrop-blur-lg border border-white/10 shadow-xl"
          }`}
        >
          <nav className="px-4 sm:px-6 h-14 lg:h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group pl-2">
              <Sparkles
                size={20}
                className="text-[#D4A359] group-hover:text-white transition-colors"
              />
              <span className="font-serif text-lg lg:text-xl font-semibold text-white tracking-wide">
                LOKIFE
              </span>
            </Link>

            <ul className="hidden lg:flex items-center gap-1 bg-white/5 rounded-full px-2 py-1">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className={`flex items-center gap-1 px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 ${
                        isActive
                          ? "text-white bg-white/15"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2 pr-1">
              <button
                type="button"
                onClick={openCart}
                aria-label="Open cart"
                className="relative flex w-10 h-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-[#B84A14] text-white text-[10px] font-bold"
                    >
                      {cartCount > 99 ? "99+" : cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Toggle menu"
                className="lg:hidden flex w-10 h-10 items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {mobileOpen ? (
                  <X size={24} strokeWidth={1.5} />
                ) : (
                  <Menu size={24} strokeWidth={1.5} />
                )}
              </button>
            </div>
          </nav>
        </header>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-sm bg-[#1E1E1C] text-white shadow-2xl lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
                <span className="font-serif text-lg font-semibold">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={22} strokeWidth={1.5} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-6">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <li key={link.name}>
                        <Link
                          to={link.path}
                          onClick={() => setMobileOpen(false)}
                          className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                            isActive
                              ? "text-white bg-white/10"
                              : "text-white/70 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          {link.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="px-6 py-5 border-t border-white/10 space-y-3">
                <a
                  href="https://wa.me/27635725936"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#6E7F29] text-white text-sm font-medium hover:bg-[#5c6b22] transition-colors"
                >
                  <MessageCircle size={18} />
                  WhatsApp Us
                </a>
                <a
                  href="tel:0635725936"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  <Phone size={18} />
                  063 572 5936
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}