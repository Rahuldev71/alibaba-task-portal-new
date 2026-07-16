import React, { useState } from "react";
import { Product, UserProfile } from "../types";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  User,
  Phone,
  MapPin,
  CreditCard,
  CheckCircle,
  HelpCircle,
  AlertCircle,
  Sparkles
} from "lucide-react";

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartAndCheckoutViewProps {
  cart: CartItem[];
  currentUser: string;
  referrerCode: string | null;
  allUsers: Record<string, UserProfile>;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onSetReferrerCode: (code: string | null) => void;
  onCheckoutSuccess: (
    totalCapital: number,
    totalProfit: number,
    referrerUsed: string | null,
    message: string
  ) => void;
  onBackToProducts: () => void;
}

export default function CartAndCheckoutView({
  cart,
  currentUser,
  referrerCode,
  allUsers,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onSetReferrerCode,
  onCheckoutSuccess,
  onBackToProducts,
}: CartAndCheckoutViewProps) {
  // Shipping details state
  const [shippingName, setShippingName] = useState("");
  const [shippingPhone, setShippingPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"BALANCE" | "BKASH" | "NAGAD">("BALANCE");
  const [manualRefCode, setManualRefCode] = useState("");
  const [refError, setRefError] = useState("");

  const activeUserObj = allUsers[currentUser.toUpperCase()];
  const currentBalance = activeUserObj ? activeUserObj.balance : 0;

  // Totals calculations
  const totalCapital = cart.reduce((sum, item) => sum + item.product.capital * item.quantity, 0);
  const totalProfit = cart.reduce(
    (sum, item) => sum + Math.round(item.product.capital * item.product.commission) * item.quantity,
    0
  );
  const totalAmountToPay = totalCapital; // In escrow task model, buyer deposits capital, gets it back with profit

  const handleApplyReferrer = () => {
    setRefError("");
    if (!manualRefCode.trim()) {
      onSetReferrerCode(null);
      return;
    }
    const targetKey = manualRefCode.trim().toUpperCase();
    if (allUsers[targetKey]) {
      if (targetKey === currentUser.toUpperCase()) {
        setRefError("আপনি নিজের রেফারেল কোড নিজে ব্যবহার করতে পারবেন না!");
        return;
      }
      onSetReferrerCode(targetKey);
      setManualRefCode("");
    } else {
      setRefError("দুঃখিত! এই ইউজারনেমটি খুঁজে পাওয়া যায়নি। ডেমো ইউজারনেমগুলো চেক করুন (যেমন: JEWEL, MUHAMMAD123, ANIKA786)");
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!shippingName.trim() || !shippingPhone.trim() || !shippingAddress.trim()) {
      alert("অনুগ্রহ করে আপনার ডেলিভারি ও শিপিং তথ্যগুলো পূরণ করুন!");
      return;
    }

    if (activeUserObj?.isAccountLocked) {
      alert("আপনার অ্যাকাউন্টটি বর্তমানে লক বা ফ্রিজ করা রয়েছে! উইথড্রয়াল বা অর্ডার প্লেসমেন্ট অসম্ভব। অনুগ্রহ করে 'Application Management' ট্যাব থেকে এটি আনলক করুন বা এডমিনের সাথে যোগাযোগ করুন।");
      return;
    }

    if (paymentMethod === "BALANCE" && totalAmountToPay > currentBalance) {
      alert(`আপনার ব্যালেন্স পর্যাপ্ত নয়! আপনার প্রয়োজন ${totalAmountToPay.toLocaleString()} Tk. কিন্তু ব্যালেন্স আছে ${currentBalance.toLocaleString()} Tk. অনুগ্রহ করে অন্য পেমেন্ট মেথড বেছে নিন অথবা 'Application Management' ট্যাব থেকে ব্যালেন্স রিচার্জ করুন।`);
      return;
    }

    // Success text detailing where the profit went
    const effectiveReferrer = referrerCode ? referrerCode.toUpperCase() : null;
    const referrerProfile = effectiveReferrer ? allUsers[effectiveReferrer] : null;

    let successMessage = "";
    if (effectiveReferrer && referrerProfile) {
      successMessage = `সাফল্য! অর্ডারটি সফলভাবে প্রসেস করা হয়েছে। পার্টনার এফিলিয়েট প্রোগ্রাম অনুযায়ী লভ্যাংশ কমিশন (${totalProfit.toLocaleString()} Tk.) স্বয়ংক্রিয়ভাবে পার্টনার '${referrerProfile.username}' (${referrerProfile.fullName})-এর ব্যালেন্সে যুক্ত করা হয়েছে।`;
    } else {
      successMessage = `সাফল্য! অর্ডারটি সফলভাবে প্রসেস করা হয়েছে। লভ্যাংশ কমিশন (${totalProfit.toLocaleString()} Tk.) স্বয়ংক্রিয়ভাবে আপনার ব্যালেন্সে যোগ করা হয়েছে।`;
    }

    onCheckoutSuccess(totalCapital, totalProfit, effectiveReferrer, successMessage);
  };

  const currentReferrerName = referrerCode && allUsers[referrerCode.toUpperCase()] 
    ? allUsers[referrerCode.toUpperCase()].fullName 
    : "";

  return (
    <div className="space-y-6">
      {/* Title banner */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-orange-100 text-[#e65c00] rounded-xl">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base md:text-lg font-black text-slate-800">Shopping Cart & Secure Checkout</h2>
            <p className="text-xs text-slate-400 font-medium">
              আপনার নির্বাচিত পণ্যগুলোর তালিকা, এফিলিয়েট রেফারাল স্টেটাস ও সরাসরি অর্ডার করার ফর্ম।
            </p>
          </div>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 border border-slate-200 text-center space-y-4">
          <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">আপনার কার্ট খালি রয়েছে!</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
            browse catalog ট্যাব থেকে যেকোনো পণ্যে ক্লিক করে কার্টে যোগ করুন এবং আপনার এফিলিয়েট লিংক শেয়ার করে বন্ধুদের কাছে বিক্রি করুন।
          </p>
          <button
            onClick={onBackToProducts}
            className="bg-[#e65c00] hover:bg-orange-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-sm transition-all"
          >
            পণ্য তালিকায় যান
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="bg-slate-900 text-white px-4 py-3 flex justify-between items-center select-none">
                <span className="text-xs font-bold uppercase tracking-wider">নির্বাচিত পণ্যসমূহ ({cart.length})</span>
                <button
                  onClick={onClearCart}
                  className="text-xs text-rose-300 hover:text-rose-100 flex items-center gap-1 font-bold transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>কার্ট খালি করুন</span>
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {cart.map((item) => {
                  const itemProfit = Math.round(item.product.capital * item.product.commission);
                  return (
                    <div key={item.product.id} className="p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                      <div className="flex gap-3 items-center">
                        <div className="w-14 h-14 bg-slate-50 border rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                            className="max-h-12 max-w-full object-contain p-1"
                          />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 line-clamp-1 max-w-[280px]">
                            {item.product.name}
                          </h4>
                          <div className="flex gap-2 items-center mt-1 text-[11px] text-slate-500">
                            <span>মূল্য: <strong className="font-mono text-slate-800">{item.product.capital.toLocaleString()} Tk.</strong></span>
                            <span>•</span>
                            <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded font-bold font-mono">
                              কমিশন: {(item.product.commission * 100)}%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Quantity & Action controls */}
                      <div className="flex items-center justify-between w-full sm:w-auto gap-4 pt-3 sm:pt-0 border-t sm:border-0 border-slate-50">
                        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="p-1 hover:bg-white rounded text-slate-600 hover:text-slate-900 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-black px-2 w-6 text-center text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="p-1 hover:bg-white rounded text-slate-600 hover:text-slate-900 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="block text-[10px] text-slate-400 font-bold">TOTAL CAPITAL</span>
                          <span className="text-xs font-mono font-black text-slate-800">
                            {(item.product.capital * item.quantity).toLocaleString()} Tk.
                          </span>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 transition-colors rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Affiliate Marketing / Partner Referrer Setup Box */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
                <h3 className="font-bold text-sm text-slate-800">অ্যাফিলিয়েট পার্টনার রেফারাল সেটিংস</h3>
              </div>

              {referrerCode ? (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="text-xs text-blue-900 font-semibold leading-relaxed">
                      <p className="font-bold text-blue-950">✓ রেফারেল এফিলিয়েট কোড সক্রিয়:</p>
                      পার্টনার কোড: <strong className="font-mono text-[#e65c00] font-black uppercase">{referrerCode}</strong>
                      {currentReferrerName && ` (${currentReferrerName})`}
                      <p className="text-[11px] text-blue-700/80 mt-1">
                        এই কেনাকাটার ফলে উৎপন্ন কমিশন লভ্যাংশ <strong className="font-mono font-bold text-blue-800">{totalProfit.toLocaleString()} Tk.</strong> স্বয়ংক্রিয়ভাবে উপরোক্ত রেফারাল পার্টনারের ওয়ালেটে চলে যাবে।
                      </p>
                    </div>
                    <button
                      onClick={() => onSetReferrerCode(null)}
                      className="text-[10px] text-red-600 hover:underline font-bold"
                    >
                      মুছে ফেলুন
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    কোনো সক্রিয় রেফারেল কোড পাওয়া যায়নি। আপনি চাইলে আপনার পছন্দমত ডেমো ইউজারের কোড দিয়ে টেস্ট করতে পারেন।
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="রেফারেল কোড (যেমন: JEWEL, MUHAMMAD123)"
                      value={manualRefCode}
                      onChange={(e) => setManualRefCode(e.target.value)}
                      className="text-xs font-bold border rounded-xl px-3 py-1.5 focus:ring-1 focus:ring-blue-500 outline-none w-full uppercase placeholder:normal-case font-mono"
                    />
                    <button
                      onClick={handleApplyReferrer}
                      className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-xl shadow transition-colors shrink-0"
                    >
                      প্রয়োগ করুন
                    </button>
                  </div>
                  {refError && <p className="text-[11px] text-rose-600 font-bold">{refError}</p>}
                </div>
              )}

              {/* Demo users list info for easy simulation testing */}
              <div className="border border-slate-100 rounded-xl p-3 bg-amber-500/5 text-xs text-slate-600">
                <span className="font-bold text-amber-900">সিমুলেশন টিপস:</span> আপনি এফিলিয়েট মার্কেটিং টেস্ট করার জন্য রেফারেল কোড হিসেবে <span className="font-mono font-bold bg-white border px-1 py-0.2 rounded text-slate-800 uppercase">JEWEL</span> বা <span className="font-mono font-bold bg-white border px-1 py-0.2 rounded text-slate-800 uppercase">MUHAMMAD123</span> দিতে পারেন। অর্ডার সাবমিট করলে, ওই ডেমো ইউজারের ওয়ালেটে ব্যালেন্স স্বয়ংক্রিয়ভাবে বাড়ছে কি না তা চেক করতে স্ক্রিনের উপরে দেওয়া ড্রপডাউন থেকে ঐ ইউজারে সুইচ করুন!
              </div>
            </div>
          </div>

          {/* Secure Checkout Summary & Form */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-slate-800 border-b pb-2 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#e65c00]" />
                <span>অর্ডার সারসংক্ষেপ ও চেকআউট</span>
              </h3>

              <div className="space-y-2 text-xs font-semibold">
                <div className="flex justify-between text-slate-500">
                  <span>মোট পণ্যের দাম (Capital Sum):</span>
                  <span className="font-mono text-slate-900">{totalCapital.toLocaleString()} Tk.</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>মোট এফিলিয়েট কমিশন (Total Profit):</span>
                  <span className="font-mono text-emerald-600">+{totalProfit.toLocaleString()} Tk.</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-sm">
                  <span>মোট পরিশোধযোগ্য পরিমাণ (To Pay):</span>
                  <span className="font-mono text-[#e65c00]">{totalAmountToPay.toLocaleString()} Tk.</span>
                </div>
              </div>

              <form onSubmit={handlePlaceOrder} className="space-y-3 pt-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">ডেলিভারি নাম</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="যেমন: মোঃ জুয়েল রানা"
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      className="w-full text-xs font-semibold border rounded-xl pl-9 pr-3 py-2 focus:ring-1 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">মোবাইল নম্বর</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      required
                      placeholder="যেমন: 01712345678"
                      value={shippingPhone}
                      onChange={(e) => setShippingPhone(e.target.value)}
                      className="w-full text-xs font-semibold border rounded-xl pl-9 pr-3 py-2 focus:ring-1 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">সম্পূর্ণ ঠিকানা</label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="যেমন: উত্তরা সেক্টর ৪, ঢাকা"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      className="w-full text-xs font-semibold border rounded-xl pl-9 pr-3 py-2 focus:ring-1 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-1.5 pt-1">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">পেমেন্ট মেথড</label>
                  <div className="grid grid-cols-1 gap-2">
                    <label className={`flex items-center gap-2 border p-2.5 rounded-xl cursor-pointer text-xs font-bold transition-all ${
                      paymentMethod === "BALANCE" ? "border-orange-500 bg-orange-50/40" : "border-slate-200"
                    }`}>
                      <input
                        type="radio"
                        name="payMethod"
                        checked={paymentMethod === "BALANCE"}
                        onChange={() => setPaymentMethod("BALANCE")}
                        className="accent-orange-600"
                      />
                      <div className="flex-1">
                        <span className="block text-slate-800">অ্যাকাউন্ট ব্যালেন্স (Account Balance)</span>
                        <span className="block text-[9px] text-slate-400 font-mono mt-0.5">
                          ব্যালেন্স: {currentBalance.toLocaleString()} Tk.
                        </span>
                      </div>
                    </label>

                    <label className={`flex items-center gap-2 border p-2.5 rounded-xl cursor-pointer text-xs font-bold transition-all ${
                      paymentMethod === "BKASH" ? "border-orange-500 bg-orange-50/40" : "border-slate-200"
                    }`}>
                      <input
                        type="radio"
                        name="payMethod"
                        checked={paymentMethod === "BKASH"}
                        onChange={() => setPaymentMethod("BKASH")}
                        className="accent-orange-600"
                      />
                      <div className="flex-1">
                        <span className="block text-slate-800">Bkash, Nagad, Rocket (ম্যানুয়াল গেটওয়ে)</span>
                        <span className="block text-[9px] text-slate-400 mt-0.5">
                          সিমুলেটেড পেমেন্ট এসক্রো ট্রানজেকশন
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#e65c00] hover:bg-orange-700 text-white font-extrabold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 active:scale-[0.98] mt-4"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>অর্ডার প্লেস করুন ও পেমেন্ট করুন</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
