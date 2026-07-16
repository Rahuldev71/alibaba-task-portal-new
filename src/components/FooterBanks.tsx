import React from "react";

export default function FooterBanks() {
  const banks = [
    { name: "DBBL", bg: "bg-emerald-800", text: "text-white", label: "DBBL" },
    { name: "Dutch-Bangla", bg: "bg-blue-900", text: "text-white", label: "DBBL Bank" },
    { name: "NRB Bank", bg: "bg-rose-700", text: "text-white", label: "NRB Bank" },
    { name: "Southeast Bank", bg: "bg-blue-800", text: "text-amber-400", label: "Southeast Bank" },
    { name: "Bank Asia", bg: "bg-teal-700", text: "text-white", label: "Bank Asia" },
    { name: "City Bank", bg: "bg-red-600", text: "text-white", label: "city bank" },
    { name: "Prime Bank", bg: "bg-indigo-900", text: "text-emerald-400", label: "Prime Bank" },
    { name: "Nagad", bg: "bg-orange-600", text: "text-white", label: "নগদ nagad" },
    { name: "bKash", bg: "bg-pink-600", text: "text-white", label: "bkash bKash" },
  ];

  return (
    <div className="w-full mt-6 border-t border-slate-200 pt-4 bg-slate-50/50 px-4 pb-4 select-none text-[10px] md:text-xs">
      {/* Bangladesh banks list */}
      <div className="flex flex-wrap justify-center items-center gap-2 py-2.5 bg-blue-50/50 rounded-xl border border-blue-100/50">
        <span className="font-extrabold text-slate-500 uppercase tracking-widest text-[9px] mr-1">Supported Banks:</span>
        {banks.map((bank, index) => (
          <div
            key={index}
            className={`flex items-center px-3 py-1 rounded-lg font-bold shadow-sm border border-slate-200/50 text-[10px] transition-all hover:scale-[1.02] ${bank.bg} ${bank.text}`}
          >
            {bank.name === "Nagad" && (
              <span className="mr-1 text-[8px] bg-white text-orange-600 px-1 rounded-sm font-black">৳</span>
            )}
            {bank.name === "bKash" && (
              <span className="mr-1 text-[8px] bg-white text-pink-600 px-1 rounded-sm font-black">৳</span>
            )}
            <span>{bank.label}</span>
          </div>
        ))}
      </div>

      {/* Under supervision logos */}
      <div className="flex flex-col lg:flex-row justify-between items-center mt-4 px-4 py-3 bg-white rounded-xl border border-slate-200 text-[11px] text-slate-500 gap-3">
        <div className="flex items-center gap-3 flex-wrap justify-center lg:justify-start">
          <div className="flex items-center gap-2 font-bold text-slate-700 text-[10px] uppercase">
            {/* BD Flag representation */}
            <div className="w-5 h-3.5 bg-emerald-700 rounded relative flex items-center justify-center overflow-hidden border border-emerald-800">
              <div className="w-2.5 h-2.5 bg-red-600 rounded-full absolute left-[25%]"></div>
            </div>
            <span>Supported and Supervised By:</span>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded-lg font-bold border border-red-100">
              actionaid
            </span>
            <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-lg font-bold border border-blue-100">
              swisscontact
            </span>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded-lg font-bold border border-emerald-100">
              Humanity Foundation
            </span>
            <span className="px-2 py-0.5 bg-slate-900 text-white rounded-lg font-black tracking-wider text-[9px]">
              Hisense
            </span>
            <span className="px-2 py-0.5 bg-blue-600 text-white rounded-lg font-black tracking-widest text-[9px] uppercase">
              Daraz
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2 lg:mt-0 font-medium text-slate-400 text-[10px]">
          <span>Copyright © 2022 - 2025 DARAZ.com</span>
          <span className="text-slate-200">|</span>
          <span className="text-slate-500 font-bold bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-200 font-mono text-[9px]">
            V.241.AA11
          </span>
        </div>
      </div>
    </div>
  );
}
