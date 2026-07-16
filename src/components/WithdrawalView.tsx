import React, { useState } from "react";
import { DollarSign, Send, Landmark, Receipt, Sparkles, CheckCircle2, XCircle, Clock } from "lucide-react";
import { WithdrawalRequest, SaleRecord } from "../types";

interface WithdrawalViewProps {
  balance: number;
  withdrawals: WithdrawalRequest[];
  salesHistory: SaleRecord[];
  onWithdrawSubmit: (method: string, number: string, amount: number) => { success: boolean; message: string };
  onUpdateWithdrawalStatus?: (id: string, status: "APPROVED" | "FAILED") => void;
}

export default function WithdrawalView({
  balance,
  withdrawals,
  salesHistory,
  onWithdrawSubmit,
  onUpdateWithdrawalStatus
}: WithdrawalViewProps) {
  const [method, setMethod] = useState("bkash");
  const [number, setNumber] = useState("");
  const [amount, setAmount] = useState("");
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!number) {
      setError("অনুগ্রহ করে আপনার অ্যাকাউন্ট/মোবাইল ওয়ালেট নম্বরটি লিখুন।");
      return;
    }

    const amtNum = Number(amount);
    if (!amount || isNaN(amtNum) || amtNum <= 0) {
      setError("অনুগ্রহ করে সঠিক উইথড্রয়াল পরিমাণ লিখুন।");
      return;
    }

    if (amtNum > balance) {
      setError(`আপনার পর্যাপ্ত ব্যালেন্স নেই! সর্বোচ্চ উইথড্রযোগ্য পরিমাণ: ${balance} Tk.`);
      return;
    }

    if (amtNum < 500) {
      setError("নূন্যতম উইথড্রয়াল পরিমাণ ৫০০ টাকা।");
      return;
    }

    const res = onWithdrawSubmit(method, number, amtNum);
    if (res.success) {
      setSuccess(res.message);
      setAmount("");
      setNumber("");
    } else {
      setError(res.message);
    }
  };

  // Stats calculation
  const totalSalesCapital = salesHistory.reduce((sum, item) => sum + item.capital, 0);
  const totalCommissionsEarned = salesHistory.reduce((sum, item) => sum + item.profit, 0);
  const totalWithdrawn = withdrawals
    .filter(w => w.status === "APPROVED")
    .reduce((sum, w) => sum + w.amount, 0);
  const totalPendingWithdrawal = withdrawals
    .filter(w => w.status === "PENDING")
    .reduce((sum, w) => sum + w.amount, 0);

  return (
    <div className="space-y-6">
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 select-none">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">বর্তমান ব্যালেন্স (Balance)</span>
          <span className="text-xl font-black text-blue-600 font-mono mt-1">{balance.toLocaleString()} Tk.</span>
          <span className="text-[9px] text-emerald-600 font-bold mt-1">✓ উইথড্র করার জন্য উপলব্ধ</span>
        </div>
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">মোট বিক্রয় মূল্য (Total Sales)</span>
          <span className="text-xl font-black text-slate-800 font-mono mt-1">{totalSalesCapital.toLocaleString()} Tk.</span>
          <span className="text-[9px] text-slate-400 font-bold mt-1">মার্চেন্ট প্রোডাক্ট অর্ডার ভলিউম</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">মোট অর্জিত লাভ (Total Profit)</span>
          <span className="text-xl font-black text-emerald-600 font-mono mt-1">+{totalCommissionsEarned.toLocaleString()} Tk.</span>
          <span className="text-[9px] text-blue-600 font-bold mt-1">২০%-৫০% গড় কমিশন হার</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">সফল উইথড্র (Withdrawn)</span>
          <span className="text-xl font-black text-rose-600 font-mono mt-1">-{totalWithdrawn.toLocaleString()} Tk.</span>
          <span className="text-[9px] text-slate-400 font-bold mt-1">
            {totalPendingWithdrawal > 0 ? `পেন্ডিং উইথড্র: ${totalPendingWithdrawal} Tk.` : "কোনো পেন্ডিং রিকোয়েস্ট নেই"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Withdrawal Form */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800 text-sm md:text-base">
                টাকা উইথড্রয়াল ফর্ম (Withdrawal Form)
              </h3>
            </div>

            {error && (
              <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs px-4 py-3 rounded-xl font-semibold">
                ⚠️ {error}
              </div>
            )}

            {success && (
              <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-4 py-3 rounded-xl font-semibold">
                ✓ {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  পেমেন্ট মাধ্যম (Payment Method)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMethod("bkash")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 ${
                      method === "bkash" 
                        ? "bg-pink-50 border-pink-500 text-pink-600" 
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-pink-600"></span>
                    <span>বিকাশ (bKash)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod("nagad")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 ${
                      method === "nagad" 
                        ? "bg-orange-50 border-orange-500 text-orange-600" 
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
                    <span>নগদ (Nagad)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod("rocket")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 ${
                      method === "rocket" 
                        ? "bg-purple-50 border-purple-500 text-purple-600" 
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
                    <span>রকেট (Rocket)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod("bank")}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center flex items-center justify-center gap-1.5 ${
                      method === "bank" 
                        ? "bg-blue-50 border-blue-500 text-blue-600" 
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                    <span>ব্যাংক ট্রান্সফার</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  ওয়ালেট/অ্যাকাউন্ট নম্বর (Account Number)
                </label>
                <input
                  type="text"
                  required
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  উইথড্র করার পরিমাণ (Withdraw Amount in Tk)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 font-bold text-xs">
                    ৳
                  </span>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="নূন্যতম ৫০০ টাকা"
                    className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">ব্যালেন্স থেকে টাকা উত্তোলন করলে তা সাথে সাথেই পেন্ডিং লিস্টে যুক্ত হবে।</p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                <span>উইথড্র রিকোয়েস্ট পাঠান</span>
              </button>
            </form>
          </div>

          <div className="mt-6 border-t border-dashed border-slate-100 pt-3 text-[10px] text-slate-400 leading-normal space-y-1">
            <div>
              <strong>উইথড্রয়াল নির্দেশিকা:</strong> সাধারণত ৫ থেকে ৩০ মিনিটের মধ্যে উইথড্রয়াল প্রসেস সফলভাবে সম্পন্ন করা হয়।
            </div>
            <div>
              কোনো সমস্যা হলে সরাসরি আমাদের এডমিন মেইলে যোগাযোগ করুন:{" "}
              <a href="mailto:mrahuldev3@gmail.com" className="text-blue-600 underline font-bold font-mono">
                mrahuldev3@gmail.com
              </a>{" "}
              অথবা অফিশিয়াল সাপোর্ট নম্বরে কল/হোয়াটসঅ্যাপ করুন:{" "}
              <span className="font-bold font-mono text-slate-700 bg-slate-100 px-1 py-0.5 rounded">
                01903453243
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Statements & History */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Sales History */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="border-b border-slate-100 pb-3 mb-3 flex items-center gap-2">
              <Receipt className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800 text-sm md:text-base">
                প্রোডাক্ট সেলস ও লাভ বিবরণী (Commissions List)
              </h3>
            </div>

            {salesHistory.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                আপনি এখনও কোনো প্রোডাক্ট সেল বা টাস্ক সম্পন্ন করেননি। <br />
                <strong>Product Template</strong> ট্যাব থেকে প্রোডাক্ট অর্ডার সিমুলেট করে প্রফিট আর্ন করুন!
              </div>
            ) : (
              <div className="overflow-x-auto max-h-[180px] overflow-y-auto">
                <table className="min-w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase select-none sticky top-0">
                    <tr>
                      <th className="p-2">প্রোডাক্ট</th>
                      <th className="p-2 text-right">মূল্য (Capital)</th>
                      <th className="p-2 text-center">কমিশন</th>
                      <th className="p-2 text-right text-emerald-600">লাভ (Profit)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {salesHistory.slice().reverse().map((sale) => (
                      <tr key={sale.id} className="hover:bg-slate-50/50">
                        <td className="p-2 truncate max-w-[200px]" title={sale.productName}>
                          {sale.productName}
                        </td>
                        <td className="p-2 text-right font-mono font-bold">{sale.capital.toLocaleString()} Tk.</td>
                        <td className="p-2 text-center">
                          <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-mono font-bold">
                            {sale.commission * 100}%
                          </span>
                        </td>
                        <td className="p-2 text-right font-mono font-black text-emerald-600">+{sale.profit.toLocaleString()} Tk.</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Withdrawals List */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div className="border-b border-slate-100 pb-3 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-800 text-sm md:text-base">
                  উইথড্রয়াল ট্র্যাকিং হিস্ট্রি (Withdrawals)
                </h3>
              </div>
              <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
                সিমুলেশন কন্ট্রোল সক্রিয়
              </span>
            </div>

            {withdrawals.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                কোনো উইথড্রয়াল হিস্ট্রি পাওয়া যায়নি।
              </div>
            ) : (
              <div className="overflow-x-auto max-h-[190px] overflow-y-auto space-y-2">
                {withdrawals.slice().reverse().map((w) => (
                  <div
                    key={w.id}
                    className="p-3 border border-slate-100 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-black text-slate-800 uppercase font-mono">{w.method}</span>
                        <span className="text-slate-400 font-semibold font-mono">{w.number}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{w.timestamp}</div>
                    </div>
                    
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <span className="font-mono font-black text-rose-600 text-sm">
                        -{w.amount.toLocaleString()} Tk.
                      </span>

                      {/* Status indicator */}
                      <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1 uppercase ${
                        w.status === "APPROVED" 
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                          : w.status === "FAILED" 
                            ? "bg-rose-50 text-rose-700 border border-rose-100" 
                            : "bg-amber-50 text-amber-700 border border-amber-100 animate-pulse"
                      }`}>
                        {w.status === "APPROVED" ? "Approved" : w.status === "FAILED" ? "Failed" : "Pending"}
                      </span>

                      {/* Simulated Interactive Actions - Admin simulation to approve/fail so user can actually play with statuses! */}
                      {w.status === "PENDING" && onUpdateWithdrawalStatus && (
                        <div className="flex gap-1.5 shrink-0 select-none">
                          <button
                            onClick={() => onUpdateWithdrawalStatus(w.id, "APPROVED")}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-1 rounded-md shadow-sm transition-all"
                            title="অনুমোদন করুন (Simulate Approve)"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onUpdateWithdrawalStatus(w.id, "FAILED")}
                            className="bg-red-600 hover:bg-red-700 text-white p-1 rounded-md shadow-sm transition-all"
                            title="প্রত্যাখ্যান করুন (Simulate Fail)"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
