import React, { useState } from "react";
import { Product } from "../types";

export const PRODUCT_BATCHES = [
  {
    id: "batch-1",
    name: "Batch 1: Fashion & Technology (20% Comm)",
    items: [
      {
        id: "1a",
        name: "[FREE/ফ্রি টেস্ট প্রোডাক্ট] The Drop Women's Larissa Vegan Leather Maxi Skirt",
        capital: 0,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "1b",
        name: "Shinecon G10/G12 New 3D Virtual Reality Gaming Glass",
        capital: 1150,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "1c",
        name: "Women Winter Innerwear Set – Velvet Fleece Thermal Suit",
        capital: 3199,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "1d",
        name: "HY320 4K Android 11 Mini Projector Native 1080P 300ANSI",
        capital: 26000,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=300",
      }
    ]
  },
  {
    id: "batch-2",
    name: "Batch 2: Home Accessories (50% Comm)",
    items: [
      {
        id: "2a",
        name: "GFC VIP 56\" ceiling fan, Made in Pakistan - Durable",
        capital: 5771,
        commission: 0.50,
        imageUrl: "https://images.unsplash.com/photo-1618945091913-c794025a1768?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "2b",
        name: "Shinecon G10/G12 New 3D Virtual Reality Gaming Elite",
        capital: 6200,
        commission: 0.50,
        imageUrl: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "2c",
        name: "Naturals Organic Acne Bar Soap – Wholesale Pack",
        capital: 12500,
        commission: 0.50,
        imageUrl: "https://images.unsplash.com/photo-1607006342411-91f11f057ffd?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "2d",
        name: "Tianba fine strap, Small dial, Bracelet watch, Fashionable",
        capital: 26199,
        commission: 0.50,
        imageUrl: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=300",
      }
    ]
  },
  {
    id: "batch-3",
    name: "Batch 3: Home Electronics (20% Comm)",
    items: [
      {
        id: "3a",
        name: "Canon EOS 800D DSLR Camera – 24.2MP, Dual Pixel Autofocus",
        capital: 19037,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "3b",
        name: "Shinecon G10/G12 New 3D Virtual Reality Gaming Special",
        capital: 28000,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "3c",
        name: "Samsung MS23K3513AK-D2 23L Solo MicroWave Oven Premium",
        capital: 13386,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "3d",
        name: "Gree GS-12XCM32 / GS12XCO32 model 1 Ton Split Type Non-Inverter",
        capital: 44990,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=300",
      }
    ]
  },
  {
    id: "batch-4",
    name: "Batch 4: Mobile & Jewelry (20% Comm)",
    items: [
      {
        id: "4a",
        name: "LIMITED OFFER: OPPO A3 | 6GB RAM + 256GB ROM Dual Sim",
        capital: 41579,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "4b",
        name: "Xiaomi Redmi Note 13 5G (8+256GB) Display: 6.67\" AMOLED",
        capital: 18499,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "4c",
        name: "VISION Front Loading Washing Machine 6kg VE - Energy Saving",
        capital: 36800,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "4d",
        name: "Big Blue Saphire Ring, Mens Saphire Ring, Natural Saphire 925 Silver",
        capital: 31500,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=300",
      }
    ]
  },
  {
    id: "batch-5",
    name: "Batch 5: High Value Appliances (20% Comm)",
    items: [
      {
        id: "5a",
        name: "GREE PORTABLE AIR CONDITIONER GP-12NLF - High Efficiency",
        capital: 51990,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1621905251201-9a7428f6eb6a?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "5b",
        name: "Hanco Semi Instant Electric Water Heater - Smart Electric Geyser",
        capital: 20499,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "5c",
        name: "Philips 2-in-1 Air Purifier and Fan AMF765/30 (Free Shipping)",
        capital: 220011,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1585338111114-486aa6626490?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "5d",
        name: "Home Office & Workspace Desk Table Space-Saving Computer Gaming",
        capital: 18345,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=300",
      }
    ]
  },
  {
    id: "batch-6",
    name: "Batch 6: Everyday Essentials (20% Comm)",
    items: [
      {
        id: "6a",
        name: "Advanced Bluetooth Smart Watch Without Sim Support",
        capital: 3530,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "6b",
        name: "OLEVS 6686 Automatic mechanical ladies' watch diamond heart",
        capital: 6396,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "6c",
        name: "GFC Vip Old Plus Ceiling Fan 56 inches Copper Windings",
        capital: 7000,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1618945091913-c794025a1768?auto=format&fit=crop&q=80&w=300",
      },
      {
        id: "6d",
        name: "Air Fryer - Imported - New Model - 1500 Watts 18L",
        capital: 13997,
        commission: 0.20,
        imageUrl: "https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?auto=format&fit=crop&q=80&w=300",
      }
    ]
  }
];

interface ProductTemplateViewProps {
  batches?: any[];
  onSimulateCheckout?: (productName: string, amount: number, commissionRate: number) => void;
  onSelectProduct?: (product: Product) => void;
  currentUser?: string;
  onGoToAuth?: () => void;
}

