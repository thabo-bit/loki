import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Check,
  Upload,
  X,
  ArrowUpRight,
  RotateCcw,
  Ruler,
  Palette,
  Armchair,
} from "lucide-react";
import PageHeader from "../components/PageHeader";

const EASE = [0.22, 1, 0.36, 1];

const PIECES = [
  {
    id: "headboard",
    name: "Channel Headboard",
    tag: "Bedroom",
    basePrice: 2650,
    summary: "Tailored vertical fluting with solid timber backing and wall/bed cleats.",
    previewImage:
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "bed",
    name: "Low-Profile Platform Bed",
    tag: "Bedroom",
    basePrice: 6800,
    summary: "Deep-cushioned frame with kiln-dried hardwood slats and floating silhouette.",
    previewImage:
      "https://images.unsplash.com/photo-1522771731478-44eb10e5c123?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "lounge",
    name: "Sculpted Lounge Chair",
    tag: "Living",
    basePrice: 3450,
    summary: "Generous curved backrest and dense foam seat built for quiet corners.",
    previewImage:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "ottoman",
    name: "Storage Bench Ottoman",
    tag: "Accent",
    basePrice: 2150,
    summary: "Soft-close lift lid with tailored welt seams for foot-of-bed or foyer.",
    previewImage:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1400&auto=format&fit=crop",
  },
];

const TEXTILES = [
  {
    id: "olive-velvet",
    name: "Moss Velvet",
    tone: "#6E7F29",
    lightText: true,
    surcharge: 450,
    textureNote: "Rich matte pile, stain-resistant finish",
  },
  {
    id: "raw-linen",
    name: "Unbleached Linen",
    tone: "#E7E1D6",
    lightText: false,
    surcharge: 0,
    textureNote: "Breathable natural weave, relaxed drape",
  },
  {
    id: "warm-boucle",
    name: "Oatmeal Bouclé",
    tone: "#F4EFE6",
    lightText: false,
    surcharge: 650,
    textureNote: "Looped tactile yarn with warm depth",
  },
  {
    id: "espresso-hide",
    name: "Espresso Leatherette",
    tone: "#1E1E1C",
    lightText: true,
    surcharge: 950,
    textureNote: "Supple dark grain, easy wipe care",
  },
];

const SIZES = [
  { id: "double", label: "Double", spec: "137 cm", factor: 1.0 },
  { id: "queen", label: "Queen", spec: "152 cm", factor: 1.2 },
  { id: "king", label: "King", spec: "183 cm", factor: 1.4 },
];

const LEG_FINISHES = [
  { id: "brass", label: "Brushed Brass", accent: "#D4A359", addOn: 350 },
  { id: "oak", label: "Natural Oak", accent: "#C4A47C", addOn: 0 },
  { id: "ebony", label: "Matte Ebony", accent: "#2B2B28", addOn: 150 },
];

