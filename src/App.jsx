import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { CartProvider, useCart } from "./context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import HomePage from "./pages/Homepage";
import PaymentPage from "./pages/PaymentPage";
import Footer from "./components/Footer";
import OrderTracker from "./components/OrderTracker";
import Items from "./pages/Items";
import Customization from "./pages/Customization"; // <-- Import Customization Page
import PageHeader from "./components/PageHeader";

// --- 1. PAGE LOADER ---
function PageLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#F8F6F2]"
    >
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-12 h-12 border-4 border-[#1E1E1C]/10 border-t-[#6E7F29] rounded-full"
        />
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.2 }}
          className="font-serif text-[#1E1E1C] text-lg tracking-widest uppercase"
        >
          Lokife
        </motion.p>
      </div>
    </motion.div>
  );
}

// --- 2. TITLE TRACKER ---
function TitleTracker() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Lokife | Style • Comfort • Quality",
      "/items": "Lokife | Shop Collection",
      "/customization": "Lokife | Bespoke Design",
      "/track-order": "Lokife | Track Your Order",
      "/contact": "Lokife | Contact Us",
      "/checkout": "Lokife | Secure Checkout",
    };
    document.title = titles[location.pathname] || "Lokife Furniture Outlets";
  }, [location]);

  return null;
}

// --- PAGES ---

// Contact Page
function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-[#F8F6F2] min-h-screen">
      <PageHeader 
        title="Get in" 
        highlightWord="touch." 
        subtitle="Questions about custom sizing, delivery across South Africa, or an existing order? Send us a note."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
      />

      <div className="max-w-2xl mx-auto px-6 pb-20 -mt-16 relative z-20">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#1E1E1C]/10 shadow-[0_14px_45px_rgba(30,30,28,0.05)]">
          
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4A359] font-semibold">
              Send a Message
            </span>
          </div>

          {sent ? (
            <div className="p-8 rounded-2xl bg-[#F8F6F2] border border-[#6E7F29]/30 text-center">
              <p className="font-serif text-2xl text-[#1E1E1C] mb-3">
                Message Received
              </p>
              <p className="text-sm text-[#1E1E1C]/65 mb-6">
                Thank you, {formData.name || "there"}. Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setFormData({ name: "", email: "", message: "" });
                }}
                className="px-8 py-3 rounded-full bg-[#1E1E1C] text-white text-xs font-medium hover:bg-[#6E7F29] transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#1E1E1C]/50 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F8F6F2] border border-[#1E1E1C]/12 focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#1E1E1C]/50 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F8F6F2] border border-[#1E1E1C]/12 focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#1E1E1C]/50 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help?"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#F8F6F2] border border-[#1E1E1C]/12 focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-[#1E1E1C] hover:bg-[#6E7F29] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// Checkout Page
function CheckoutRoute() {
  const { cartItems } = useCart();

  const mappedItems =
    cartItems && cartItems.length > 0
      ? cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          qty: item.quantity ?? item.qty ?? 1,
          price: item.price,
        }))
      : undefined;

  return <PaymentPage items={mappedItems} />;
}

// --- APP CONTENT ---
function AppContent() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#F8F6F2] font-sans text-[#1E1E1C] flex flex-col">
      <TitleTracker />

      <AnimatePresence mode="wait">
        {isLoading && <PageLoader key="loader" />}
      </AnimatePresence>

      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          <Route path="/items" element={<Items />} />
          
          {/* Added Customization Route */}
          <Route path="/customization" element={<Customization />} />
          
          <Route path="/checkout" element={<CheckoutRoute />} />
          
          <Route path="/track-order" element={<OrderTracker />} />
          
          <Route path="/contact" element={<ContactPage />} />
          
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <CartDrawer />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;