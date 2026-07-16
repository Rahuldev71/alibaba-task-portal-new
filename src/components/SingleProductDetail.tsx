import React, { useState } from "react";
import { Product } from "../types";
import { ArrowLeft, ShoppingBag, Share2, ShieldCheck, Check, Info } from "lucide-react";

interface SingleProductDetailProps {
  product: Product;
  currentUser: string;
  referrerCode: string | null;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  getUserFullName: (username: string) => string;
}

export default function SingleProductDetail({
  product,
  currentUser,
  referrerCode,
  onBack,
  onAddToCart,
  onBuyNow,
  getUserFullName,
}: SingleProductDetailProps) {
  const [copied, setCopied] = useState(false);
  const profit = product.capital === 0 ? 100 : Math.round(product.capital * product.commission);
  const totalWd = product.capital + profit;

  const handleCopyLink = () => {
    // Generate actual referral link using current hostname & pathname
    const username = currentUser && currentUser !== "GUEST" ? currentUser : "MUHAMMAD123";
    const refLink = `${window.location.origin}${window.location.pathname}?ref=${username}&prodId=${product.id}`;
    
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const referrerName = referrerCode ? getUserFullName(referrerCode) : "";

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden max-w-4xl mx-auto">
      {/* Detail Header */}
      <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>পণ্য তালিকায় ফিরে যান</span>
        </button>
        <span className="text-[10px] bg-blue-600/35 text-blue-300 font-mono px-2 py-0.5 rounded border border-blue-500/20 font-bold uppercase">
          SECURED PRODUCT DETAIL
        </span>
      </div>

      <div className="p-6">
        {/* Affiliate Link Notification Banner if visited via referral */}
        {referrerCode && (
          <div className="mb-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-xs text-amber-900 leading-relaxed font-semibold">
              <p className="font-bold text-amber-950 mb-0.5">🔗 এফিলিয়েট লিংক সক্রিয় রয়েছে!</p>
              আপনি বর্তমানে <strong className="underline text-orange-700 font-extrabold uppercase font-mono">{referrerCode}</strong> ({referrerName || "নিবন্ধিত পার্টনার"})-এর শেয়ার করা রেফারেল লিঙ্কের মাধ্যমে ভিজিট করছেন। আপনি এই পণ্যটি ক্রয় করলে, তার অ্যাকাউন্টে স্বয়ংক্রিয়ভাবে <strong className="text-orange-700 font-extrabold font-mono">{profit.toLocaleString()} Tk.</strong> কমিশন ও লভ্যাংশ যুক্ত হয়ে যাবে।
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image Section */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 flex flex-col justify-between items-center relative group min-h-[300px]">
            <div className="absolute top-4 left-4 bg-slate-900 text-white text-[9px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider font-mono">
              Alibaba Task Verified
            </div>
            
            <div className="flex-1 flex items-center justify-center w-full max-h-[250px] overflow-hidden my-4">
              <img
                src={product.imageUrl}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="max-h-[240px] max-w-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="w-full text-center">
              <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                ✓ 100% Genuine Certified
              </span>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-blue-100 text-blue-800 font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  Brand Mall
                </span>
                <span className="text-xs text-slate-400 font-semibold font-mono">
                  Product ID: {product.id}
                </span>
              </div>

              <h1 className="text-lg md:text-xl font-bold text-slate-900 leading-snug">
                {product.name}
              </h1>

              {/* Verified Badge and Info */}
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                <span>আলিবাবা এসক্রো ও পার্টনার পেমেন্ট পলিসি দ্বারা সুরক্ষিত।</span>
              </div>

              {/* Price & Commission breakdown table */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                  <span className="text-xs text-slate-500 font-semibold">মূল্য (Capital Price):</span>
                  <span className="font-mono font-black text-slate-900 text-base">
                    {product.capital === 0 ? (
                      <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-black text-xs">FREE / ফ্রি</span>
                    ) : (
                      `${product.capital.toLocaleString()} Tk.`
                    )}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                  <span className="text-xs text-slate-500 font-semibold">পার্টনার কমিশন (Commission Rate):</span>
                  <span className="font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-lg text-xs">
                    {(product.commission * 100)}%
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                  <span className="text-xs text-slate-500 font-semibold">লভ্যাংশ (Affiliate Commission):</span>
                  <span className="font-mono font-black text-emerald-600 text-base">
                    + {profit.toLocaleString()} Tk.
                  </span>
                </div>
                <div className="flex justify-between items-center pt-1 font-bold">
                  <span className="text-xs text-slate-800">মোট উইথড্রয়াল যোগ্য পরিমাণ (Total WD):</span>
                  <span className="font-mono font-black text-blue-700 text-lg">
                    {totalWd.toLocaleString()} Tk.
                  </span>
                </div>
              </div>
            </div>

            {/* Affiliate Link Generation & Copy Box */}
            <div className="border border-blue-100 bg-blue-50/50 rounded-2xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-black text-xs text-blue-900 flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-blue-600" />
                  <span>আপনার এফিলিয়েট মার্কেটিং লিংক</span>
                </h3>
                {currentUser === "GUEST" && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                    Guest Mode
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                {currentUser === "GUEST" 
                  ? "আপনি বর্তমানে গেস্ট হিসেবে আছেন। আপনি চাইলে ডেমো পার্টনার 'MUHAMMAD123'-এর হয়ে লিংক জেনারেট করে শেয়ার করতে পারেন অথবা নিজস্ব অ্যাকাউন্টে লগইন করে লিংক নিতে পারেন।"
                  : "এই লিংকটি আপনার বন্ধুদের কাছে বা ক্রেতাদের কাছে পাঠান। তারা যখনই এই লিঙ্কে ক্লিক করে পণ্যটি কিনবে, কমিশন সাথে সাথে আপনার ব্যালেন্সে যোগ হবে!"
                }
              </p>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={`${window.location.origin}${window.location.pathname}?ref=${currentUser && currentUser !== "GUEST" ? currentUser : "MUHAMMAD123"}&prodId=${product.id}`}
                  className="w-full text-[10px] font-mono border rounded-xl px-2.5 py-1.5 bg-white text-slate-600 select-all outline-none"
                />
                <button
                  onClick={handleCopyLink}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 transition-all shrink-0 ${
                    copied ? "bg-emerald-600" : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>কপি হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>কপি করুন</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Buy / Cart Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => onAddToCart(product)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-extrabold text-xs py-3 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4 text-slate-600" />
                <span>কার্টে যোগ করুন</span>
              </button>
              <button
                onClick={() => onBuyNow(product)}
                className="flex-1 bg-[#e65c00] hover:bg-orange-700 text-white font-extrabold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <span>সরাসরি কিনুন</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Details Specs Tab block */}
        <div className="mt-10 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-bold text-slate-800 mb-3">পণ্যের বিবরণ ও বৈশিষ্ট্য</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 leading-relaxed font-semibold">
            <div className="border border-slate-100 rounded-xl p-3 bg-slate-50/50 space-y-2">
              <p>📍 <strong className="text-slate-800">অর্ডার ভেরিফিকেশন:</strong> আলিবাবা টাস্ক ভেরিফাইড সিস্টেমে আপনার অর্ডার সুরক্ষিতভাবে প্লেস করা হবে।</p>
              <p>💳 <strong className="text-slate-800">পেমেন্ট গেটওয়ে:</strong> বিকাশ, নগদ ও রকেট পেমেন্ট দ্বারা সরাসরি সুরক্ষিত ট্রানজেকশন সাপোর্ট করে।</p>
            </div>
            <div className="border border-slate-100 rounded-xl p-3 bg-slate-50/50 space-y-2">
              <p>📦 <strong className="text-slate-800">ডেলিভারি সময়সীমা:</strong> অর্ডার সাবমিট করার সাথে সাথে পার্টনার এসক্রোতে পেমেন্ট ভেরিফাই করা হয়।</p>
              <p>🛡️ <strong className="text-slate-800">ফেরতযোগ্য গ্যারান্টি:</strong> টাস্ক বাতিল বা স্থগিত হলে ১০০% ক্যাপিটাল ফেরত দেয়া হয়।</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