export default function Customization() {
  const [selectedPiece, setSelectedPiece] = useState(PIECES[0]);
  const [selectedTextile, setSelectedTextile] = useState(TEXTILES[0]);
  const [selectedSize, setSelectedSize] = useState(SIZES[1]);
  const [selectedLeg, setSelectedLeg] = useState(LEG_FINISHES[0]);
  const [customNotes, setCustomNotes] = useState("");
  const [referenceImg, setReferenceImg] = useState(null);
  const [submittedCode, setSubmittedCode] = useState("");

  const fileInputRef = useRef(null);

  const estimatedTotal = Math.round(
    selectedPiece.basePrice * selectedSize.factor +
      selectedTextile.surcharge +
      selectedLeg.addOn
  );

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setReferenceImg(reader.result);
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setReferenceImg(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const resetStudio = () => {
    setSelectedPiece(PIECES[0]);
    setSelectedTextile(TEXTILES[0]);
    setSelectedSize(SIZES[1]);
    setSelectedLeg(LEG_FINISHES[0]);
    setCustomNotes("");
    setSubmittedCode("");
    clearImage();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = `BESPOKE-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedCode(code);
  };

  const whatsappUrl = `https://wa.me/27635725936?text=${encodeURIComponent(
    `Hi Loki Furniture, I'd like a quote for a custom build:\n• Piece: ${selectedPiece.name}\n• Size: ${selectedSize.label} (${selectedSize.spec})\n• Fabric: ${selectedTextile.name}\n• Legs: ${selectedLeg.label}\n• Estimate: R${estimatedTotal.toLocaleString()}${
      customNotes ? `\n• Notes: ${customNotes}` : ""
    }`
  )}`;

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#1E1E1C] pb-28">
      <PageHeader
        title="Custom"
        highlightWord="Atelier."
        subtitle="Shape every detail—from silhouette and weave to hardware—crafted to order."
        image="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop"
      />

      <form
        onSubmit={handleSubmit}
        className="max-w-7xl mx-auto px-6 -mt-10 relative z-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Stage: Live Visual Card + Controls */}
          <div className="lg:col-span-8 space-y-8">
            {/* Live Visual Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="bg-white rounded-[2rem] overflow-hidden border border-[#1E1E1C]/[0.06] shadow-[0_18px_50px_rgba(30,30,28,0.05)] grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-6 relative aspect-[4/3] md:aspect-auto min-h-[260px] bg-[#EFECE6] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedPiece.id}
                    src={selectedPiece.previewImage}
                    alt={selectedPiece.name}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <span
                  style={{ backgroundColor: selectedTextile.tone }}
                  className={`absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full text-[11px] font-medium border border-black/10 shadow-sm ${
                    selectedTextile.lightText ? "text-white" : "text-[#1E1E1C]"
                  }`}
                >
                  {selectedTextile.name}
                </span>
              </div>

              <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4A359] font-semibold">
                      {selectedPiece.tag} Studio
                    </span>
                    <button
                      type="button"
                      onClick={resetStudio}
                      className="text-xs text-[#1E1E1C]/45 hover:text-[#1E1E1C] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw size={12} />
                      Reset
                    </button>
                  </div>

                  <h2 className="font-serif text-3xl text-[#1E1E1C] mb-2">
                    {selectedPiece.name}
                  </h2>
                  <p className="text-sm text-[#1E1E1C]/60 leading-relaxed mb-6">
                    {selectedPiece.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[#1E1E1C]/10 text-xs">
                  <div>
                    <p className="text-[#1E1E1C]/45 uppercase tracking-wider text-[10px]">
                      Width
                    </p>
                    <p className="font-medium text-[#1E1E1C] mt-0.5">
                      {selectedSize.label} ({selectedSize.spec})
                    </p>
                  </div>
                  <div>
                    <p className="text-[#1E1E1C]/45 uppercase tracking-wider text-[10px]">
                      Base / Trim
                    </p>
                    <p className="font-medium text-[#1E1E1C] mt-0.5">
                      {selectedLeg.label}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Configurator Steps */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="bg-white rounded-[2rem] p-7 sm:p-10 border border-[#1E1E1C]/[0.06] shadow-[0_18px_50px_rgba(30,30,28,0.05)] space-y-10"
            >
              {/* 1. Piece */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <Armchair size={18} className="text-[#6E7F29]" />
                  <h3 className="font-serif text-2xl text-[#1E1E1C]">
                    Choose Form
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {PIECES.map((piece) => {
                    const active = selectedPiece.id === piece.id;
                    return (
                      <button
                        key={piece.id}
                        type="button"
                        onClick={() => setSelectedPiece(piece)}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          active
                            ? "border-[#6E7F29] bg-[#6E7F29]/[0.06] ring-1 ring-[#6E7F29]"
                            : "border-[#1E1E1C]/10 hover:border-[#1E1E1C]/25 bg-[#F8F6F2]/40"
                        }`}
                      >
                        <div>
                          <p className="font-medium text-sm text-[#1E1E1C]">
                            {piece.name}
                          </p>
                          <p className="text-xs text-[#1E1E1C]/50 mt-0.5">
                            Base R{piece.basePrice.toLocaleString()}
                          </p>
                        </div>
                        {active && (
                          <span className="w-6 h-6 rounded-full bg-[#6E7F29] text-white flex items-center justify-center shrink-0">
                            <Check size={13} strokeWidth={2.5} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Textile */}
              <div className="pt-8 border-t border-[#1E1E1C]/10">
                <div className="flex items-center gap-2.5 mb-4">
                  <Palette size={18} className="text-[#6E7F29]" />
                  <h3 className="font-serif text-2xl text-[#1E1E1C]">
                    Select Textile
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {TEXTILES.map((tex) => {
                    const active = selectedTextile.id === tex.id;
                    return (
                      <button
                        key={tex.id}
                        type="button"
                        onClick={() => setSelectedTextile(tex)}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                          active
                            ? "border-[#6E7F29] bg-[#6E7F29]/[0.06] ring-1 ring-[#6E7F29]"
                            : "border-[#1E1E1C]/10 hover:border-[#1E1E1C]/25 bg-[#F8F6F2]/40"
                        }`}
                      >
                        <span
                          style={{ backgroundColor: tex.tone }}
                          className="w-10 h-10 rounded-xl border border-black/15 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-medium text-sm text-[#1E1E1C] truncate">
                              {tex.name}
                            </p>
                            <span className="text-xs text-[#1E1E1C]/60 shrink-0">
                              {tex.surcharge > 0
                                ? `+R${tex.surcharge}`
                                : "Included"}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#1E1E1C]/50 truncate mt-0.5">
                            {tex.textureNote}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Size & Hardware */}
              <div className="pt-8 border-t border-[#1E1E1C]/10 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-3.5">
                    <Ruler size={17} className="text-[#6E7F29]" />
                    <h3 className="font-serif text-xl text-[#1E1E1C]">
                      Proportions
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {SIZES.map((sz) => {
                      const active = selectedSize.id === sz.id;
                      return (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`px-4 py-2.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            active
                              ? "bg-[#1E1E1C] text-white border-[#1E1E1C]"
                              : "bg-[#F8F6F2] text-[#1E1E1C]/75 border-[#1E1E1C]/12 hover:border-[#1E1E1C]/30"
                          }`}
                        >
                          {sz.label} • {sz.spec}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-xl text-[#1E1E1C] mb-3.5">
                    Leg &amp; Trim Finish
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {LEG_FINISHES.map((leg) => {
                      const active = selectedLeg.id === leg.id;
                      return (
                        <button
                          key={leg.id}
                          type="button"
                          onClick={() => setSelectedLeg(leg)}
                          className={`px-4 py-2.5 rounded-full text-xs font-medium border transition-all cursor-pointer inline-flex items-center gap-2 ${
                            active
                              ? "bg-[#1E1E1C] text-white border-[#1E1E1C]"
                              : "bg-[#F8F6F2] text-[#1E1E1C]/75 border-[#1E1E1C]/12 hover:border-[#1E1E1C]/30"
                          }`}
                        >
                          <span
                            style={{ backgroundColor: leg.accent }}
                            className="w-3 h-3 rounded-full border border-white/30"
                          />
                          {leg.label}
                          {leg.addOn > 0 ? ` (+R${leg.addOn})` : ""}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 4. Notes & Photo */}
              <div className="pt-8 border-t border-[#1E1E1C]/10 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7">
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#1E1E1C]/50 mb-2">
                    Special Instructions
                  </label>
                  <textarea
                    rows={4}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="Room dimensions, headboard height, tufting style, or delivery notes..."
                    className="w-full p-4 rounded-2xl bg-[#F8F6F2] border border-[#1E1E1C]/12 focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C] resize-none"
                  />
                </div>

                <div className="md:col-span-5">
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#1E1E1C]/50 mb-2">
                    Inspiration Photo
                  </label>
                  {referenceImg ? (
                    <div className="relative h-32 rounded-2xl overflow-hidden border border-[#1E1E1C]/12">
                      <img
                        src={referenceImg}
                        alt="Inspiration"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={clearImage}
                        aria-label="Remove photo"
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/95 text-[#1E1E1C] flex items-center justify-center shadow cursor-pointer"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="h-32 w-full rounded-2xl border border-dashed border-[#1E1E1C]/20 hover:border-[#6E7F29] bg-[#F8F6F2]/60 flex flex-col items-center justify-center gap-1.5 text-center px-4 cursor-pointer transition-colors"
                    >
                      <Upload size={18} className="text-[#6E7F29]" />
                      <span className="text-xs font-medium text-[#1E1E1C]">
                        Attach Reference Image
                      </span>
                      <span className="text-[11px] text-[#1E1E1C]/45">
                        JPG or PNG
                      </span>
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Sticky Quote Summary */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="bg-[#1E1E1C] text-white rounded-[2rem] p-7 sm:p-8 shadow-[0_20px_50px_rgba(30,30,28,0.18)]">
              <div className="flex items-center gap-2 text-[#D4A359] text-xs uppercase tracking-[0.25em] mb-5">
                <Sparkles size={15} />
                <span>Custom Build Quote</span>
              </div>

              <dl className="space-y-3 text-sm pb-6 mb-6 border-b border-white/10">
                <div className="flex justify-between gap-2">
                  <dt className="text-white/50">Form</dt>
                  <dd className="font-medium text-right">{selectedPiece.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-white/50">Size</dt>
                  <dd className="font-medium text-right">
                    {selectedSize.label} ({selectedSize.spec})
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-white/50">Textile</dt>
                  <dd className="font-medium text-right">{selectedTextile.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-white/50">Trim</dt>
                  <dd className="font-medium text-right">{selectedLeg.label}</dd>
                </div>
                {referenceImg && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-white/50">Reference</dt>
                    <dd className="text-xs text-[#6E7F29] font-medium">
                      Photo attached
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mb-7">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/45 mb-1">
                  Estimated Total
                </p>
                <p className="font-serif text-4xl text-[#D4A359]">
                  R{estimatedTotal.toLocaleString()}
                </p>
                <p className="text-[11px] text-white/45 mt-1">
                  Lead time &amp; final quote confirmed after review.
                </p>
              </div>

              {submittedCode ? (
                <div className="p-4 rounded-2xl bg-[#6E7F29]/20 border border-[#6E7F29]/40 mb-3">
                  <p className="text-sm font-medium text-white">
                    Request Saved • <span className="font-mono">{submittedCode}</span>
                  </p>
                  <p className="text-xs text-white/70 mt-1">
                    Send your details on WhatsApp below or adjust options above.
                  </p>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-full bg-[#6E7F29] hover:bg-[#5c6b22] text-white text-sm font-medium transition-colors mb-3 cursor-pointer"
                >
                  Request Custom Quote
                </button>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full border border-white/20 hover:bg-white/10 text-white text-sm font-medium transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Send Build via WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.aside>
        </div>
      </form>
    </div>
  );
}