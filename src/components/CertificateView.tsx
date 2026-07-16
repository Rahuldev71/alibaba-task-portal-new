import React from "react";

export default function CertificateView() {
  const signatures = [
    { name: "Ehsan Saya", title: "Daraz - CEO", sign: "Ehsan Saya" },
    { name: "Tahmid Hasnat Khan", title: "Managing Director", sign: "Tahmid H." },
    { name: "Md. Nasruzzaman", title: "Chairman", sign: "Nasruzzaman" },
    { name: "Jagadish Chandra Biswas", title: "FCA - Auditor", sign: "J.C. Biswas" },
    { name: "Syed Mostahidul Hoq", title: "Managing Director", sign: "S. Mostahidul" },
    { name: "Atiqul Islam", title: "Executive Officer", sign: "A. Islam" },
    { name: "Mrityunjoy Saha", title: "Director", sign: "M. Saha" },
    { name: "Md. Aftab Uddin Ahmed", title: "FCA - Managing Director", sign: "Aftab Uddin" },
  ];

  return (
    <div className="w-full flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* View Header */}
      <div className="bg-slate-900 text-white py-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-4 flex flex-col justify-between">
            <div className="h-0.5 w-full bg-white opacity-95"></div>
            <div className="h-0.5 w-full bg-white opacity-95"></div>
            <div className="h-0.5 w-full bg-white opacity-95"></div>
          </div>
          <span className="font-extrabold tracking-wider uppercase text-xs text-slate-200">Certificate of Compliance</span>
        </div>
        <span className="text-[10px] bg-emerald-600/35 text-emerald-300 border border-emerald-500/20 px-2.5 py-1 rounded font-bold font-mono uppercase tracking-widest">
          GUARANTEED VALID
        </span>
      </div>

      {/* Main Certificate Sheet */}
      <div className="p-6 bg-slate-50/50 flex justify-center">
        <div className="bg-white border-8 border-double border-slate-300 p-8 max-w-4xl w-full rounded-2xl relative overflow-hidden shadow-md select-none">
          
          {/* Background watermark overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
            <div className="w-[300px] h-[300px] rounded-full border-[20px] border-slate-900 flex items-center justify-center font-black text-6xl">
              DARAZ
            </div>
          </div>

          {/* Top Stamp Section with Bangladesh Gov Stamp & Official Seals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start border-b border-slate-200 pb-6 mb-6">
            
            {/* Bangladesh Government Revenue Stamp representation */}
            <div className="flex flex-col items-center">
              <div className="border-2 border-dashed border-emerald-600 bg-emerald-50/60 p-2.5 text-center rounded-xl relative w-[140px]">
                <div className="text-[10px] text-emerald-800 font-extrabold font-serif">গণপ্রজাতন্ত্রী বাংলাদেশ</div>
                <div className="text-[9px] text-emerald-700 font-serif">রাজস্ব স্ট্যাম্প</div>
                <div className="my-2 border border-emerald-400 p-1 bg-white inline-block">
                  <span className="text-emerald-700 font-black text-xl font-mono">৳১০০</span>
                </div>
                <div className="text-[8px] text-emerald-600 font-mono tracking-tight font-semibold">E-REVENUE STAMP</div>
                {/* Overlay diagonal red line to look canceled */}
                <div className="absolute inset-y-0 left-1/2 w-0.5 bg-red-600/30 rotate-45"></div>
              </div>
              <span className="text-[9px] text-slate-400 mt-1 uppercase tracking-wider font-bold">Government Certified</span>
            </div>

            {/* Title Block */}
            <div className="text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full border-4 border-slate-950 flex items-center justify-center text-slate-950 font-black text-[9px] uppercase text-center relative font-serif rotate-[-6deg] bg-white shadow-sm">
                Alibaba
                <br />
                Guaranteed
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-600 rounded-full border border-white flex items-center justify-center text-[8px] text-white">✓</div>
              </div>
              <h2 className="font-serif font-black text-slate-800 text-sm md:text-base uppercase tracking-widest mt-3">
                REGULATORY COMPLIANCE
              </h2>
              <p className="text-[9px] text-slate-400 font-mono">ID: DL-9034-AZ11</p>
            </div>

            {/* Large red canceled stamp */}
            <div className="flex justify-center md:justify-end">
              <div className="border-4 border-red-500 text-red-500 font-black px-4 py-1.5 uppercase rounded-xl text-xl tracking-widest rotate-[12deg] bg-white/90 inline-block shadow-sm">
                SOLD OUT
              </div>
            </div>

          </div>

          {/* Certificate Body text */}
          <div className="text-center font-serif text-slate-800 max-w-2xl mx-auto my-6 space-y-4">
            <p className="text-xs md:text-sm italic leading-relaxed text-slate-600 font-medium">
              This certificate formally declares that the linked merchant portfolio, order reservation systems, and withdrawal channels have passed rigorous compliance reviews. It meets all regulatory guidelines set forth by national financial supervision and external escrow partners.
            </p>
            <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">
              Secured under Alibaba Escrow Network & Daraz Marketplace Partner Program
            </p>
          </div>

          {/* Grid of Signatures */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-slate-100">
            {signatures.map((sig, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                {/* Signature scribble representation */}
                <div className="h-10 flex items-end justify-center pb-1">
                  <span className="font-serif italic font-semibold text-base text-slate-700 tracking-wider select-none transform hover:skew-x-6 transition-transform cursor-pointer">
                    {sig.sign}
                  </span>
                </div>
                {/* Line */}
                <div className="w-24 h-[1px] bg-slate-200 my-1"></div>
                {/* Details */}
                <span className="text-[10px] font-bold text-slate-800 line-clamp-1">{sig.name}</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase line-clamp-1">{sig.title}</span>
              </div>
            ))}
          </div>

          {/* Dhaka North City Corporation official circular seal representation */}
          <div className="absolute bottom-4 right-4 opacity-15 pointer-events-none">
            <div className="w-24 h-24 rounded-full border-4 border-emerald-800 flex flex-col items-center justify-center text-center text-emerald-900 font-bold font-serif text-[6px]">
              <span>DHAKA NORTH</span>
              <span className="text-[8px] border-y border-emerald-800 my-0.5 py-0.5">CITY CORP</span>
              <span>BANGLADESH</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
