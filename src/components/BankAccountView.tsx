import React, { useState } from "react";

const CHANNELS = [
  {
    id: "bkash",
    name: "bKash BKASH",
    type: "MOBILE BANK",
    number: "01903453243",
    logoBg: "bg-pink-600",
    timeLimit: "30 MINUTES",
  },
  {
    id: "nagad",
    name: "Nagad NAGAD",
    type: "MOBILE BANK",
    number: "01903453243",
    logoBg: "bg-orange-600",
    timeLimit: "45 MINUTES",
  },
  {
    id: "rocket",
    name: "Rocket ROCKET",
    type: "MOBILE BANK",
    number: "01903453243",
    logoBg: "bg-purple-600",
    timeLimit: "40 MINUTES",
  },
];

export default function BankAccountView() {
  const [selectedChannelIdx, setSelectedChannelIdx] = useState(0);
  const channel = CHANNELS[selectedChannelIdx];
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(channel.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const menuTabs = ["QRIS CODE", "DESTINATION BANK", "BANK AVAILABLE"];

  return (
    <div className="w-full flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Top Controller */}
      <div className="bg-slate-50/80 p-4 rounded-t-2xl border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-800">Merchant Payment Gateway Simulator</h2>
          <p className="text-xs text-slate-400 font-medium">Pick either bKash, Nagad, or Rocket channels to verify coordinates</p>
        </div>
        <div className="flex gap-2">
          {CHANNELS.map((ch, i) => (
            <button
              key={ch.id}
              onClick={() => setSelectedChannelIdx(i)}
              className={`text-xs px-3.5 py-1.5 font-bold rounded-lg shadow-sm border transition-all ${
                i === selectedChannelIdx
                  ? "bg-blue-600 text-white border-blue-700"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {ch.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* View Header */}
      <div className="bg-slate-900 text-white py-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-4 flex flex-col justify-between">
            <div className="h-0.5 w-full bg-white opacity-95"></div>
            <div className="h-0.5 w-full bg-white opacity-95"></div>
            <div className="h-0.5 w-full bg-white opacity-95"></div>
          </div>
          <span className="font-extrabold tracking-wider uppercase text-xs text-slate-200">Alibaba.Supplier Pay</span>
        </div>
        <span className="text-[10px] font-mono font-bold tracking-widest bg-blue-600/35 text-blue-300 border border-blue-500/20 px-2.5 py-1 rounded">
          DEPOSIT GATEWAY
        </span>
      </div>

      {/* Tabs */}
      <div className="bg-slate-50 border-b border-slate-200 overflow-x-auto select-none">
        <div className="flex gap-1.5 p-1.5 min-w-max">
          {menuTabs.map((tab, i) => (
            <span
              key={i}
              className={`text-[10px] font-bold px-4 py-2 border rounded-lg cursor-pointer transition-colors ${
                i === 1
                  ? "bg-white text-blue-600 border-slate-200 shadow-sm"
                  : "bg-slate-50 text-slate-500 border-transparent hover:bg-white hover:text-slate-800"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-5 bg-slate-50/50 flex-grow">
        <h3 className="text-center font-black text-slate-800 text-lg md:text-xl tracking-widest uppercase mb-5">
          MERCHANT DEPOSIT COORDINATES
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Block: Payment details table */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="border border-slate-200 bg-white rounded-2xl overflow-hidden shadow-sm">
              <div className="grid grid-cols-3 border-b border-slate-100">
                <span className="bg-slate-900 text-slate-200 font-extrabold text-[10px] uppercase tracking-wider p-4 flex items-center justify-center border-r border-slate-200">
                  BANK
                </span>
                <div className="col-span-2 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-3.5 h-3.5 rounded-full ${channel.logoBg}`}></span>
                    <span className="font-black text-slate-800 text-sm">{channel.name}</span>
                  </div>
                  <span className="text-[9px] bg-blue-50 text-blue-600 font-bold px-2 py-0.5 rounded font-mono border border-blue-100">
                    SECURED
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 border-b border-slate-100">
                <span className="bg-slate-900 text-slate-200 font-extrabold text-[10px] uppercase tracking-wider p-4 flex items-center justify-center border-r border-slate-200">
                  ACCOUNT TYPE
                </span>
                <span className="col-span-2 p-4 font-mono font-bold text-slate-700 text-xs flex items-center">
                  {channel.type}
                </span>
              </div>

              <div className="grid grid-cols-3">
                <span className="bg-slate-900 text-slate-200 font-extrabold text-[10px] uppercase tracking-wider p-4 flex items-center justify-center border-r border-slate-200">
                  NUMBER
                </span>
                <div className="col-span-2 p-4 flex items-center justify-between bg-blue-50/30">
                  <span className="font-mono font-black text-blue-600 text-lg tracking-wider">
                    {channel.number}
                  </span>
                  <button
                    onClick={handleCopy}
                    className={`text-[10px] uppercase font-bold px-3 py-1.5 rounded-lg transition-all shadow-sm border active:scale-95 ${
                      copied
                        ? "bg-emerald-600 text-white border-emerald-700"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            </div>

            {/* Middle Logo Strip with double branding */}
            <div className="flex items-center justify-around bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-sm select-none">
              <div className="text-center">
                <span className="text-blue-400 font-black text-xl tracking-tight uppercase">daraz</span>
                <div className="text-[8px] tracking-widest text-slate-400 uppercase font-bold mt-0.5">OFFICIAL MALL</div>
              </div>
              <div className="h-8 w-[1px] bg-slate-800"></div>
              <div className="text-center flex flex-col items-center">
                <span className="text-white font-extrabold text-lg tracking-tight uppercase">Alibaba Group</span>
                <div className="text-[8px] tracking-widest text-slate-400 uppercase font-bold mt-0.5">GLOBAL ESCROW</div>
              </div>
            </div>
          </div>

          {/* Right Block: Provision rules */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
            <div>
              <h4 className="text-blue-600 font-black text-xs uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">
                PROVISION DIRECTIONS
              </h4>
              
              <ul className="space-y-4 text-xs font-semibold leading-relaxed text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 text-lg leading-none select-none">•</span>
                  <p>
                    ACCOUNT NUMBER TIME IS ONLY <span className="text-blue-600 font-black underline">{channel.timeLimit}</span>, PLEASE REQUEST ACCOUNT NUMBER TIME LIMIT IF IT IS EXCEEDED
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 text-lg leading-none select-none">•</span>
                  <p>
                    TRANSFER USING THE <span className="text-blue-600 font-black underline">M-BANKING/REALTIME ONLINE</span> METHOD SO THAT FUNDS CAN BE PROCESSED QUICKLY BY THE SYSTEM
                  </p>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 text-lg leading-none select-none">•</span>
                  <p>
                    ATTACH YOUR WORK ACCOUNT NAME TO THE TRANSFER INFORMATION SO THAT IT CAN BE PROCESSED IMMEDIATELY BY THE SYSTEM
                  </p>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-dashed border-slate-100 pt-3 flex items-center justify-center gap-1.5 text-[9px] text-slate-400 font-mono tracking-wider uppercase font-bold">
              <span>SECURITY PROTOCOL 256-BIT</span>
              <span>•</span>
              <span>ALIBABA COMPLIANT</span>
            </div>
          </div>

        </div>

        {/* Sponsor/Supervision strip matching screenshots */}
        <div className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-400 font-semibold gap-3">
          <div className="flex gap-2 items-center flex-wrap">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 mr-1">supervised by:</span>
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black border border-slate-200">Hisense</span>
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black border border-slate-200">ActionAid</span>
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-black border border-slate-200">Swisscontact</span>
          </div>
          <div className="font-mono text-[9px] font-bold">
            GATEWAY_VERSION_V2.14
          </div>
        </div>
      </div>
    </div>
  );
}
