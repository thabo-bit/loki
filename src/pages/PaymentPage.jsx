import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CreditCard, Landmark, ShieldCheck, Lock, ArrowRight, CheckCircle2, Copy, Clock, UploadCloud, FileText, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function PaymentPage({ items }) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [bankDetails, setBankDetails] = useState(null);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [copied, setCopied] = useState(false);
  const [proofUploaded, setProofUploaded] = useState(false);

  const displayItems = items && items.length > 0 ? items : [
    { name: "Signature Cloud Bed", qty: 1, price: 8499 },
    { name: "Olive Velvet Headboard", qty: 1, price: 2899 },
    { name: "Minimalist Nightstand", qty: 1, price: 1102 },
  ];

  const cartTotal = displayItems.reduce((total, item) => total + (item.price * item.qty), 0);
  const deliveryFee = 150;
  const finalTotal = cartTotal + deliveryFee;

  const handleGenerateBankRef = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      const randomRef = "LOK-" + Math.floor(10000 + Math.random() * 90000);
      setBankDetails({
        reference: randomRef,
        bankName: "FNB (First National Bank)",
        accountName: "Lokife Furniture Outlets",
        accountNumber: "628 491 003 21",
        branchCode: "250 655",
        amount: finalTotal,
      });
      setIsProcessing(false);
    }, 1000);
  };

  useEffect(() => {
    if (!bankDetails) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [bankDetails]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleProofUpload = () => {
    setProofUploaded(true);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#F8F6F2] flex items-center justify-center px-6 py-20">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full bg-white p-10 rounded-3xl shadow-[0_10px_40px_rgba(30,30,28,0.05)] border border-[#1E1E1C]/5 text-center">
          <div className="w-20 h-20 bg-[#6E7F29]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-[#6E7F29]" />
          </div>
          <h2 className="font-serif text-3xl text-[#1E1E1C] mb-2">Payment Successful</h2>
          <p className="text-[#1E1E1C]/60 mb-8 font-light">Thank you for your order. We will notify you when your furniture is on the way.</p>
          <Link to="/" className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-full bg-[#1E1E1C] text-white text-sm font-medium hover:bg-[#6E7F29] transition-colors">
            Return to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F6F2] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl text-[#1E1E1C] mb-3">Secure Checkout</h1>
          <p className="text-[#1E1E1C]/60 flex items-center justify-center gap-2 text-sm font-light">
            <Lock size={14} /> 256-bit SSL Encrypted Payment
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full lg:w-7/12">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_10px_40px_rgba(30,30,28,0.04)] border border-[#1E1E1C]/5">
              
              {!bankDetails ? (
                <>
                  <h2 className="font-serif text-2xl text-[#1E1E1C] mb-6">Payment Method</h2>
                  
                  <div className="space-y-4 mb-8">
                    <label className={`block p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${paymentMethod === "card" ? "border-[#6E7F29] bg-[#6E7F29]/5" : "border-[#1E1E1C]/10 hover:border-[#1E1E1C]/30"}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === "card" ? "bg-[#6E7F29] text-white" : "bg-[#EFECE6] text-[#1E1E1C]/60"}`}>
                            <CreditCard size={20} />
                          </div>
                          <div>
                            <p className="font-medium text-[#1E1E1C] text-sm">Credit or Debit Card</p>
                            <p className="text-xs text-[#1E1E1C]/50 mt-0.5">Visa, Mastercard, Paystack</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "card" ? "border-[#6E7F29]" : "border-[#1E1E1C]/20"}`}>
                          {paymentMethod === "card" && <div className="w-2.5 h-2.5 bg-[#6E7F29] rounded-full" />}
                        </div>
                      </div>
                    </label>

                    <label className={`block p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${paymentMethod === "bank" ? "border-[#6E7F29] bg-[#6E7F29]/5" : "border-[#1E1E1C]/10 hover:border-[#1E1E1C]/30"}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${paymentMethod === "bank" ? "bg-[#6E7F29] text-white" : "bg-[#EFECE6] text-[#1E1E1C]/60"}`}>
                            <Landmark size={20} />
                          </div>
                          <div>
                            <p className="font-medium text-[#1E1E1C] text-sm">Instant EFT / Bank Transfer</p>
                            <p className="text-xs text-[#1E1E1C]/50 mt-0.5">Immediate payment • 1-hour quick reference generated</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === "bank" ? "border-[#6E7F29]" : "border-[#1E1E1C]/20"}`}>
                          {paymentMethod === "bank" && <div className="w-2.5 h-2.5 bg-[#6E7F29] rounded-full" />}
                        </div>
                      </div>
                    </label>
                  </div>

                  {paymentMethod === "card" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-4 pt-6 border-t border-[#1E1E1C]/5 mb-8">
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-[#1E1E1C]/50 mb-2">Cardholder Name</label>
                        <input type="text" placeholder="Jane Doe" className="w-full px-4 py-3 bg-[#F8F6F2] border border-[#1E1E1C]/10 rounded-xl focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C] transition-colors" />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-[#1E1E1C]/50 mb-2">Card Number</label>
                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 bg-[#F8F6F2] border border-[#1E1E1C]/10 rounded-xl focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C] transition-colors" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-[#1E1E1C]/50 mb-2">Expiry Date</label>
                          <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 bg-[#F8F6F2] border border-[#1E1E1C]/10 rounded-xl focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C] transition-colors" />
                        </div>
                        <div>
                          <label className="block text-xs uppercase tracking-widest text-[#1E1E1C]/50 mb-2">C.V.V</label>
                          <input type="text" placeholder="123" className="w-full px-4 py-3 bg-[#F8F6F2] border border-[#1E1E1C]/10 rounded-xl focus:outline-none focus:border-[#6E7F29] text-sm text-[#1E1E1C] transition-colors" />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div className="pt-6 border-t border-[#1E1E1C]/5">
                    <button onClick={paymentMethod === "bank" ? handleGenerateBankRef : handlePayment} disabled={isProcessing} className="group flex items-center justify-center gap-2 w-full py-4 rounded-full bg-[#1E1E1C] text-white text-sm font-medium hover:bg-[#6E7F29] transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed">
                      {isProcessing ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          {paymentMethod === "bank" ? "Generate Payment Reference" : `Pay R${finalTotal.toLocaleString()}`}
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-xs text-[#1E1E1C]/40 mt-4 flex items-center justify-center gap-1">
                      <ShieldCheck size={14} /> Secure Checkout
                    </p>
                  </div>
                </>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-serif text-2xl text-[#1E1E1C]">Bank Transfer Details</h2>
                    <div className="flex items-center gap-2 bg-[#B84A14]/10 text-[#B84A14] px-3 py-1.5 rounded-full text-sm font-medium">
                      <Clock size={16} />
                      <span>{formatTime(timeLeft)} remaining</span>
                    </div>
                  </div>

                  <p className="text-sm text-[#1E1E1C]/60 mb-6">
                    Please make a transfer of <strong className="text-[#1E1E1C]">R{finalTotal.toLocaleString()}</strong> using the reference below.
                  </p>

                  <div className="bg-[#F8F6F2] border border-[#1E1E1C]/10 rounded-2xl p-6 mb-8 space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-[#1E1E1C]/10">
                      <span className="text-sm text-[#1E1E1C]/50">Bank Name</span>
                      <span className="text-sm font-medium text-[#1E1E1C]">{bankDetails.bankName}</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-[#1E1E1C]/10">
                      <span className="text-sm text-[#1E1E1C]/50">Account Name</span>
                      <span className="text-sm font-medium text-[#1E1E1C]">{bankDetails.accountName}</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-[#1E1E1C]/10">
                      <span className="text-sm text-[#1E1E1C]/50">Account Number</span>
                      <span className="text-sm font-medium text-[#1E1E1C]">{bankDetails.accountNumber}</span>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-[#1E1E1C]/10">
                      <span className="text-sm text-[#1E1E1C]/50">Branch Code</span>
                      <span className="text-sm font-medium text-[#1E1E1C]">{bankDetails.branchCode}</span>
                    </div>
                    
                    <div className="bg-white p-4 rounded-xl border border-[#6E7F29]/30 mt-2">
                      <p className="text-xs text-[#1E1E1C]/50 uppercase tracking-widest mb-1">Your Payment Reference</p>
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-xl font-bold text-[#6E7F29]">{bankDetails.reference}</span>
                        <button onClick={() => copyToClipboard(bankDetails.reference)} className="text-[#6E7F29] hover:text-[#1E1E1C] transition-colors flex items-center gap-1 text-sm">
                          {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />} 
                          {copied ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-[#1E1E1C]/20 rounded-2xl p-8 text-center hover:bg-[#F8F6F2] transition-colors cursor-pointer" onClick={handleProofUpload}>
                    {proofUploaded ? (
                      <div className="flex flex-col items-center">
                        <FileText size={32} className="text-[#6E7F29] mb-2" />
                        <p className="text-sm font-medium text-[#1E1E1C]">proof_of_payment.pdf</p>
                        <p className="text-xs text-[#6E7F29] mt-1">Uploaded successfully</p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <UploadCloud size={32} className="text-[#1E1E1C]/30 mb-2" />
                        <p className="text-sm font-medium text-[#1E1E1C]">Upload Proof of Payment</p>
                        <p className="text-xs text-[#1E1E1C]/50 mt-1">Click to browse or drag and drop</p>
                      </div>
                    )}
                  </div>

                  <button onClick={() => setIsSuccess(true)} disabled={!proofUploaded} className="mt-6 w-full py-4 rounded-full bg-[#6E7F29] text-white text-sm font-medium hover:bg-[#5c6b22] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    <CheckCircle2 size={18} /> Submit Proof & Complete Order
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Order Summary */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="w-full lg:w-5/12">
            <div className="bg-[#EFECE6]/60 p-8 rounded-3xl border border-[#1E1E1C]/5 sticky top-28">
              
              <div className="flex items-center gap-3 mb-6">
                <ShoppingBag size={20} className="text-[#1E1E1C]" />
                <h3 className="font-serif text-xl text-[#1E1E1C]">Your Items</h3>
              </div>
              
              <div className="space-y-4 mb-6">
                {displayItems.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-[#1E1E1C]/70 font-medium">
                      {item.name} <span className="text-[#1E1E1C]/40 ml-1">x{item.qty}</span>
                    </span>
                    <span className="font-semibold text-[#1E1E1C]">R{(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-[#1E1E1C]/10 text-sm">
                <div className="flex justify-between items-center text-[#1E1E1C]/60">
                  <span>Subtotal</span>
                  <span>R{cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-[#1E1E1C]/60">
                  <span>Delivery</span>
                  <span>R{deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center font-semibold text-[#1E1E1C] text-lg pt-4 border-t border-[#1E1E1C]/10">
                  <span>Total</span>
                  <span>R{finalTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}