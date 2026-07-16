import React, { useState, useEffect } from "react";
import { ActiveTab, SuccessOverlayState, UserProfile, Product } from "./types";
import Sidebar from "./components/Sidebar";
import FooterBanks from "./components/FooterBanks";
import ProductTemplateView, { PRODUCT_BATCHES } from "./components/ProductTemplateView";
import TaskContractView from "./components/TaskContractView";
import BankAccountView from "./components/BankAccountView";
import CertificateView from "./components/CertificateView";
import PartnerProfileView from "./components/PartnerProfileView";
import SuccessOverlay from "./components/SuccessOverlay";
import AuthView from "./components/AuthView";
import WithdrawalView from "./components/WithdrawalView";
import SingleProductDetail from "./components/SingleProductDetail";
import CartAndCheckoutView from "./components/CartAndCheckoutView";
import {
  Menu,
  User,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  Sparkles,
  Layers,
  Award,
  BookOpen,
  DollarSign,
  ShoppingCart,
  Mail,
  Plus,
  Trash2,
  Edit,
  TrendingUp,
  TrendingDown,
  Calendar,
  X,
  Check
} from "lucide-react";

const DEMO_USERS = [
  { username: "MUHAMMAD123", fullName: "মুহাম্মদ আলী", balance: 84240 },
  { username: "YUNIAPRILIAN", fullName: "যুনি আপ্রিলিয়ান", balance: 12000 },
  { username: "JEWEL", fullName: "মোঃ জুয়েল রানা", balance: 4500 },
  { username: "Anika786", fullName: "আনিকা আক্তার", balance: 90350 }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState<string>(() => {
    return localStorage.getItem("alibaba_active_user") || "GUEST";
  });

  // Get full profiles map
  const getStoredUsers = (): Record<string, UserProfile> => {
    const usersJson = localStorage.getItem("alibaba_users");
    let users = usersJson ? JSON.parse(usersJson) : {};
    
    let updated = false;
    DEMO_USERS.forEach(d => {
      const key = d.username.toUpperCase();
      if (!users[key]) {
        users[key] = {
          username: d.username,
          fullName: d.fullName,
          balance: d.balance,
          creditValue: 100,
          isAccountLocked: false,
          withdrawals: [],
          salesHistory: []
        };
        updated = true;
      }
    });

    // Ensure Guest user exists
    if (!users["GUEST"]) {
      users["GUEST"] = {
        username: "Guest",
        fullName: "ভিজিটর (Guest User)",
        balance: 15000,
        creditValue: 100,
        isAccountLocked: false,
        withdrawals: [],
        salesHistory: []
      };
      updated = true;
    }
    
    if (updated || !usersJson) {
      localStorage.setItem("alibaba_users", JSON.stringify(users));
    }
    
    return users;
  };

  const [allUsers, setAllUsers] = useState<Record<string, UserProfile>>(getStoredUsers);
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.PRODUCT_TEMPLATE);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // --- Dynamic Backend States & Sync ---
  const [dynamicBatches, setDynamicBatches] = useState<any[]>(PRODUCT_BATCHES);
  const [backendSales, setBackendSales] = useState<any[]>([]);
  const [ledgerEntries, setLedgerEntries] = useState<any[]>([]);
  const [activeAdminSubTab, setActiveAdminSubTab] = useState<"system" | "products" | "ledger">("system");

  // Form states for Product CRUD and Ledger Accounting
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState({
    name: "",
    capital: "",
    commission: "0.20",
    imageUrl: "",
    description: "",
    salesCount: "0",
    batchId: "batch-1"
  });

  const [ledgerForm, setLedgerForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
    remarks: ""
  });

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          setDynamicBatches(data);
        }
      }
    } catch (e) {
      console.error("Error loading products:", e);
    }
  };

  const fetchSales = async () => {
    try {
      const res = await fetch("/api/sales");
      if (res.ok) {
        const data = await res.json();
        setBackendSales(data);
      }
    } catch (e) {
      console.error("Error loading sales:", e);
    }
  };

  const fetchLedger = async () => {
    try {
      const res = await fetch("/api/ledger");
      if (res.ok) {
        const data = await res.json();
        setLedgerEntries(data);
      }
    } catch (e) {
      console.error("Error loading ledger:", e);
    }
  };

  const recordBackendSale = async (
    productName: string,
    buyer: string,
    buyerName: string,
    capital: number,
    commissionRate: number,
    profit: number,
    type: string = "site_order"
  ) => {
    try {
      const res = await fetch("/api/sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName, buyer, buyerName, capital, commissionRate, profit, type })
      });
      if (res.ok) {
        fetchSales();
        fetchProducts();
      }
    } catch (e) {
      console.error("Error saving sale to backend:", e);
    }
  };

  const [registeredIps, setRegisteredIps] = useState<any[]>([]);

  const fetchRegisteredIps = async () => {
    try {
      const res = await fetch("/api/registered-ips");
      if (res.ok) {
        const data = await res.json();
        setRegisteredIps(data);
      }
    } catch (e) {
      console.error("Error loading registered IPs:", e);
    }
  };

  const handleDeleteIp = async (ip: string) => {
    if (!confirm(`Are you sure you want to delete IP ${ip} from the device registry?`)) return;
    try {
      const res = await fetch(`/api/registered-ips/${encodeURIComponent(ip)}`, { method: "DELETE" });
      if (res.ok) {
        fetchRegisteredIps();
      }
    } catch (e) {
      console.error("Failed to delete IP:", e);
    }
  };

  const handleClearAllIps = async () => {
    if (!confirm("Are you sure you want to clear ALL registered device IPs? This will allow users to register again on any device.")) return;
    try {
      const res = await fetch("/api/registered-ips-all", { method: "DELETE" });
      if (res.ok) {
        fetchRegisteredIps();
      }
    } catch (e) {
      console.error("Failed to clear all IPs:", e);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchSales();
    fetchLedger();
    fetchRegisteredIps();
  }, []);

  // Cart state
  const [cart, setCart] = useState<any[]>(() => {
    const saved = localStorage.getItem("alibaba_cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("alibaba_cart", JSON.stringify(cart));
  }, [cart]);

  // Affiliate & single product view state
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [referrerCode, setReferrerCode] = useState<string | null>(() => {
    return localStorage.getItem("alibaba_referrer_code") || null;
  });

  // Read ref & prodId URL parameters on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    const prodId = params.get("prodId");

    if (ref) {
      const refUpper = ref.toUpperCase();
      localStorage.setItem("alibaba_referrer_code", refUpper);
      setReferrerCode(refUpper);
    }
    if (prodId) {
      let found = false;
      for (const batch of dynamicBatches) {
        if (batch.items.some(item => item.id === prodId)) {
          found = true;
          break;
        }
      }
      if (found) {
        setSelectedProductId(prodId);
        setActiveTab(ActiveTab.PRODUCT_TEMPLATE);
      }
    }
  }, [allUsers, dynamicBatches]);

  const getUserFullName = (username: string): string => {
    const key = username.toUpperCase();
    return allUsers[key] ? allUsers[key].fullName : "";
  };

  // Sync state helpers
  const activeProfile = currentUser ? allUsers[currentUser.toUpperCase()] : null;
  const userBalance = activeProfile ? activeProfile.balance : 0;
  const creditValue = activeProfile ? activeProfile.creditValue : 100;
  const isAccountLocked = activeProfile ? activeProfile.isAccountLocked : false;

  // Admin simulated notifications state
  const [adminNotifications, setAdminNotifications] = useState<{
    id: string;
    productName: string;
    amount: number;
    buyer: string;
    timestamp: string;
    toEmail: string;
    realEmailStatus?: "sending" | "sent" | "error" | "simulated_sent";
  }[]>(() => {
    const saved = localStorage.getItem("alibaba_admin_notifications");
    return saved ? JSON.parse(saved) : [];
  });

  const [showToast, setShowToast] = useState<{
    id: string;
    productName: string;
    amount: number;
    buyer: string;
    timestamp: string;
    toEmail: string;
    realEmailStatus: "sending" | "sent" | "error" | "simulated_sent";
  } | null>(null);

  useEffect(() => {
    if (showToast && (showToast.realEmailStatus === "sent" || showToast.realEmailStatus === "simulated_sent" || showToast.realEmailStatus === "error")) {
      const timer = setTimeout(() => {
        setShowToast(null);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const sendAdminNotification = (productName: string, amount: number, buyer: string) => {
    const id = "notif-" + Date.now();
    const timestamp = new Date().toLocaleString("bn-BD");
    const buyerName = getUserFullName(buyer);

    const newNotif = {
      id,
      productName,
      amount,
      buyer,
      timestamp,
      toEmail: "mrahuldev3@gmail.com",
      realEmailStatus: "sending" as const
    };

    // Add to state
    setAdminNotifications(prev => {
      const updated = [newNotif, ...prev];
      localStorage.setItem("alibaba_admin_notifications", JSON.stringify(updated));
      return updated;
    });
    setShowToast(newNotif);

    // Make real background POST to our local full-stack server API (avoids all browser-level CORS blocks)
    fetch("/api/notify-admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        productName,
        amount,
        buyer,
        timestamp,
        id,
        buyerName: buyerName || "Guest User"
      })
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Server proxy failed to send");
        }
        return response.json();
      })
      .then(data => {
        const targetStatus = data.isSimulatedSuccess ? ("simulated_sent" as const) : ("sent" as const);
        // Update local state to sent or simulated_sent
        setAdminNotifications(prev => {
          const updated = prev.map(notif => notif.id === id ? { ...notif, realEmailStatus: targetStatus } : notif);
          localStorage.setItem("alibaba_admin_notifications", JSON.stringify(updated));
          return updated;
        });
        setShowToast(prev => prev && prev.id === id ? { ...prev, realEmailStatus: targetStatus } : prev);
      })
      .catch(err => {
        console.error("Real email notification dispatch error:", err);
        setAdminNotifications(prev => {
          const updated = prev.map(notif => notif.id === id ? { ...notif, realEmailStatus: "error" as const } : notif);
          localStorage.setItem("alibaba_admin_notifications", JSON.stringify(updated));
          return updated;
        });
        setShowToast(prev => prev && prev.id === id ? { ...prev, realEmailStatus: "error" as const } : prev);
      });
  };

  // Success Overlay Alert State
  const [overlayState, setOverlayState] = useState<SuccessOverlayState>({
    isOpen: false,
    type: "REGISTRATION_SUCCESS",
    accountName: "Anika786",
    amount: 1079,
    commissionRange: "20%-50%"
  });

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
    if (tab === ActiveTab.APPLICATION_MANAGEMENT) {
      fetchRegisteredIps();
    }
  };

  const triggerOverlay = (
    type: "WITHDRAWAL_SUCCESS" | "WITHDRAWAL_FAILED" | "REGISTRATION_SUCCESS" | "TRANSACTION_SUCCESS",
    account: string,
    amount: number
  ) => {
    setOverlayState({
      isOpen: true,
      type,
      accountName: account,
      amount,
      commissionRange: "20%-50%"
    });
  };

  const updateActiveProfile = (updater: (prof: UserProfile) => UserProfile) => {
    if (!currentUser) return;
    const key = currentUser.toUpperCase();
    const updatedUsers = { ...allUsers };
    if (updatedUsers[key]) {
      updatedUsers[key] = updater(updatedUsers[key]);
      setAllUsers(updatedUsers);
      localStorage.setItem("alibaba_users", JSON.stringify(updatedUsers));
    }
  };

  // Cart Actions
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    alert(`সাফল্য! '${product.name}' কার্টে যোগ করা হয়েছে।`);
  };

  const handleBuyNow = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setActiveTab(ActiveTab.SHOPPING_CART);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleSetReferrerCode = (code: string | null) => {
    if (code) {
      localStorage.setItem("alibaba_referrer_code", code.toUpperCase());
    } else {
      localStorage.removeItem("alibaba_referrer_code");
    }
    setReferrerCode(code ? code.toUpperCase() : null);
  };

  const handleCheckoutSuccess = (
    totalCapital: number,
    totalProfit: number,
    referrerUsed: string | null,
    message: string
  ) => {
    if (!currentUser) return;
    const buyerKey = currentUser.toUpperCase();
    const updatedUsers = { ...allUsers };

    // Deduct buyer's balance if logged in
    if (updatedUsers[buyerKey]) {
      updatedUsers[buyerKey].balance = Math.max(0, updatedUsers[buyerKey].balance - totalCapital);
    }

    // Allocate profit/commission
    if (referrerUsed) {
      const refKey = referrerUsed.toUpperCase();
      if (updatedUsers[refKey]) {
        // Referrer gets the profit!
        updatedUsers[refKey].balance = updatedUsers[refKey].balance + totalProfit;
        const newSale = {
          id: "sale-ref-" + Date.now(),
          productName: `Affiliate Sale (${buyerKey})`,
          capital: totalCapital,
          commission: 0.20,
          profit: totalProfit,
          timestamp: new Date().toLocaleString("bn-BD")
        };
        updatedUsers[refKey].salesHistory = [...(updatedUsers[refKey].salesHistory || []), newSale];
        recordBackendSale(`Affiliate Sale (${buyerKey})`, refKey, getUserFullName(refKey), totalCapital, 0.20, totalProfit, "affiliate");
      }
    } else {
      // No referrer, buyer gets the profit as normal task
      if (updatedUsers[buyerKey]) {
        updatedUsers[buyerKey].balance = updatedUsers[buyerKey].balance + totalProfit;
        const checkoutProdName = cart.length === 1 ? cart[0].product.name : `${cart.length} Products`;
        const newSale = {
          id: "sale-" + Date.now(),
          productName: `Direct Purchase: ${checkoutProdName}`,
          capital: totalCapital,
          commission: 0.20,
          profit: totalProfit,
          timestamp: new Date().toLocaleString("bn-BD")
        };
        updatedUsers[buyerKey].salesHistory = [...(updatedUsers[buyerKey].salesHistory || []), newSale];
        recordBackendSale(`Direct Purchase: ${checkoutProdName}`, buyerKey, getUserFullName(buyerKey), totalCapital, 0.20, totalProfit, "direct_purchase");
      }
    }

    setAllUsers(updatedUsers);
    localStorage.setItem("alibaba_users", JSON.stringify(updatedUsers));
    
    // Send email notification simulation to Admin
    const checkoutProdName = cart.length === 1 ? cart[0].product.name : `${cart.length} Products`;
    sendAdminNotification(checkoutProdName, totalCapital, currentUser);

    // Clear cart & referrer
    setCart([]);
    localStorage.removeItem("alibaba_cart");
    // Clear selected product view
    setSelectedProductId(null);
    
    // Trigger Success view
    triggerOverlay("TRANSACTION_SUCCESS", currentUser, totalCapital);
    alert(message);
    setActiveTab(ActiveTab.PRODUCT_TEMPLATE);
  };

  // Simulates ordering/selling a product
  const handleProductOrderSimulation = (productName: string, amount: number, commissionRate: number) => {
    if (!currentUser) return;

    if (isAccountLocked) {
      alert("আপনার অ্যাকাউন্টটি বর্তমানে লক বা ফ্রিজ করা রয়েছে! অনুগ্রহ করে 'Application Management' ট্যাব থেকে এটি আনলক করুন বা এডমিনের সাথে যোগাযোগ করুন।");
      return;
    }

    const profit = Math.round(amount * commissionRate);
    
    // Add sale history record and update balance
    updateActiveProfile(prof => {
      const newSale = {
        id: "sale-" + Date.now(),
        productName,
        capital: amount,
        commission: commissionRate,
        profit: profit,
        timestamp: new Date().toLocaleString("bn-BD")
      };
      
      recordBackendSale(productName, currentUser, prof.fullName || "Guest User", amount, commissionRate, profit, "simulated_order");

      return {
        ...prof,
        balance: prof.balance + profit,
        salesHistory: [...(prof.salesHistory || []), newSale]
      };
    });

    // Send email notification simulation to Admin
    sendAdminNotification(productName, amount, currentUser);

    triggerOverlay("TRANSACTION_SUCCESS", currentUser, amount);
  };

  // Handles Withdrawal requests
  const handleWithdrawSubmit = (method: string, number: string, amount: number) => {
    if (isAccountLocked) {
      return { success: false, message: "আপনার অ্যাকাউন্টটি বর্তমানে লক বা ফ্রিজ করা রয়েছে! উইথড্রয়াল ব্যর্থ হয়েছে।" };
    }

    if (amount > userBalance) {
      return { success: false, message: "দুঃখিত! আপনার পর্যাপ্ত ব্যালেন্স নেই।" };
    }

    // Add withdrawal request & deduct balance
    updateActiveProfile(prof => {
      const newWithdrawal = {
        id: "wd-" + Date.now(),
        method,
        number,
        amount,
        status: "PENDING" as const,
        timestamp: new Date().toLocaleString("bn-BD")
      };
      
      return {
        ...prof,
        balance: prof.balance - amount,
        withdrawals: [...(prof.withdrawals || []), newWithdrawal]
      };
    });

    return { success: true, message: `সাফল্য! ${amount} Tk. উইথড্রয়াল রিকোয়েস্ট পাঠানো হয়েছে। অনুগ্রহ করে অনুমোদনের জন্য অপেক্ষা করুন।` };
  };

  // Admin approves/fails withdrawal requests
  const handleUpdateWithdrawalStatus = (id: string, status: "APPROVED" | "FAILED") => {
    updateActiveProfile(prof => {
      const withdrawals = (prof.withdrawals || []).map((w) => {
        if (w.id === id) {
          return { ...w, status };
        }
        return w;
      });
      
      let balance = prof.balance;
      const targetWd = (prof.withdrawals || []).find((w) => w.id === id);
      if (status === "FAILED" && targetWd && targetWd.status === "PENDING") {
        balance += targetWd.amount;
      }

      if (status === "APPROVED" && targetWd) {
        triggerOverlay("WITHDRAWAL_SUCCESS", currentUser || "USER", targetWd.amount);
      } else if (status === "FAILED" && targetWd) {
        triggerOverlay("WITHDRAWAL_FAILED", currentUser || "USER", targetWd.amount);
      }

      return {
        ...prof,
        balance,
        withdrawals
      };
    });
  };

  const handleSessionSwitch = (username: string) => {
    const key = username.toUpperCase();
    localStorage.setItem("alibaba_active_user", key);
    setCurrentUser(key);
  };

  const handleLogout = () => {
    localStorage.removeItem("alibaba_active_user");
    setCurrentUser("GUEST");
    setActiveTab(ActiveTab.PRODUCT_TEMPLATE);
  };

  return (
    <div className="flex h-screen bg-[#f3f4f6] text-gray-800 font-sans overflow-hidden">
      
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block h-full">
        <Sidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onLogout={handleLogout}
          currentUser={currentUser}
          cartCount={cart.length}
        />
      </div>

      {/* Sidebar - Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 transition-opacity"
            onClick={() => setSidebarOpen(false)}
          ></div>
          <div className="relative flex w-64 max-w-xs flex-col bg-[#1e2229] h-full z-50">
            <Sidebar
              activeTab={activeTab}
              onTabChange={handleTabChange}
              onLogout={handleLogout}
              currentUser={currentUser}
              cartCount={cart.length}
            />
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden h-full">
        
        {/* Top Navbar */}
        <header className="bg-white border-b border-gray-200 h-14 shrink-0 px-4 flex items-center justify-between select-none shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus:outline-none"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            {/* Title & Brand */}
            <div className="flex items-center gap-2">
              <span className="text-[#e65c00] font-black tracking-tight text-lg">Alibaba.com</span>
              <span className="text-gray-300">|</span>
              <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-200 uppercase tracking-wide">
                Task Partner
              </span>
            </div>
          </div>

          {/* User Status / Simulator Widgets */}
          <div className="flex items-center gap-3">
            
            {/* Quick Profile Selector */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1">
              <User className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={currentUser}
                onChange={(e) => handleSessionSwitch(e.target.value)}
                className="text-xs font-black text-slate-800 bg-transparent focus:outline-none cursor-pointer uppercase font-mono"
              >
                {Object.keys(allUsers).map((key) => (
                  <option key={key} value={key}>
                    {allUsers[key].username}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Balance Status */}
            <div className="hidden sm:flex flex-col items-end text-right select-none">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest font-mono">ACCOUNT BALANCE</span>
              <span className="text-xs font-black text-[#e65c00] font-mono">
                {userBalance.toLocaleString()} Tk.
              </span>
            </div>

            <div className="w-[1px] h-6 bg-gray-200 hidden sm:block"></div>

            {/* Score Indicators */}
            <div className="hidden md:flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg px-2.5 py-1 text-xs font-bold font-mono">
              <span>CREDIT:</span>
              <span className="text-emerald-600 font-extrabold">{creditValue}</span>
            </div>
          </div>
        </header>

        {/* Dynamic Simulator Control Bar (Extremely useful for exploring screenshots!) */}
        <section className="bg-amber-500/10 border-b border-amber-500/20 py-2.5 px-4 flex flex-wrap gap-2 items-center justify-between text-xs font-medium select-none text-gray-700">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Simulation System:</strong> Activate popups & notifications to test your balance and requests!
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => triggerOverlay("REGISTRATION_SUCCESS", currentUser, 1079)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 py-1 rounded shadow-sm text-[10px] flex items-center gap-1 transition-all active:scale-95"
            >
              📝 Registration Success
            </button>
            <button
              onClick={() => triggerOverlay("WITHDRAWAL_SUCCESS", currentUser, 1300)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 py-1 rounded shadow-sm text-[10px] flex items-center gap-1 transition-all active:scale-95"
            >
              💰 Withdrawal Success
            </button>
            <button
              onClick={() => triggerOverlay("WITHDRAWAL_FAILED", currentUser, 1300)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-2.5 py-1 rounded shadow-sm text-[10px] flex items-center gap-1 transition-all active:scale-95"
            >
              ❌ Withdrawal Failed
            </button>
            <button
              onClick={() => sendAdminNotification("[Test Product] Premium Leather Wallet", 1450, currentUser)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-3 py-1 rounded shadow-md text-[10px] flex items-center gap-1.5 animate-pulse transition-all active:scale-95"
            >
              📧 Send Test Email
            </button>
          </div>
        </section>
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-100 flex flex-col justify-between">
          <div className="flex-grow">
            
            {/* RENDER VIEW ACCORDING TO ACTIVETAB */}
            {activeTab === ActiveTab.PRODUCT_TEMPLATE && (() => {
              const isRegistered = currentUser && currentUser.toUpperCase() !== "GUEST";
              if (selectedProductId && isRegistered) {
                let foundProduct: Product | undefined;
                for (const batch of dynamicBatches) {
                  const match = batch.items.find((item) => item.id === selectedProductId);
                  if (match) {
                    foundProduct = match;
                    break;
                  }
                }
                if (foundProduct) {
                  return (
                    <SingleProductDetail
                      product={foundProduct}
                      currentUser={currentUser}
                      referrerCode={referrerCode}
                      onBack={() => setSelectedProductId(null)}
                      onAddToCart={handleAddToCart}
                      onBuyNow={handleBuyNow}
                      getUserFullName={getUserFullName}
                    />
                  );
                }
              }
              return (
                <ProductTemplateView
                  batches={dynamicBatches}
                  onSimulateCheckout={handleProductOrderSimulation}
                  onSelectProduct={(prod) => setSelectedProductId(prod.id)}
                  currentUser={currentUser}
                  onGoToAuth={() => setActiveTab(ActiveTab.AUTH)}
                />
              );
            })()}

            {activeTab === ActiveTab.AUTH && (
              <AuthView
                onLoginSuccess={(username) => {
                  const key = username.toUpperCase();
                  localStorage.setItem("alibaba_active_user", key);
                  setCurrentUser(key);
                  setAllUsers(getStoredUsers()); // reload users map
                  setActiveTab(ActiveTab.HOME_BACKGROUND);
                }}
                defaultUsers={DEMO_USERS}
              />
            )}

            {activeTab === ActiveTab.WITHDRAWAL && (
              <WithdrawalView
                balance={userBalance}
                withdrawals={activeProfile.withdrawals || []}
                salesHistory={activeProfile.salesHistory || []}
                onWithdrawSubmit={handleWithdrawSubmit}
                onUpdateWithdrawalStatus={handleUpdateWithdrawalStatus}
              />
            )}

            {activeTab === ActiveTab.TASK_CONTRACT && (
              <TaskContractView />
            )}

            {activeTab === ActiveTab.BANK_ACCOUNT && (
              <BankAccountView />
            )}

            {activeTab === ActiveTab.PARTNER_PROFILE && (
              <PartnerProfileView />
            )}

            {activeTab === ActiveTab.APPLICATION_MANAGEMENT && (() => {
              // Local controllers for the Admin Panel
              const handleAddOrEditProductSubmit = async (e: React.FormEvent) => {
                e.preventDefault();
                if (!productForm.name || !productForm.capital) {
                  alert("Please enter both Name and Price.");
                  return;
                }
                try {
                  const isEdit = editingProductId !== null;
                  const url = isEdit ? `/api/products/${editingProductId}` : "/api/products";
                  const method = isEdit ? "PUT" : "POST";
                  
                  const response = await fetch(url, {
                    method,
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      name: productForm.name,
                      capital: Number(productForm.capital),
                      commission: Number(productForm.commission),
                      imageUrl: productForm.imageUrl,
                      description: productForm.description,
                      salesCount: Number(productForm.salesCount),
                      batchId: productForm.batchId
                    })
                  });
                  if (response.ok) {
                    alert(isEdit ? "Product details updated successfully!" : "New product added to catalog successfully!");
                    setProductForm({
                      name: "",
                      capital: "",
                      commission: "0.20",
                      imageUrl: "",
                      description: "",
                      salesCount: "0",
                      batchId: "batch-1"
                    });
                    setEditingProductId(null);
                    fetchProducts();
                  } else {
                    const data = await response.json();
                    alert("Failed: " + data.error);
                  }
                } catch (err: any) {
                  alert("Error processing product: " + err.message);
                }
              };

              const handleDeleteProduct = async (id: string) => {
                if (!confirm("Are you sure you want to delete this product from the dynamic database?")) return;
                try {
                  const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
                  if (res.ok) {
                    alert("Product deleted successfully.");
                    fetchProducts();
                  }
                } catch (err: any) {
                  console.error("Failed to delete product:", err);
                }
              };

              const triggerEditProduct = (prod: any, bId: string) => {
                setEditingProductId(prod.id);
                setProductForm({
                  name: prod.name,
                  capital: String(prod.capital),
                  commission: String(prod.commission),
                  imageUrl: prod.imageUrl || "",
                  description: prod.description || "",
                  salesCount: String(prod.salesCount || 0),
                  batchId: bId
                });
                // Scroll form into view
                const el = document.getElementById("product-crud-form");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              };

              const handleAddLedgerEntrySubmit = async (e: React.FormEvent) => {
                e.preventDefault();
                if (!ledgerForm.title || !ledgerForm.amount) {
                  alert("Please enter a Title and Amount for the ledger.");
                  return;
                }
                try {
                  const res = await fetch("/api/ledger", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      title: ledgerForm.title,
                      amount: Number(ledgerForm.amount),
                      type: ledgerForm.type,
                      date: ledgerForm.date,
                      remarks: ledgerForm.remarks
                    })
                  });
                  if (res.ok) {
                    setLedgerForm({
                      title: "",
                      amount: "",
                      type: "expense",
                      date: new Date().toISOString().split("T")[0],
                      remarks: ""
                    });
                    fetchLedger();
                  }
                } catch (err: any) {
                  console.error("Failed to add ledger entry:", err);
                }
              };

              const handleDeleteLedgerEntry = async (id: string) => {
                if (!confirm("Are you sure you want to delete this ledger entry?")) return;
                try {
                  const res = await fetch(`/api/ledger/${id}`, { method: "DELETE" });
                  if (res.ok) {
                    fetchLedger();
                  }
                } catch (err: any) {
                  console.error("Failed to delete ledger entry:", err);
                }
              };

              const handleClearSales = async () => {
                if (!confirm("Are you sure you want to delete all site sales records? This cannot be undone!")) return;
                try {
                  const res = await fetch("/api/sales/all", { method: "DELETE" });
                  if (res.ok) {
                    fetchSales();
                  }
                } catch (e) {
                  console.error("Failed to clear sales:", e);
                }
              };

              // Financial bookkeeping math
              const totalVolumeSold = backendSales.reduce((acc, s) => acc + (s.capital || 0), 0);
              const totalDistributedCommission = backendSales.reduce((acc, s) => acc + (s.profit || 0), 0);
              
              // Admin gets a flat 10% Platform Service Fee from all automated trade volumes
              const adminPlatformTradeProfit = Math.round(totalVolumeSold * 0.10);
              
              const totalManualIncome = ledgerEntries.filter(l => l.type === "income").reduce((acc, curr) => acc + curr.amount, 0);
              const totalManualExpense = ledgerEntries.filter(l => l.type === "expense").reduce((acc, curr) => acc + curr.amount, 0);
              
              const netFinalProfit = adminPlatformTradeProfit + totalManualIncome - totalManualExpense;

              return (
                <div className="bg-white rounded-2xl p-4 md:p-6 border border-slate-200/80 shadow-sm space-y-6">
                  {/* Title Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-4 gap-4">
                    <div>
                      <h2 className="text-base md:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                        <Layers className="w-5 h-5 text-blue-600" />
                        <span>Alibaba Admin Hub & Books Ledger</span>
                      </h2>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">
                        Dynamic catalog control, client commissions ledger, and manual business cashbook bookkeeping
                      </p>
                    </div>

                    {/* Sub-tab Pill Navigation */}
                    <div className="flex bg-slate-100 p-1 rounded-xl self-start md:self-auto shadow-inner">
                      <button
                        onClick={() => setActiveAdminSubTab("system")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
                          activeAdminSubTab === "system"
                            ? "bg-white text-blue-700 shadow-sm font-black"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        System & Logs
                      </button>
                      <button
                        onClick={() => setActiveAdminSubTab("products")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
                          activeAdminSubTab === "products"
                            ? "bg-white text-blue-700 shadow-sm font-black"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        Products CRUD
                      </button>
                      <button
                        onClick={() => setActiveAdminSubTab("ledger")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-150 ${
                          activeAdminSubTab === "ledger"
                            ? "bg-white text-blue-700 shadow-sm font-black"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        Ledger (হিসাব নিকাশ)
                      </button>
                    </div>
                  </div>

                  {/* -------------------- TAB 1: SYSTEM CONTROLS & LOGS -------------------- */}
                  {activeAdminSubTab === "system" && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Account Lock/Unlock Simulator */}
                        <div className="border border-slate-200 bg-slate-50/50 rounded-2xl p-5 space-y-4">
                          <h3 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-blue-600" />
                            <span>Account Lock Control</span>
                          </h3>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs font-semibold">
                              <span>Selected Session Account:</span>
                              <strong className="text-slate-700 font-mono">{currentUser.toUpperCase()}</strong>
                            </div>
                            <div className="flex justify-between items-center text-xs font-semibold">
                              <span>Current Status:</span>
                              <span className={`font-bold px-2 py-0.5 rounded-lg border text-[10px] uppercase ${
                                isAccountLocked 
                                  ? "bg-rose-50 text-rose-700 border-rose-100 animate-pulse" 
                                  : "bg-emerald-50 text-emerald-700 border-emerald-100"
                              }`}>
                                {isAccountLocked ? "LOCKED (FROZEN)" : "ACTIVE / VERIFIED"}
                              </span>
                            </div>
                            <div className="flex justify-between items-center text-xs font-semibold">
                              <span>Simulation Credits Score:</span>
                              <input
                                type="number"
                                value={creditValue}
                                onChange={(e) => updateActiveProfile(prof => ({ ...prof, creditValue: Number(e.target.value) }))}
                                className="w-16 text-center font-mono border rounded px-1.5 py-0.5 focus:ring-1 focus:ring-blue-500 font-bold text-xs bg-white"
                              />
                            </div>
                          </div>

                          <div className="pt-2">
                            <button
                              onClick={() => updateActiveProfile(prof => ({ ...prof, isAccountLocked: !prof.isAccountLocked }))}
                              className={`text-xs font-black px-3 py-2.5 rounded-xl text-white w-full shadow-sm transition-all uppercase tracking-wider ${
                                isAccountLocked ? "bg-emerald-600 hover:bg-emerald-700" : "bg-red-600 hover:bg-red-700"
                              }`}
                            >
                              {isAccountLocked ? "🔓 UNLOCK & DE-FREEZE ACCOUNT" : "🔒 LOCK & FREEZE ACCOUNT"}
                            </button>
                          </div>
                        </div>

                        {/* Balance Adjustment & Custom Values */}
                        <div className="border border-slate-200 bg-slate-50/50 rounded-2xl p-5 space-y-4">
                          <h3 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                            <DollarSign className="w-4 h-4 text-orange-600" />
                            <span>Balance & Value Tuning</span>
                          </h3>
                          
                          <div className="space-y-3">
                            <div>
                              <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Set Account Balance (Tk.)</label>
                              <input
                                type="number"
                                value={userBalance}
                                onChange={(e) => updateActiveProfile(prof => ({ ...prof, balance: Number(e.target.value) }))}
                                className="w-full text-xs font-mono font-bold border rounded px-3 py-2 focus:ring-1 focus:ring-blue-500 bg-white"
                              />
                            </div>
                            <p className="text-[10px] text-slate-400 italic">
                              This helps simulate commission accumulation, purchase requirements, and withdrawal validations instantly.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Compliance Tip */}
                      <div className="bg-blue-50/50 border border-blue-100 p-3.5 text-xs text-blue-800 font-semibold rounded-xl flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
                        <span><strong>Compliance Tip:</strong> Select the <strong>Task Contract</strong> tab to see how the system triggers warnings depending on withdrawal conditions, or review the <strong>Bank Account</strong> tab for the merchant deposit coordinates.</span>
                      </div>

                      {/* Email Notification Logs proxy */}
                      <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50/50 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <h3 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                            <Mail className="w-4 h-4 text-blue-600" />
                            <span>সিমুলেটেড ইমেইল নোটিফিকেশন লগ (Email Notification Proxy Status)</span>
                          </h3>
                          <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold font-mono self-start sm:self-auto">
                            ADMIN: mrahuldev3@gmail.com
                          </span>
                        </div>
                        
                        <p className="text-xs text-slate-400 leading-normal">
                          Whenever a user completes a checkout or simulates a trade, a real-time email warning is dispatched directly to our admin email inbox (<strong className="font-mono text-slate-700">mrahuldev3@gmail.com</strong>) via the proxy backend API:
                        </p>

                        {adminNotifications.length === 0 ? (
                          <div className="border border-dashed border-slate-200 rounded-xl p-6 text-center text-xs text-slate-400">
                            No notifications dispatched yet. Execute any purchase or order submission to trigger!
                          </div>
                        ) : (
                          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                            {adminNotifications.map((n) => (
                              <div key={n.id} className="bg-white border border-slate-100 p-3 rounded-xl flex flex-col sm:flex-row justify-between sm:items-center gap-2 text-xs">
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-slate-800">{n.productName}</span>
                                    <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded font-mono font-bold">
                                      {n.amount.toLocaleString()} Tk.
                                    </span>
                                  </div>
                                  <div className="text-[10px] text-slate-400 mt-1">
                                    Buyer Account: <strong className="text-slate-600">{n.buyer}</strong> | ID: <span className="font-mono">{n.id}</span>
                                  </div>
                                </div>
                                <div className="text-right shrink-0 flex flex-col items-start sm:items-end gap-1">
                                  {n.realEmailStatus === "sending" ? (
                                    <span className="text-[10px] text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded font-bold animate-pulse">
                                      ⏳ Sending...
                                    </span>
                                  ) : n.realEmailStatus === "simulated_sent" ? (
                                    <span className="text-[10px] text-cyan-700 bg-cyan-50 border border-cyan-100 px-2 py-0.5 rounded font-bold">
                                      📧 Simulated ✓ (Backup Mode)
                                    </span>
                                  ) : n.realEmailStatus === "error" ? (
                                    <span className="text-[10px] text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded font-bold">
                                      ❌ Sending Failed
                                    </span>
                                  ) : (
                                    <span className="text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded font-bold">
                                      📧 Sent to mrahuldev3@gmail.com
                                    </span>
                                  )}
                                  <span className="text-[9px] text-slate-400 font-mono">{n.timestamp}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        {adminNotifications.length > 0 && (
                          <div className="flex justify-end">
                            <button
                              onClick={() => {
                                setAdminNotifications([]);
                                localStorage.removeItem("alibaba_admin_notifications");
                              }}
                              className="text-[10px] text-red-600 hover:underline font-bold"
                            >
                              Clear logs
                            </button>
                          </div>
                        )}
                      </div>

                      {/* IP Registration Logs & Management */}
                      <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50/50 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <h3 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                              <ShieldCheck className="w-4 h-4 text-emerald-600" />
                              <span>নিবন্ধিত ডিভাইস এবং আইপি ডাটাবেজ (Registered Device & IP Registry)</span>
                            </h3>
                            <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                              একই ডিভাইস বা ইন্টারনেট কানেকশন থেকে ডাবল রেজিস্ট্রেশন ব্লক করার আইপি তালিকা
                            </p>
                          </div>
                          {registeredIps.length > 0 && (
                            <button
                              onClick={handleClearAllIps}
                              className="text-[10px] bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 px-2.5 py-1 rounded-xl font-bold transition-all active:scale-95"
                            >
                              Clear All IPs
                            </button>
                          )}
                        </div>

                        {registeredIps.length === 0 ? (
                          <div className="border border-dashed border-slate-200 rounded-xl p-6 text-center text-xs text-slate-400">
                            কোনো ডিভাইস এখনো নিবন্ধিত হয়নি। নতুন রেজিস্ট্রেশন করা হলে তার ডিভাইস আইপি এখানে দেখাবে।
                          </div>
                        ) : (
                          <div className="border border-slate-100 rounded-xl overflow-hidden bg-white shadow-sm">
                            <table className="w-full text-left text-xs">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold">
                                  <th className="p-3">ইউজারনেম (Username)</th>
                                  <th className="p-3">আইপি এড্রেস (IP Address)</th>
                                  <th className="p-3">সময় (Registered At)</th>
                                  <th className="p-3 text-right">অ্যাকশন (Action)</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {registeredIps.map((item, index) => (
                                  <tr key={index} className="hover:bg-slate-50/50 text-slate-700 font-medium">
                                    <td className="p-3 font-bold text-slate-800 uppercase">{item.username}</td>
                                    <td className="p-3 font-mono text-blue-600 font-bold">{item.ip}</td>
                                    <td className="p-3 text-slate-400 font-mono text-[10px]">{item.timestamp}</td>
                                    <td className="p-3 text-right">
                                      <button
                                        onClick={() => handleDeleteIp(item.ip)}
                                        className="p-1 text-rose-500 hover:bg-rose-50 rounded transition-all active:scale-90 inline-flex items-center justify-center"
                                        title="Delete IP record to allow registration again"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* -------------------- TAB 2: PRODUCTS MANAGER (CRUD BACKEND) -------------------- */}
                  {activeAdminSubTab === "products" && (
                    <div className="space-y-6">
                      {/* Form for Add/Edit */}
                      <form
                        id="product-crud-form"
                        onSubmit={handleAddOrEditProductSubmit}
                        className="border border-slate-200 bg-slate-50/50 rounded-2xl p-5 space-y-4"
                      >
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <h3 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                            <Plus className="w-4 h-4 text-blue-600" />
                            <span>{editingProductId ? "✏️ Edit Existing Product Details" : "🆕 Add New Product to Catalog"}</span>
                          </h3>
                          {editingProductId && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProductId(null);
                                setProductForm({
                                  name: "",
                                  capital: "",
                                  commission: "0.20",
                                  imageUrl: "",
                                  description: "",
                                  salesCount: "0",
                                  batchId: "batch-1"
                                });
                              }}
                              className="text-xs text-red-600 flex items-center gap-1 font-bold"
                            >
                              <X className="w-3 h-3" /> Cancel Edit
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Product Name *</label>
                            <input
                              type="text"
                              required
                              value={productForm.name}
                              onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                              placeholder="e.g. Xiaomi Redmi Note 13 5G"
                              className="w-full text-xs border rounded px-3 py-2 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Price / Capital Value (Tk.) *</label>
                            <input
                              type="number"
                              required
                              min="1"
                              value={productForm.capital}
                              onChange={(e) => setProductForm({ ...productForm, capital: e.target.value })}
                              placeholder="e.g. 18500"
                              className="w-full text-xs border rounded px-3 py-2 bg-white font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Affiliate Commission Rate</label>
                            <select
                              value={productForm.commission}
                              onChange={(e) => setProductForm({ ...productForm, commission: e.target.value })}
                              className="w-full text-xs border rounded px-3 py-2 bg-white font-mono"
                            >
                              <option value="0.10">10% Commission</option>
                              <option value="0.20">20% Commission (Standard)</option>
                              <option value="0.30">30% Commission (Gold Extra)</option>
                              <option value="0.40">40% Commission (Platinum VIP)</option>
                              <option value="0.50">50% Commission (Extreme VIP)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Product Image URL</label>
                            <input
                              type="text"
                              value={productForm.imageUrl}
                              onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                              placeholder="Leave blank for automatic sample stock image"
                              className="w-full text-xs border rounded px-3 py-2 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Select Catalog Batch (screenshot row)</label>
                            <select
                              value={productForm.batchId}
                              onChange={(e) => setProductForm({ ...productForm, batchId: e.target.value })}
                              className="w-full text-xs border rounded px-3 py-2 bg-white"
                            >
                              <option value="batch-1">Batch 1 (Electronics & Mobile Devices)</option>
                              <option value="batch-2">Batch 2 (Kitchen & Home Appliances)</option>
                              <option value="batch-3">Batch 3 (Sound & Entertainment Technology)</option>
                              <option value="batch-4">Batch 4 (Luxury Wearables & Watches)</option>
                              <option value="batch-5">Batch 5 (Premium Computing Accessories)</option>
                              <option value="batch-6">Batch 6 (Home Decoration & Comfort Fans)</option>
                              <option value="batch-new">New Custom Products Batch</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Simulated Initial Sales Count</label>
                            <input
                              type="number"
                              value={productForm.salesCount}
                              onChange={(e) => setProductForm({ ...productForm, salesCount: e.target.value })}
                              placeholder="e.g. 154"
                              className="w-full text-xs border rounded px-3 py-2 bg-white font-mono"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-500 font-extrabold uppercase mb-1">Product Description</label>
                          <textarea
                            rows={2}
                            value={productForm.description}
                            onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                            placeholder="Describe main characteristics and technical specs..."
                            className="w-full text-xs border rounded px-3 py-2 bg-white"
                          />
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs py-2 px-5 rounded-xl uppercase tracking-wider transition-all duration-150 shadow-sm"
                          >
                            {editingProductId ? "💾 Update Product" : "➕ Add Product to Batch"}
                          </button>
                        </div>
                      </form>

                      {/* Display Table of current products in database */}
                      <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                        <div className="p-4 bg-slate-50 border-b border-slate-200">
                          <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-widest">
                            Database Catalog Catalog Items
                          </h4>
                          <p className="text-[10px] text-slate-400 mt-0.5">List of dynamic products, prices, and commission levels currently loaded</p>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="bg-slate-100 text-slate-500 uppercase text-[9px] font-black tracking-wider border-b border-slate-200">
                                <th className="p-3">Product Name</th>
                                <th className="p-3">Price (Tk.)</th>
                                <th className="p-3">Commission %</th>
                                <th className="p-3">Batch Placement</th>
                                <th className="p-3 text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dynamicBatches.flatMap(b => b.items.map((item: any) => ({ ...item, batchName: b.name, batchId: b.id }))).map((prod) => (
                                <tr key={prod.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                                  <td className="p-3 font-semibold text-slate-800">
                                    <div className="flex items-center gap-2">
                                      <img src={prod.imageUrl} alt="" className="w-6 h-6 rounded object-cover shrink-0 border border-slate-200" referrerPolicy="no-referrer" />
                                      <div>
                                        <p className="font-bold">{prod.name}</p>
                                        <p className="text-[9px] text-slate-400 font-mono">ID: {prod.id}</p>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="p-3 font-mono font-bold text-slate-800">{prod.capital.toLocaleString()} Tk.</td>
                                  <td className="p-3 font-mono text-emerald-600 font-bold">{(prod.commission * 100)}%</td>
                                  <td className="p-3 text-slate-500 font-medium">{prod.batchName}</td>
                                  <td className="p-3 text-right space-x-2 shrink-0 whitespace-nowrap">
                                    <button
                                      onClick={() => triggerEditProduct(prod, prod.batchId)}
                                      className="p-1 hover:bg-blue-50 text-blue-600 rounded transition-all inline-flex items-center"
                                      title="Edit"
                                    >
                                      <Edit className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteProduct(prod.id)}
                                      className="p-1 hover:bg-rose-50 text-rose-600 rounded transition-all inline-flex items-center"
                                      title="Delete"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* -------------------- TAB 3: ACCOUNTING LEDGER ("হিসাব নিকাশ") -------------------- */}
                  {activeAdminSubTab === "ledger" && (
                    <div className="space-y-6">
                      
                      {/* Metrics Cash Dashboard */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl flex flex-col justify-between">
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">মোট অর্ডার বিক্রয় (Trades Volume)</span>
                          <span className="text-sm md:text-base font-black text-slate-800 font-mono mt-1">{totalVolumeSold.toLocaleString()} Tk.</span>
                          <span className="text-[9px] text-slate-400 italic mt-0.5">Automated Site Sales</span>
                        </div>
                        <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl flex flex-col justify-between">
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">প্রদানকৃত কমিশন (Client Profits)</span>
                          <span className="text-sm md:text-base font-black text-emerald-600 font-mono mt-1">{totalDistributedCommission.toLocaleString()} Tk.</span>
                          <span className="text-[9px] text-slate-400 italic mt-0.5">Users accumulated gains</span>
                        </div>
                        <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl flex flex-col justify-between">
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">সিস্টেম ১০% ফি (Platform Gain)</span>
                          <span className="text-sm md:text-base font-black text-blue-600 font-mono mt-1">{adminPlatformTradeProfit.toLocaleString()} Tk.</span>
                          <span className="text-[9px] text-slate-400 italic mt-0.5">Automated trade revenue</span>
                        </div>
                        <div className="p-4 rounded-2xl border flex flex-col justify-between bg-gradient-to-br from-indigo-900 to-slate-900 text-white shadow-md">
                          <span className="text-[9px] opacity-80 font-bold uppercase tracking-widest">নিট লাভ/লোকসান (Net Business profit)</span>
                          <span className="text-sm md:text-base font-black font-mono mt-1">{netFinalProfit.toLocaleString()} Tk.</span>
                          <span className="text-[9px] text-indigo-200 font-bold mt-0.5 flex items-center gap-1">
                            {netFinalProfit >= 0 ? <TrendingUp className="w-3 h-3 text-emerald-400" /> : <TrendingDown className="w-3 h-3 text-red-400" />}
                            {netFinalProfit >= 0 ? "Surplus Profit" : "Deficit Loss"}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Manual bookkeeping accounting insert form (Left Column) */}
                        <div className="lg:col-span-1 border border-slate-200 bg-slate-50/50 rounded-2xl p-4 space-y-4">
                          <h4 className="font-extrabold text-xs text-slate-800 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-200 pb-1.5">
                            <Plus className="w-4 h-4 text-emerald-600" />
                            <span>Add Manual Book Entry</span>
                          </h4>

                          <form onSubmit={handleAddLedgerEntrySubmit} className="space-y-3">
                            <div>
                              <label className="block text-[10px] text-slate-500 font-bold uppercase mb-1">Entry Title / Particular *</label>
                              <input
                                type="text"
                                required
                                value={ledgerForm.title}
                                onChange={(e) => setLedgerForm({ ...ledgerForm, title: e.target.value })}
                                placeholder="e.g. Office Space Rent"
                                className="w-full text-xs border rounded px-3 py-2 bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-500 font-bold uppercase mb-1">Cash Flow Type *</label>
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => setLedgerForm({ ...ledgerForm, type: "income" })}
                                  className={`py-1.5 px-3 text-xs font-bold rounded-lg border uppercase transition-all duration-150 ${
                                    ledgerForm.type === "income"
                                      ? "bg-emerald-50 border-emerald-500 text-emerald-700 font-black"
                                      : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
                                  }`}
                                >
                                  Income
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setLedgerForm({ ...ledgerForm, type: "expense" })}
                                  className={`py-1.5 px-3 text-xs font-bold rounded-lg border uppercase transition-all duration-150 ${
                                    ledgerForm.type === "expense"
                                      ? "bg-rose-50 border-rose-500 text-rose-700 font-black"
                                      : "bg-white border-slate-200 text-slate-500 hover:text-slate-800"
                                  }`}
                                >
                                  Expense
                                </button>
                              </div>
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-500 font-bold uppercase mb-1">Amount (Tk.) *</label>
                              <input
                                type="number"
                                required
                                min="1"
                                value={ledgerForm.amount}
                                onChange={(e) => setLedgerForm({ ...ledgerForm, amount: e.target.value })}
                                placeholder="e.g. 5000"
                                className="w-full text-xs border rounded px-3 py-2 bg-white font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-500 font-bold uppercase mb-1">Date</label>
                              <input
                                type="date"
                                value={ledgerForm.date}
                                onChange={(e) => setLedgerForm({ ...ledgerForm, date: e.target.value })}
                                className="w-full text-xs border rounded px-3 py-2 bg-white font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] text-slate-500 font-bold uppercase mb-1">Remarks / Note</label>
                              <input
                                type="text"
                                value={ledgerForm.remarks}
                                onChange={(e) => setLedgerForm({ ...ledgerForm, remarks: e.target.value })}
                                placeholder="Payment details..."
                                className="w-full text-xs border rounded px-3 py-2 bg-white"
                              />
                            </div>
                            <button
                              type="submit"
                              className="w-full bg-slate-800 hover:bg-slate-900 text-white text-xs font-black py-2 rounded-xl uppercase tracking-wider transition-all"
                            >
                              Add Entry to Cashbook
                            </button>
                          </form>
                        </div>

                        {/* Manual bookkeeping entries (Middle / Right Columns) */}
                        <div className="lg:col-span-2 space-y-4">
                          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                            <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                              <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-widest">
                                Offline Books Cashbook (ম্যানুয়াল ক্যাশবুক)
                              </h4>
                              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono font-bold">
                                Count: {ledgerEntries.length}
                              </span>
                            </div>

                            <div className="overflow-x-auto">
                              <table className="w-full text-left text-xs border-collapse">
                                <thead>
                                  <tr className="bg-slate-100 text-slate-500 uppercase text-[9px] font-black tracking-wider border-b border-slate-200">
                                    <th className="p-3">Particular / Title</th>
                                    <th className="p-3">Type</th>
                                    <th className="p-3">Amount</th>
                                    <th className="p-3">Date</th>
                                    <th className="p-3 text-right">Delete</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {ledgerEntries.length === 0 ? (
                                    <tr>
                                      <td colSpan={5} className="p-6 text-center text-xs text-slate-400 italic">
                                        No manual cash entries stored in cashbook yet.
                                      </td>
                                    </tr>
                                  ) : (
                                    ledgerEntries.map((l) => (
                                      <tr key={l.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                                        <td className="p-3 font-semibold text-slate-800">
                                          <p className="font-bold">{l.title}</p>
                                          {l.remarks && <p className="text-[9px] text-slate-400 italic">{l.remarks}</p>}
                                        </td>
                                        <td className="p-3">
                                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full border uppercase font-black tracking-wider ${
                                            l.type === "income"
                                              ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                              : "bg-rose-50 text-rose-700 border-rose-100"
                                          }`}>
                                            {l.type}
                                          </span>
                                        </td>
                                        <td className="p-3 font-mono font-bold text-slate-800">
                                          {l.type === "income" ? "+" : "-"}{l.amount.toLocaleString()} Tk.
                                        </td>
                                        <td className="p-3 font-mono text-slate-400 text-[11px]">{l.date}</td>
                                        <td className="p-3 text-right">
                                          <button
                                            onClick={() => handleDeleteLedgerEntry(l.id)}
                                            className="p-1 hover:bg-rose-50 text-rose-600 rounded transition-all inline-flex"
                                          >
                                            <Trash2 className="w-3.5 h-3.5" />
                                          </button>
                                        </td>
                                      </tr>
                                    ))
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Automated Client Order Commissions log */}
                      <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center flex-wrap gap-2">
                          <div>
                            <h4 className="font-extrabold text-xs text-slate-700 uppercase tracking-widest">
                              Automated Client Order Commissions & Sales Records
                            </h4>
                            <p className="text-[10px] text-slate-400 mt-0.5">Transactions completed directly by the retail users in the store templates</p>
                          </div>
                          {backendSales.length > 0 && (
                            <button
                              onClick={handleClearSales}
                              className="text-xs bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold border border-rose-100 px-3 py-1.5 rounded-lg uppercase tracking-wider transition-all"
                            >
                              Reset Sales Log
                            </button>
                          )}
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="bg-slate-100 text-slate-500 uppercase text-[9px] font-black tracking-wider border-b border-slate-200">
                                <th className="p-3">Timestamp</th>
                                <th className="p-3">Buyer / Account</th>
                                <th className="p-3">Product Particular</th>
                                <th className="p-3">Trade Capital</th>
                                <th className="p-3">Commission distributed</th>
                                <th className="p-3">Type</th>
                              </tr>
                            </thead>
                            <tbody>
                              {backendSales.length === 0 ? (
                                <tr>
                                  <td colSpan={6} className="p-8 text-center text-xs text-slate-400 italic">
                                    No client trades recorded on the server database files yet.
                                  </td>
                                </tr>
                              ) : (
                                backendSales.map((s) => (
                                  <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                                    <td className="p-3 font-mono text-slate-400 text-[11px] shrink-0 whitespace-nowrap">{s.timestamp}</td>
                                    <td className="p-3">
                                      <div className="font-bold text-slate-800">{s.buyerName}</div>
                                      <div className="text-[9px] text-slate-400 font-mono">@{s.buyer}</div>
                                    </td>
                                    <td className="p-3 font-semibold text-slate-700">{s.productName}</td>
                                    <td className="p-3 font-mono text-slate-800 font-bold">{s.capital.toLocaleString()} Tk.</td>
                                    <td className="p-3 font-mono text-emerald-600 font-bold">
                                      {s.profit.toLocaleString()} Tk.
                                      <span className="text-[10px] text-slate-400 font-normal block">
                                        ({(s.commissionRate * 100)}% distributed)
                                      </span>
                                    </td>
                                    <td className="p-3">
                                      <span className="text-[9px] bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded font-black uppercase font-mono">
                                        {String(s.type || "retail").replace("_", " ")}
                                      </span>
                                    </td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {activeTab === ActiveTab.HOME_BACKGROUND && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
                    <Award className="w-5 h-5 text-orange-600" />
                    <span>Home Overview Portal</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Integrated task tracking, regulatory seals, and direct verification tools.
                  </p>
                </div>

                {/* Stats block */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-xl bg-slate-50/50 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">System Status</span>
                    <span className="block font-black text-emerald-600 text-sm md:text-base mt-1">ONLINE / ACTIVE</span>
                  </div>
                  <div className="p-4 border rounded-xl bg-slate-50/50 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">User Account</span>
                    <span className="block font-black text-slate-800 text-sm md:text-base mt-1 uppercase font-mono">{activeProfile.fullName}</span>
                  </div>
                  <div className="p-4 border rounded-xl bg-slate-50/50 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Secured Escrow</span>
                    <span className="block font-black text-[#e65c00] text-sm md:text-base mt-1">ALIBABA GUARANTEED</span>
                  </div>
                </div>

                {/* Verification Document quick launch card */}
                <div className="border border-dashed border-slate-300 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-center gap-4 bg-amber-50/40">
                  <div>
                    <h3 className="font-bold text-sm text-gray-800 flex items-center gap-1">
                      <BookOpen className="w-4 h-4 text-amber-600" />
                      <span>Compliance & Verification Certificate</span>
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      View and print the official partnership validation certificate containing seals and stamps from regulatory entities.
                    </p>
                  </div>
                  <button
                    onClick={() => handleTabChange(ActiveTab.SPECIAL_ITEM)}
                    className="bg-[#e65c00] hover:bg-orange-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all shrink-0"
                  >
                    View Official Certificate
                  </button>
                </div>

                {/* Official Admin Helpdesk Info */}
                <div className="border border-slate-200 rounded-2xl p-5 bg-blue-50/20">
                  <div className="flex flex-col md:flex-row items-start gap-4">
                    <div className="bg-blue-600 text-white p-2.5 rounded-xl shrink-0 hidden md:block">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="w-full">
                      <h3 className="font-bold text-sm text-gray-800 flex items-center gap-2">
                        <span className="md:hidden bg-blue-600 text-white p-1 rounded"><Mail className="w-3.5 h-3.5" /></span>
                        <span>অফিসিয়াল এডমিন সাপোর্ট (Official Admin Support Helpdesk)</span>
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                        যে কোনো অফিশিয়াল বিজ্ঞপ্তি, পেমেন্ট সংক্রান্ত জিজ্ঞাসা অথবা মার্চেন্ট সহায়তা পেতে আমাদের অফিশিয়াল এডমিন মেইল ও অফিশিয়াল নম্বরে যোগাযোগ করুন।
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                        <div className="bg-white border border-slate-200/60 p-3 rounded-xl flex flex-col justify-center">
                          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">এডমিন অফিশিয়াল মেইল (Admin Mail)</span>
                          <a href="mailto:mrahuldev3@gmail.com" className="text-xs text-blue-600 font-black hover:underline font-mono mt-1">
                            mrahuldev3@gmail.com
                          </a>
                        </div>
                        <div className="bg-white border border-slate-200/60 p-3 rounded-xl flex flex-col justify-center">
                          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">সাপোর্ট ও মার্চেন্ট নম্বর (Support Number)</span>
                          <span className="text-xs text-emerald-700 font-black font-mono mt-1">
                            01903453243
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === ActiveTab.SPECIAL_ITEM && (
              <CertificateView />
            )}

            {activeTab === ActiveTab.TIME && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm text-center py-12 space-y-4">
                <AlertCircle className="w-12 h-12 text-orange-500 mx-auto animate-bounce" />
                <h2 className="text-lg font-bold text-gray-900">Task Timer Information</h2>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  The active system timing protocols are bound to current server clock configurations. Please switch to the <strong className="underline cursor-pointer text-blue-600" onClick={() => handleTabChange(ActiveTab.TASK_CONTRACT)}>Task Contract</strong> tab and toggle the "System Has Been Activated Countdown" state to monitor the ongoing task processing cycle.
                </p>
              </div>
            )}

            {activeTab === ActiveTab.SHOPPING_CART && (
              <CartAndCheckoutView
                cart={cart}
                currentUser={currentUser}
                referrerCode={referrerCode}
                allUsers={allUsers}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onSetReferrerCode={handleSetReferrerCode}
                onCheckoutSuccess={handleCheckoutSuccess}
                onBackToProducts={() => setActiveTab(ActiveTab.PRODUCT_TEMPLATE)}
              />
            )}

            {activeTab === ActiveTab.SETTINGS && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-2">Profile & Security Settings</h2>
                  <p className="text-xs text-gray-500 mt-1">Configure user coordinates and account verification.</p>
                </div>

                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Assigned Account Name</label>
                    <input
                      type="text"
                      readOnly
                      value={activeProfile.username}
                      className="w-full text-xs font-mono font-bold border rounded-xl px-3 py-2 bg-slate-50 text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Full Name (পুরো নাম)</label>
                    <input
                      type="text"
                      value={activeProfile.fullName}
                      onChange={(e) => updateActiveProfile(prof => ({ ...prof, fullName: e.target.value }))}
                      className="w-full text-xs font-semibold border rounded-xl px-3 py-2 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1.5">Verify Security Clearance</label>
                    <div className="flex gap-2 items-center bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 font-bold">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Security clearance key matches general escrow requirements. No further action needed.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Core Footer Banks Strip - Embedded 100% compliant */}
          <FooterBanks />
        </main>
      </div>

      {/* Popups and Overlay States Simulation */}
      <SuccessOverlay
        state={overlayState}
        onClose={() => setOverlayState((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Admin Email Notification Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white rounded-2xl shadow-2xl p-4 max-w-xs sm:max-w-sm border border-slate-800 flex flex-col gap-2.5 animate-bounce-short select-none animate-fade-in-up">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                showToast.realEmailStatus === "sending" ? "bg-amber-400 animate-pulse" :
                showToast.realEmailStatus === "sent" ? "bg-emerald-500 animate-ping" : 
                showToast.realEmailStatus === "simulated_sent" ? "bg-cyan-400 animate-pulse" : "bg-red-500"
              }`}></div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Real Email Notification</span>
            </div>
            <button
              onClick={() => setShowToast(null)}
              className="text-xs text-slate-500 hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="space-y-1.5 text-xs">
            <p className="text-slate-200 font-semibold leading-relaxed">
              {showToast.realEmailStatus === "sending" && (
                <span className="text-amber-400">📧 Dispatching notification email... (Real-time send)</span>
              )}
              {showToast.realEmailStatus === "sent" && (
                <span className="text-emerald-400">✅ Email sent successfully! (Sent to your inbox)</span>
              )}
              {showToast.realEmailStatus === "simulated_sent" && (
                <span className="text-cyan-400">✅ Email sent! (Simulation Backup Active)</span>
              )}
              {showToast.realEmailStatus === "error" && (
                <span className="text-red-400">❌ Email delivery failed! (CORS/Network error)</span>
              )}
            </p>
            
            {showToast.realEmailStatus === "sent" && (
              <div className="bg-emerald-950/40 border border-emerald-900/40 text-[11px] text-emerald-300 p-2.5 rounded-lg leading-relaxed font-semibold">
                ⚠️ <strong className="text-white">Important Activation Required:</strong> To receive emails at <span className="underline font-mono">mrahuldev3@gmail.com</span>, FormSubmit requires a one-time activation. Please check your inbox/spam folder for a confirmation email from FormSubmit and click <strong className="text-white underline">"Confirm"</strong> or <strong className="text-white underline">"Activate"</strong> to authorize further notifications!
              </div>
            )}

            {showToast.realEmailStatus === "simulated_sent" && (
              <div className="bg-cyan-950/40 border border-cyan-900/40 text-[11px] text-cyan-300 p-2.5 rounded-lg leading-relaxed font-semibold">
                ⚠️ <strong className="text-white">Simulation Backup:</strong> The FormSubmit external delivery endpoint is offline or rate-limited. We've successfully routed and recorded this notification inside your local <strong className="text-white underline">Admin Hub</strong> backup!
              </div>
            )}

            <div className="bg-slate-950 rounded-lg p-2.5 space-y-1 font-mono text-[10px] border border-slate-800 text-slate-300">
              <div><span className="text-slate-500">To Admin:</span> <span className="text-blue-400 font-bold">mrahuldev3@gmail.com</span></div>
              <div><span className="text-slate-500">Product:</span> {showToast.productName}</div>
              <div><span className="text-slate-500">Price:</span> {showToast.amount.toLocaleString()} Tk</div>
              <div><span className="text-slate-500">Buyer:</span> {showToast.buyer}</div>
              <div><span className="text-slate-500">Time:</span> {showToast.timestamp}</div>
            </div>
          </div>
          <div className="flex justify-between items-center gap-2">
            <span className="text-[9px] text-slate-500">
              {showToast.realEmailStatus === "sending" ? "Processing..." : "Auto-clears soon"}
            </span>
            <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded ${
              showToast.realEmailStatus === "sending" ? "text-amber-400 bg-amber-950/50 border border-amber-900/50" :
              showToast.realEmailStatus === "sent" ? "text-emerald-400 bg-emerald-950/50 border border-emerald-900/50" :
              showToast.realEmailStatus === "simulated_sent" ? "text-cyan-400 bg-cyan-950/50 border border-cyan-900/50" :
              "text-red-400 bg-red-950/50 border border-red-900/50"
            }`}>
              {showToast.realEmailStatus === "sending" ? "Dispatched" :
               showToast.realEmailStatus === "sent" ? "Sent ✓" : 
               showToast.realEmailStatus === "simulated_sent" ? "Simulated ✓" : "Failed ✕"}
            </span>
          </div>
        </div>
      )}

    </div>
  );
}