export default function ProductTemplateView({
  batches,
  onSimulateCheckout,
  onSelectProduct,
  currentUser,
  onGoToAuth,
}: ProductTemplateViewProps) {
  const [selectedBatchIndex, setSelectedBatchIndex] = useState(0);
  const listToUse = batches && batches.length > 0 ? batches : PRODUCT_BATCHES;
  const currentBatch = listToUse[selectedBatchIndex] || listToUse[0] || { id: "empty", name: "Empty Batch", items: [] };

  const isRegistered = currentUser && currentUser.toUpperCase() !== "GUEST";

  const handleProductClick = (item: Product) => {
    if (isRegistered) {
      if (onSelectProduct) onSelectProduct(item);
    } else {
      alert("দুঃখিত! বিস্তারিত বিবরণ ও এফিলিয়েট লিংক দেখতে অনুগ্রহ করে প্রথমে একটি পার্টনার অ্যাকাউন্টে লগইন অথবা রেজিস্ট্রেশন করুন।");
      if (onGoToAuth) onGoToAuth();
    }
  };

  const letterLabels = ["ITEM. A", "ITEM. B", "ITEM. C", "ITEM. D", "ITEM. E", "ITEM. F", "ITEM. G", "ITEM. H", "ITEM. I", "ITEM. J"];

  return (
    <div className="w-full flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Batch Selector */}
      <div className="bg-slate-50/80 p-4 rounded-t-2xl border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-800">Product Templates Selection</h2>
          <p className="text-xs text-slate-400 font-medium">Toggle between the different sets from the screenshots</p>
        </div>
        <select
          value={selectedBatchIndex}
          onChange={(e) => setSelectedBatchIndex(Number(e.target.value))}
          className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 font-semibold text-slate-700 outline-none shadow-sm transition-all"
        >
          {listToUse.map((batch, i) => (
            <option key={batch.id} value={i}>
              {batch.name}
            </option>
          ))}
        </select>
      </div>

      {/* Main product view header */}
      <div className="bg-slate-900 text-white py-3 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-4 flex flex-col justify-between">
            <div className="h-0.5 w-full bg-white opacity-90"></div>
            <div className="h-0.5 w-full bg-white opacity-90"></div>
            <div className="h-0.5 w-full bg-white opacity-90"></div>
          </div>
          <span className="font-extrabold tracking-wider uppercase text-xs text-slate-200">Product Templates Catalog</span>
        </div>
        <span className="text-[9px] font-bold bg-blue-600/35 text-blue-300 border border-blue-500/20 px-2 py-0.5 rounded font-mono">
          SECURED CATALOG
        </span>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-5 bg-slate-50/50">
        {currentBatch.items.map((item, index) => {
          const profit = item.capital === 0 ? 100 : Math.round(item.capital * item.commission);
          const totalWd = item.capital + profit;
          const letter = letterLabels[index];

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/60 flex overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              {/* Left Column - Details */}
              <div className="w-[60%] p-4 flex flex-col justify-between border-r border-slate-100 bg-white">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-black text-slate-800 text-xl tracking-wider">{letter}</span>
                    <span className="text-[9px] text-slate-400 font-mono bg-slate-50 px-1.5 py-0.5 rounded">ID: {item.id}</span>
                  </div>

                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-blue-600 font-extrabold text-[10px] tracking-tight uppercase">Alibaba</span>
                    <span className="text-slate-500 text-[10px] font-semibold">Guaranteed</span>
                    <svg
                      className="w-3.5 h-3.5 text-blue-600 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm-2 15l-5-5 1.41-1.41L8 12.17l7.59-7.59L17 6l-9 9z" />
                    </svg>
                  </div>

                  <p 
                    onClick={() => handleProductClick(item)}
                    className="text-xs text-slate-700 font-semibold mt-2.5 line-clamp-2 min-h-[2.5rem] leading-relaxed cursor-pointer hover:text-blue-600 transition-colors"
                  >
                    {item.name}
                  </p>
                </div>

                <div className="mt-4 space-y-1.5 pt-2 border-t border-dashed border-slate-100">
                  <div className="flex justify-between items-center text-xs text-slate-500">
                    <span className="font-medium">Capital :</span>
                    <span className="font-mono font-bold text-slate-900">
                      {item.capital === 0 ? (
                        <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-black text-[10px]">FREE / ফ্রি</span>
                      ) : (
                        `${item.capital.toLocaleString()} Tk.`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium text-slate-500">Commission :</span>
                    <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      {(item.commission * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium text-slate-500">Profit :</span>
                    <span className="font-mono font-black text-blue-600">{profit.toLocaleString()} Tk.</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-1.5 border-t border-slate-100">
                    <span className="font-bold text-slate-800">Total WD :</span>
                    <span className="font-mono font-black text-blue-700 text-sm">{totalWd.toLocaleString()} Tk.</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  {isRegistered ? (
                    onSelectProduct && (
                      <button
                        onClick={() => onSelectProduct(item)}
                        className="w-full bg-slate-800 hover:bg-slate-950 text-white font-bold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-sm transition-all active:scale-[0.98]"
                      >
                        বিস্তারিত ও এফিলিয়েট লিংক
                      </button>
                    )
                  ) : (
                    <button
                      onClick={() => handleProductClick(item)}
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-black text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-sm transition-all active:scale-[0.98]"
                    >
                      রেজিস্ট্রেশন করুন (বিস্তারিত দেখতে)
                    </button>
                  )}
                  {onSimulateCheckout && (
                    <button
                      onClick={() => onSimulateCheckout(item.name, item.capital, item.commission)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-sm hover:shadow-blue-600/15 transition-all active:scale-[0.98]"
                    >
                      Simulate Order
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column - Image */}
              <div 
                onClick={() => handleProductClick(item)}
                className="w-[40%] bg-slate-50/50 flex items-center justify-center p-3 self-stretch cursor-pointer"
              >
                <div className="w-full h-full max-h-[160px] relative rounded-xl bg-white border border-slate-100 overflow-hidden flex items-center justify-center shadow-inner group-hover:scale-[1.02] transition-transform duration-300">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-full object-contain p-1"
                  />
                  <div className="absolute top-1.5 right-1.5 bg-slate-900/80 text-white text-[8px] px-1.5 py-0.5 rounded-md font-mono">
                    100% Genuine
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
