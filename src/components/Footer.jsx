import { Link } from "react-router-dom";
import { Sparkles, MessageCircle, Phone, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1E1E1C] text-[#F8F6F2]/70 pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      
      {/* Subtle background glow to add depth */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#6E7F29]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column (Spans 4 cols) */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link to="/" className="flex items-center gap-2 mb-6 group w-fit">
              <Sparkles size={24} className="text-[#D4A359] group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-serif text-2xl font-semibold text-white tracking-wide">
                LOKIFE
              </span>
            </Link>
            <p className="text-sm font-light leading-relaxed mb-8 max-w-sm">
              Style • Comfort • Quality for Your Home. Thoughtfully designed furniture delivered with care across South Africa. We believe in pieces that last a lifetime.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://wa.me/27635725936" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#6E7F29] hover:border-[#6E7F29] hover:text-white transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a 
                href="tel:0635725936" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#6E7F29] hover:border-[#6E7F29] hover:text-white transition-all duration-300"
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Shop Links (Spans 2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-[10px]">Shop</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/#shop" className="hover:text-[#D4A359] transition-colors inline-block">All Furniture</Link></li>
              <li><Link to="/#shop" className="hover:text-[#D4A359] transition-colors inline-block">Headboards</Link></li>
              <li><Link to="/#shop" className="hover:text-[#D4A359] transition-colors inline-block">Beds</Link></li>
              <li><Link to="/#shop" className="hover:text-[#D4A359] transition-colors inline-block">Lounge Furniture</Link></li>
              <li><Link to="/special-offers" className="hover:text-[#D4A359] transition-colors inline-block">Special Offers</Link></li>
            </ul>
          </div>

          {/* Help Links (Spans 2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-[10px]">Support</h4>
            <ul className="space-y-3 text-sm font-light">
              <li><Link to="/track-order" className="hover:text-[#D4A359] transition-colors inline-block">Track Order</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4A359] transition-colors inline-block">Contact Us</Link></li>
              <li><a href="#" className="hover:text-[#D4A359] transition-colors inline-block">Delivery & Returns</a></li>
              <li><a href="#" className="hover:text-[#D4A359] transition-colors inline-block">Care Instructions</a></li>
              <li><a href="#" className="hover:text-[#D4A359] transition-colors inline-block">FAQs</a></li>
            </ul>
          </div>

          {/* Showroom & Newsletter (Spans 4 cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-[10px]">Visit Us</h4>
            <div className="flex items-start gap-3 mb-6">
              <MapPin size={18} className="text-[#D4A359] shrink-0 mt-0.5" />
              <p className="text-sm font-light leading-relaxed">
                143 Transvaal Road<br />
                South Africa
                <br /><br />
                Mon – Fri: 9:00 – 17:00<br />
                Sat: 9:00 – 14:00<br />
                Sun: Closed
              </p>
            </div>
            
            {/* Optional: Newsletter Input in Footer */}
            <div className="mt-6">
              <p className="text-xs text-white/50 mb-3 font-light">Subscribe to our newsletter</p>
              <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-4 pr-12 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#D4A359] transition-colors"
                />
                <button 
                  type="submit" 
                  className="absolute right-1 w-8 h-8 rounded-full bg-[#D4A359] text-[#1E1E1C] flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ArrowUpRight size={16} />
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-white/40">
          <p>© {new Date().getFullYear()} Lokife Furniture Outlets. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          {/* Payment Icons (Text based for now) */}
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-medium text-white/30">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Instant EFT</span>
            <span>Paystack</span>
          </div>
        </div>
      </div>
    </footer>
  );
}