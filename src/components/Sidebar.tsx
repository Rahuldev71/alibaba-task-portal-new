import React from "react";
import { ActiveTab } from "../types";
import {
  Layers,
  Landmark,
  Home,
  Users,
  Grid,
  Gift,
  ClipboardCheck,
  Clock,
  ShoppingCart,
  Settings,
  LogOut,
  Award,
  DollarSign,
  LogIn
} from "lucide-react";

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onLogout: () => void;
  currentUser?: string;
  cartCount?: number;
}

export default function Sidebar({ activeTab, onTabChange, onLogout, currentUser, cartCount = 0 }: SidebarProps) {
  const isGuest = currentUser?.toUpperCase() === "GUEST";

  const menuItems = [
    { id: ActiveTab.HOME_BACKGROUND, label: "Home Background", icon: Home },
    { id: ActiveTab.PRODUCT_TEMPLATE, label: "Product Template", icon: Grid },
    { id: ActiveTab.WITHDRAWAL, label: "Withdrawals & Profits", icon: DollarSign },
    { id: ActiveTab.BANK_ACCOUNT, label: "Bank Account", icon: Landmark },
    { id: ActiveTab.TASK_CONTRACT, label: "Task Contract", icon: ClipboardCheck },
    { id: ActiveTab.PARTNER_PROFILE, label: "Partner Profile", icon: Users },
    { id: ActiveTab.SPECIAL_ITEM, label: "Special Item", icon: Gift },
    { id: ActiveTab.TIME, label: "Time", icon: Clock },
    { id: ActiveTab.SHOPPING_CART, label: "Shopping Cart", icon: ShoppingCart },
    { id: ActiveTab.APPLICATION_MANAGEMENT, label: "Admin Hub & Ledger", icon: Layers },
    ...(isGuest ? [{ id: ActiveTab.AUTH, label: "Login & Register", icon: LogIn }] : []),
    { id: ActiveTab.SETTINGS, label: "Settings", icon: Settings },
  ];


  return (
    <div className="w-64 bg-white text-slate-700 flex flex-col justify-between h-full border-r border-slate-200 select-none shrink-0 shadow-sm">
      
      {/* Top Section - Brand */}
      <div>
        <div className="p-4 bg-slate-50/80 border-b border-slate-100">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shrink-0">
                <span className="text-white font-black text-xs font-mono">A</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-slate-800 font-extrabold text-lg tracking-tight">Alibaba</span>
                <span className="text-blue-600 font-extrabold text-lg">.com</span>
              </div>
              <span className="text-[8px] bg-amber-400 text-slate-900 px-1 py-0.5 rounded font-black font-mono tracking-wider ml-auto">GOLD</span>
            </div>
            <span className="text-[10px] text-slate-400 font-semibold tracking-wide mt-1">
              Global trade starts here.™
            </span>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="p-3 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
            Categories & Tools
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold tracking-wide uppercase transition-all duration-150 ${
                  isActive
                    ? "bg-blue-50 text-blue-700 shadow-sm font-black"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.id === ActiveTab.SHOPPING_CART && cartCount > 0 && (
                  <span className="bg-[#e65c00] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full font-mono shrink-0 shadow-sm">
                    {cartCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section - Brand / Gold Supplier logo */}
      <div className="p-4 bg-slate-50/80 border-t border-slate-100 space-y-3">
        {/* Verification Card */}
        <div className="p-3 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl text-white relative overflow-hidden shadow-md">
          <div className="relative z-10">
            <p className="text-[8px] font-bold opacity-85 uppercase tracking-widest">GOLD MEMBERSHIP</p>
            <p className="text-xs font-black leading-tight mt-0.5">20%-50% Commissions</p>
            <div className="flex items-center gap-1 mt-2 text-yellow-300">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[9px] uppercase font-black tracking-wider">Gold Supplier</span>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white/10 rounded-full blur-lg"></div>
        </div>

        {/* Dynamic Auth/Logout Button */}
        {isGuest ? (
          <button
            onClick={() => onTabChange(ActiveTab.AUTH)}
            className="w-full flex items-center justify-center gap-2 bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-100 hover:border-transparent py-2.5 px-3 rounded-lg text-xs font-extrabold transition-all uppercase tracking-wider shadow-sm"
          >
            <LogIn className="w-4 h-4" />
            <span>LOGIN / REGISTER</span>
          </button>
        ) : (
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-100 hover:border-transparent py-2.5 px-3 rounded-lg text-xs font-extrabold transition-all uppercase tracking-wider shadow-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>LOGOUT</span>
          </button>
        )}
      </div>

    </div>
  );
}
