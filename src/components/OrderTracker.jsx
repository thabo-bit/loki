import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Package,
  Hammer,
  Truck,
  MapPin,
  Home,
  Check,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";

const CALM_EASE = [0.22, 1, 0.36, 1];

const TRACKING_STEPS = [
  {
    key: "placed",
    label: "Order Confirmed",
    icon: Package,
    desc: "Your order has been received and logged with our studio.",
    time: "Day 1",
  },
  {
    key: "processing",
    label: "Artisan Preparation",
    icon: Hammer,
    desc: "Craftspeople are inspecting, upholstery-finishing, and crating your pieces.",
    time: "In Progress",
  },
  {
    key: "dispatched",
    label: "Dispatched from Studio",
    icon: Truck,
    desc: "Loaded onto our dedicated white-glove furniture transport.",
    time: "Pending",
  },
  {
    key: "delivery",
    label: "Out for White-Glove Delivery",
    icon: MapPin,
    desc: "Our delivery team is en route to your address.",
    time: "Pending",
  },
  {
    key: "completed",
    label: "Delivered & Placed",
    icon: Home,
    desc: "Unboxed, placed in your room of choice, and ready to enjoy.",
    time: "Pending",
  },
];

export default function OrderTracker() {
  const [orderRef, setOrderRef] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null);

  const triggerSearch = (refValue) => {
    const cleanRef = refValue.trim();
    if (!cleanRef) return;

    setOrderRef(cleanRef);
    setIsSearching(true);
    setSearchResult(null);

    // Simulate backend lookup
    setTimeout(() => {
      setIsSearching(false);
      setSearchResult({
        ref: cleanRef.toUpperCase(),
        currentStatus: "processing",
        estimatedDelivery: "Friday, 8 Dec",
        items: 2,
        collection: "The Winter Sanctuary",
      });
    }, 1100);
  };

  const handleTrack = (e) => {
    e.preventDefault();
    triggerSearch(orderRef);
  };

  const currentStepIndex = searchResult
    ? TRACKING_STEPS.findIndex((s) => s.key === searchResult.currentStatus)
    : -1;

  const progressPercentage =
    currentStepIndex >= 0
      ? (currentStepIndex / (TRACKING_STEPS.length - 1)) * 100
      : 0;

  return (
    <section className="pt-40 pb-24 bg-[#F8F6F2] relative overflow-hidden min-h-screen text-[#161614] selection:bg-[#6E7F29] selection:text-white">
      
      {/* Ambient Soft Organic Glows */}
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] bg-[#E8E2D5] rounded-full blur-[130px]"
      />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] bg-[#6E7F29]/5 rounded-full blur-[120px]" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: CALM_EASE }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2.5 mb-4">
            <span className="h-[1px] w-6 bg-[#6E7F29]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#6E7F29] font-medium">
              Concierge Dispatch
            </span>
            <span className="h-[1px] w-6 bg-[#6E7F29]" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] text-[#161614] leading-[1.08] tracking-tight mb-4">
            Track Your <span className="italic font-light text-[#6E7F29]">Piece.</span>
          </h2>

          <p className="text-[#161614]/60 text-base sm:text-lg max-w-md mx-auto font-light leading-relaxed">
            Enter your bespoke order reference to follow its journey from our workshop to your home.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: CALM_EASE }}
          className="max-w-xl mx-auto mb-14"
        >
          <form onSubmit={handleTrack} className="relative group">
            <div className="relative flex items-center bg-white rounded-full p-2 border border-[#161614]/10 shadow-[0_12px_35px_rgba(22,22,20,0.04)] transition-all duration-500 focus-within:border-[#6E7F29]/60 focus-within:shadow-[0_16px_45px_rgba(110,127,41,0.10)]">
              <div className="pl-5 pr-3 text-[#161614]/35 group-focus-within:text-[#6E7F29] transition-colors">
                <Search size={19} />
              </div>

              <input
                type="text"
                placeholder="Order reference (e.g. LOK-82910)"
                value={orderRef}
                onChange={(e) => setOrderRef(e.target.value)}
                className="w-full py-3.5 bg-transparent focus:outline-none text-base sm:text-lg text-[#161614] placeholder-[#161614]/30 font-light tracking-wide"
              />

              <button
                type="submit"
                disabled={isSearching || !orderRef.trim()}
                className="group/btn relative shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#161614] text-[#F8F6F2] text-sm font-medium tracking-wide overflow-hidden transition-all duration-500 disabled:opacity-40 cursor-pointer"
              >
                <span className="absolute inset-0 bg-[#6E7F29] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                <span className="relative z-10 flex items-center gap-2">
                  {isSearching ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Locating</span>
                    </>
                  ) : (
                    <>
                      <span>Track</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                      />
                    </>
                  )}
                </span>
              </button>
            </div>
          </form>

          {/* Quick-Test Sample Pill */}
          {!searchResult && !isSearching && (
            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-[#161614]/45">
              <span>Sample reference:</span>
              <button
                type="button"
                onClick={() => triggerSearch("LOK-82910")}
                className="underline decoration-[#161614]/20 hover:decoration-[#6E7F29] hover:text-[#6E7F29] transition-colors cursor-pointer font-medium"
              >
                LOK-82910
              </button>
            </div>
          )}
        </motion.div>

        {/* Results Card */}
        <AnimatePresence mode="wait">
          {searchResult && (
            <motion.div
              key={searchResult.ref}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.85, ease: CALM_EASE }}
              className="bg-white rounded-[2rem] p-7 sm:p-12 shadow-[0_24px_70px_rgba(22,22,20,0.06)] border border-[#161614]/[0.06]"
            >
              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 mb-10 border-b border-[#161614]/10">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#161614]/40 mb-1.5">
                    Order Reference
                  </p>
                  <p className="font-serif text-2xl text-[#161614] tracking-tight">
                    {searchResult.ref}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#161614]/40 mb-1.5">
                    Current Stage
                  </p>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6E7F29]/10 text-[#6E7F29] text-xs font-medium tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6E7F29] animate-pulse" />
                    Artisan Preparation
                  </span>
                </div>

                <div className="sm:text-right">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#161614]/40 mb-1.5">
                    Estimated Arrival
                  </p>
                  <p className="font-serif text-xl text-[#161614] flex items-center sm:justify-end gap-1.5">
                    <Clock size={15} className="text-[#D4A359]" />
                    {searchResult.estimatedDelivery}
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative pl-2 sm:pl-4">
                <div className="absolute left-[1.7rem] sm:left-[2.2rem] top-5 bottom-5 w-[1.5px] bg-[#161614]/10" />

                <motion.div
                  initial={{ height: "0%" }}
                  animate={{ height: `${progressPercentage}%` }}
                  transition={{ duration: 1.3, delay: 0.25, ease: CALM_EASE }}
                  style={{ maxHeight: "calc(100% - 2.5rem)" }}
                  className="absolute left-[1.7rem] sm:left-[2.2rem] top-5 w-[1.5px] bg-[#6E7F29]"
                />

                <div className="space-y-9">
                  {TRACKING_STEPS.map((step, index) => {
                    const isCompleted = currentStepIndex > index;
                    const isCurrent = currentStepIndex === index;
                    const isActiveOrDone = isCompleted || isCurrent;
                    const IconComponent = step.icon;

                    return (
                      <motion.div
                        key={step.key}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.7,
                          delay: 0.15 + index * 0.1,
                          ease: CALM_EASE,
                        }}
                        className="relative flex items-start gap-5 sm:gap-7"
                      >
                        <div className="relative shrink-0">
                          {isCurrent && (
                            <motion.span
                              animate={{
                                scale: [1, 1.55, 1],
                                opacity: [0.45, 0, 0.45],
                              }}
                              transition={{
                                duration: 2.8,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="absolute inset-0 rounded-full bg-[#6E7F29]/30"
                            />
                          )}

                          <div
                            className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${
                              isCompleted
                                ? "bg-[#6E7F29] border-[#6E7F29] text-white"
                                : isCurrent
                                ? "bg-[#F8F6F2] border-[#6E7F29] text-[#6E7F29] shadow-[0_0_0_4px_rgba(110,127,41,0.12)]"
                                : "bg-white border-[#161614]/15 text-[#161614]/30"
                            }`}
                          >
                            {isCompleted ? (
                              <Check size={16} strokeWidth={2.5} />
                            ) : (
                              <IconComponent size={16} />
                            )}
                          </div>
                        </div>

                        <div className="flex-1 pt-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4
                              className={`font-serif text-lg sm:text-xl transition-colors ${
                                isCurrent
                                  ? "text-[#6E7F29] font-medium"
                                  : isCompleted
                                  ? "text-[#161614]"
                                  : "text-[#161614]/40"
                              }`}
                            >
                              {step.label}
                            </h4>

                            <span
                              className={`text-[10px] uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full ${
                                isCurrent
                                  ? "bg-[#6E7F29]/10 text-[#6E7F29] font-medium"
                                  : isCompleted
                                  ? "text-[#161614]/45"
                                  : "text-[#161614]/25"
                              }`}
                            >
                              {isCompleted ? "Completed" : step.time}
                            </span>
                          </div>

                          <p
                            className={`text-sm mt-1.5 font-light leading-relaxed max-w-md ${
                              isActiveOrDone
                                ? "text-[#161614]/65"
                                : "text-[#161614]/30"
                            }`}
                          >
                            {step.desc}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-10 pt-6 border-t border-[#161614]/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#161614]/50">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[#D4A359]" />
                  <span>
                    {searchResult.items} bespoke pieces • {searchResult.collection}
                  </span>
                </div>
                <p>
                  Need delivery scheduling adjustments?{" "}
                  <a
                    href="#contact"
                    className="text-[#161614] underline decoration-[#161614]/25 hover:text-[#6E7F29] transition-colors"
                  >
                    Contact Concierge
                  </a>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}