import React from "react";

export default function PartnerProfileView() {
  const partners = [
    { name: "Daraz", desc: "Co-founding Marketplace Partner", color: "bg-orange-600 text-white" },
    { name: "Amal Foundation", desc: "Grassroots Development Partner", color: "bg-blue-800 text-white" },
    { name: "Sajida Foundation", desc: "Microfinance Support Partner", color: "bg-teal-800 text-white" },
    { name: "Bidyanondo", desc: "Social Impact Coordinator", color: "bg-red-700 text-white" },
    { name: "Campaign RED", desc: "Awareness & Training Supervision", color: "bg-rose-600 text-white" },
    { name: "Bloom Chittagong", desc: "Regional Logistics Support", color: "bg-indigo-700 text-white" },
    { name: "Hisense", desc: "Hardware Sponsorship Program", color: "bg-blue-950 text-emerald-400 font-bold" },
    { name: "ActionAid", desc: "Human Rights & Fair-Work Auditor", color: "bg-red-600 text-white" },
    { name: "Swisscontact", desc: "Technical Training & Skills Support", color: "bg-sky-700 text-white" },
    { name: "Aamra Manush", desc: "Community Welfare Liaison", color: "bg-emerald-700 text-white" },
    { name: "Bondhu Foundation", desc: "Environmental Compliance Officer", color: "bg-green-700 text-white" },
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
          <span className="font-extrabold tracking-wider uppercase text-xs text-slate-200">Partner Profile</span>
        </div>
        <span className="text-[10px] bg-blue-600/35 text-blue-300 border border-blue-500/20 px-2.5 py-1 rounded font-bold font-mono uppercase tracking-widest">
          OFFICIAL CONSORTIUM
        </span>
      </div>

      {/* Main Grid area */}
      <div className="p-6 bg-slate-50/50 flex flex-col items-center">
        
        {/* Main Central Dhaka North City Corporation Seal Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-lg w-full text-center shadow-sm mb-8 relative overflow-hidden">
          {/* Bangladesh Gov visual banner */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-600 to-emerald-600"></div>
          
          <div className="w-24 h-24 rounded-full border-4 border-emerald-600/30 mx-auto flex flex-col items-center justify-center text-center text-emerald-900 font-bold font-serif p-2 bg-emerald-50 mb-4 shadow-sm">
            <span className="text-[7px] leading-tight text-red-600 font-semibold">ঢাকা উত্তর সিটি কর্পোরেশন</span>
            <div className="h-[1px] w-12 bg-emerald-700 my-1"></div>
            <span className="text-[8px] tracking-tight uppercase font-bold">DHAKA NORTH</span>
            <span className="text-[6px] tracking-widest uppercase text-emerald-800">CITY CORP</span>
          </div>

          <h3 className="font-serif font-black text-slate-800 text-base md:text-lg uppercase tracking-wider">
            DHAKA NORTH CITY CORPORATION
          </h3>
          <p className="text-xs text-slate-400 font-bold mt-1 font-sans uppercase tracking-wider">
            Official Municipal Oversight Authority
          </p>
          <p className="text-[11px] text-slate-500 leading-relaxed mt-3 pt-2.5 border-t border-slate-100 font-medium">
            Providing metropolitan compliance licensing, infrastructure guidance, and coordination support for regional digital commerce hubs and skill-development workshops.
          </p>
        </div>

        {/* Supportive Partners Grid */}
        <div className="w-full max-w-5xl">
          <h4 className="text-center text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-6 font-bold">
            SUPPORTED & SUPERVISED PORTFOLIO
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {partners.map((partner, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 p-4 flex gap-3.5 items-center shadow-sm hover:shadow-md transition-all duration-200"
              >
                {/* Visual badge representing the logo */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-center font-black text-[9px] uppercase tracking-tighter p-1 select-none shadow-sm ${partner.color}`}>
                  {partner.name}
                </div>

                {/* Details */}
                <div>
                  <h5 className="font-bold text-slate-800 text-xs uppercase tracking-tight">
                    {partner.name}
                  </h5>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                    {partner.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
