import React from "react";
import { SuccessOverlayState } from "../types";

interface SuccessOverlayProps {
  state: SuccessOverlayState;
  onClose: () => void;
}

export default function SuccessOverlay({ state, onClose }: SuccessOverlayProps) {
  if (!state.isOpen) return null;

  const isSuccess = state.type !== "WITHDRAWAL_FAILED";

  // Title translation
  const getTitle = () => {
    switch (state.type) {
      case "WITHDRAWAL_SUCCESS":
        return "WIDRAWAL SUCCESSFULL";
      case "WITHDRAWAL_FAILED":
        return "WIDRAWAL FAILED";
      case "REGISTRATION_SUCCESS":
        return "REGISTRATION SUCCESSFULL";
      case "TRANSACTION_SUCCESS":
        return "TRANSACTION SUCCESSFULL";
      default:
        return "SUCCESSFULL";
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto select-none">
      <div className="bg-white max-w-2xl w-full rounded-3xl relative shadow-2xl p-6 flex flex-col justify-between border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-slate-950 font-bold text-lg w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center transition-colors"
        >
          ✕
        </button>

        {/* Top Logo Badge */}
        <div className="flex justify-start mb-2">
          <div className="flex items-center gap-1.5 bg-slate-900 text-white font-black text-xs px-3.5 py-1.5 rounded-lg shadow-sm">
            <span className="text-blue-500">Alibaba</span>
            <span className="text-[9px] bg-blue-600 text-white px-1.5 py-0.5 rounded uppercase">PRO</span>
          </div>
        </div>

        {/* Dynamic Title with matching icons */}
        <div className="flex items-center justify-center gap-3.5 my-4">
          {isSuccess ? (
            <>
              {/* Green checkmark circle */}
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-500 border-4 border-emerald-100 flex items-center justify-center text-white font-black text-lg md:text-xl shadow-md">
                ✓
              </div>
              <h2 className="font-sans font-black text-slate-800 text-center text-base md:text-2xl tracking-widest uppercase">
                {getTitle()}
              </h2>
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-emerald-500 border-4 border-emerald-100 flex items-center justify-center text-white font-black text-lg md:text-xl shadow-md">
                ✓
              </div>
            </>
          ) : (
            <>
              {/* Red warning triangle */}
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-rose-500 border-4 border-rose-100 flex items-center justify-center text-white font-black text-lg md:text-xl shadow-md">
                ⚠️
              </div>
              <h2 className="font-sans font-black text-slate-800 text-center text-base md:text-2xl tracking-widest uppercase text-rose-600">
                {getTitle()}
              </h2>
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-rose-500 border-4 border-rose-100 flex items-center justify-center text-white font-black text-lg md:text-xl shadow-md">
                ⚠️
              </div>
            </>
          )}
        </div>

        {/* Highlighted Sleek Gradient Block Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-1 rounded-2xl my-4 shadow-xl max-w-lg mx-auto w-full">
          <div className="bg-white rounded-xl text-xs overflow-hidden">
            
            <div className="grid grid-cols-2 border-b border-slate-100">
              <span className="bg-slate-50/70 p-4 font-bold text-slate-500 border-r border-slate-100 uppercase tracking-wider">
                ACCOUNT
              </span>
              <span className="p-4 font-mono font-black text-slate-800 uppercase tracking-widest flex items-center justify-center text-center">
                {state.accountName}
              </span>
            </div>

            <div className="grid grid-cols-2 border-b border-slate-100">
              <span className="bg-slate-50/70 p-4 font-bold text-slate-500 border-r border-slate-100 uppercase tracking-wider">
                INITIAL ASSIGNMENT
              </span>
              <span className="p-4 font-mono font-black text-blue-600 flex items-center justify-center text-center text-sm">
                {state.amount.toLocaleString()} Tk.
              </span>
            </div>

            <div className="grid grid-cols-2">
              <span className="bg-slate-50/70 p-4 font-bold text-slate-500 border-r border-slate-100 uppercase tracking-wider">
                COMMISSION AVAILABLE
              </span>
              <span className="p-4 font-mono font-black text-indigo-600 flex items-center justify-center text-center">
                {state.commissionRange}
              </span>
            </div>

          </div>
        </div>

        {/* Motivational message */}
        <div className="text-center my-4 font-black text-slate-700 text-xs md:text-sm tracking-widest uppercase">
          CONGRATULATIONS ON JOINING AS OUR OFFICIAL PARTNER
        </div>

        {/* Supervised Stamps block at bottom */}
        <div className="border-t border-slate-100 pt-4 mt-2 select-none">
          <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 gap-3">
            <div className="flex items-center gap-1.5 font-bold text-slate-500 uppercase">
              <div className="w-4 h-3 bg-emerald-700 rounded relative flex items-center justify-center overflow-hidden">
                <div className="w-2 h-2 bg-red-600 rounded-full absolute left-[25%]"></div>
              </div>
              <span>supervised by:</span>
            </div>

            <div className="flex gap-2.5 items-center flex-wrap justify-center">
              <span className="px-1.5 py-0.5 bg-rose-50 text-rose-700 rounded font-black border border-rose-100">actionaid</span>
              <span className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded font-black border border-blue-100">swisscontact</span>
              <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded font-black border border-emerald-100">Hisense</span>
              <span className="px-1.5 py-0.5 bg-orange-50 text-orange-700 rounded font-black border border-orange-100">Daraz</span>
            </div>
          </div>

          <div className="flex justify-between items-center text-[9px] text-slate-400 mt-3 font-mono">
            <span>Copyright © 2022 - 2025 DARAZ.com</span>
            <span className="font-semibold text-slate-500">Update New Version V.241.AA11</span>
          </div>
        </div>

        {/* Interactive action buttons */}
        <div className="mt-5 flex gap-2 justify-end">
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all uppercase active:scale-95"
          >
            Acknowledge
          </button>
        </div>

      </div>
    </div>
  );
}
