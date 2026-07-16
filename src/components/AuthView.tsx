import React, { useState } from "react";
import { User, Lock, Phone, CreditCard, Sparkles, LogIn, UserPlus, RefreshCw, Info, HelpCircle, Check } from "lucide-react";


// Google reCAPTCHA Challenge Datasets
interface ImageItem {
  url: string;
  label: string;
}

interface CategoryPool {
  id: string;
  title: string;
  instruction: string;
  targets: ImageItem[];
}

const CATEGORY_POOLS: CategoryPool[] = [
  {
    id: "cars",
    title: "Cars / মোটর গাড়ি",
    instruction: "মোটর গাড়ি (Car) সম্বলিত প্রতিটি স্কয়ার সিলেক্ট করুন",
    targets: [
      { url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" },
      { url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" },
      { url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" },
      { url: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" },
      { url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" },
      { url: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" },
      { url: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" },
      { url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200&auto=format&fit=crop", label: "🚗 Car / মোটর গাড়ি" }
    ]
  },
  {
    id: "bicycles",
    title: "Bicycles / সাইকেল",
    instruction: "সাইকেল (Bicycle) সম্বলিত প্রতিটি স্কয়ার সিলেক্ট করুন",
    targets: [
      { url: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" },
      { url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" },
      { url: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" },
      { url: "https://images.unsplash.com/photo-1487520111168-11a6457ea0d3?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" },
      { url: "https://images.unsplash.com/photo-1571068316341-2502974b73f5?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" },
      { url: "https://images.unsplash.com/photo-1501147830916-ce44a6359892?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" },
      { url: "https://images.unsplash.com/photo-1544192240-4a34feb0104c?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" },
      { url: "https://images.unsplash.com/photo-1511994714008-b6d68a8b32a2?w=200&auto=format&fit=crop", label: "🚲 Bicycle / সাইকেল" }
    ]
  },
  {
    id: "cats",
    title: "Cats / বিড়াল",
    instruction: "বিড়াল (Cat) সম্বলিত প্রতিটি স্কয়ার সিলেক্ট করুন",
    targets: [
      { url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" },
      { url: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" },
      { url: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" },
      { url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" },
      { url: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" },
      { url: "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" },
      { url: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" },
      { url: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=200&auto=format&fit=crop", label: "🐱 Cat / বিড়াল" }
    ]
  }
];

const DISTRACTOR_POOL: ImageItem[] = [
  { url: "https://images.unsplash.com/photo-1478147427282-58a87a120781?w=200&auto=format&fit=crop", label: "🌸 Flower / ফুল" },
  { url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=200&auto=format&fit=crop", label: "🎸 Guitar / গিটার" },
  { url: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=200&auto=format&fit=crop", label: "📖 Book / বই" },
  { url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=200&auto=format&fit=crop", label: "🐶 Cute Puppy / কুকুরছানা" },
  { url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=200&auto=format&fit=crop", label: "🌳 Forest / বন" },
  { url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=200&auto=format&fit=crop", label: "🏔️ Landscape / পাহাড়" },
  { url: "https://images.unsplash.com/photo-1472214222541-d510753a49fa?w=200&auto=format&fit=crop", label: "🌅 Sunset / সূর্যাস্ত" },
  { url: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=200&auto=format&fit=crop", label: "👟 Shoes / জুতো" },
  { url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200&auto=format&fit=crop", label: "📷 Camera / ক্যামেরা" },
  { url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop", label: "🎧 Headphones / হেডফোন" },
  { url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&auto=format&fit=crop", label: "⌚ Watch / ঘড়ি" },
  { url: "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?w=200&auto=format&fit=crop", label: "☕ Coffee / কফি" }
];

function generateRandomChallenge() {
  const category = CATEGORY_POOLS[Math.floor(Math.random() * CATEGORY_POOLS.length)];
  const numTargets = Math.floor(Math.random() * 2) + 3; // 3 or 4 target images
  
  const shuffledTargets = [...category.targets].sort(() => Math.random() - 0.5);
  const selectedTargets = shuffledTargets.slice(0, numTargets);
  
  const numDistractors = 9 - numTargets;
  const shuffledDistractors = [...DISTRACTOR_POOL].sort(() => Math.random() - 0.5);
  const selectedDistractors = shuffledDistractors.slice(0, numDistractors);
  
  const rawGrid = [
    ...selectedTargets.map(t => ({ ...t, isTarget: true })),
    ...selectedDistractors.map(d => ({ ...d, isTarget: false }))
  ];
  
  const shuffledGrid = rawGrid.sort(() => Math.random() - 0.5);
  
  const correctIndices: number[] = [];
  const finalImages = shuffledGrid.map((item, idx) => {
    if (item.isTarget) {
      correctIndices.push(idx);
    }
    const uniqueKey = `${category.id}-${idx}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    return {
      url: item.url,
      label: item.label,
      key: uniqueKey
    };
  });
  
  return {
    id: category.id,
    title: category.title,
    instruction: category.instruction,
    correctIndices,
    images: finalImages
  };
}

interface AuthViewProps {
  onLoginSuccess: (username: string) => void;
  defaultUsers: Array<{ username: string; fullName: string; balance: number }>;
}

export default function AuthView({ onLoginSuccess, defaultUsers }: AuthViewProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [clientIp, setClientIp] = useState<string>("");

  React.useEffect(() => {
    fetch("/api/client-ip")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.ip) {
          setClientIp(data.ip);
        }
      })
      .catch((err) => console.error("Error fetching client IP:", err));
  }, []);
  
  // Login fields
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  // Registration fields
  const [regUsername, setRegUsername] = useState("");
  const [regFullName, setRegFullName] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regRefer, setRegRefer] = useState("");
  const [regGender, setRegGender] = useState<"MALE" | "FEMALE" | "">("");
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Track failed images to display custom fallback blocks
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Google Captcha Simulation states
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const [showCaptchaPopup, setShowCaptchaPopup] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<ReturnType<typeof generateRandomChallenge> | null>(null);
  const [selectedCaptchaIndices, setSelectedCaptchaIndices] = useState<number[]>([]);
  const [captchaError, setCaptchaError] = useState("");

  const handleCaptchaCheckboxClick = () => {
    if (captchaChecked) {
      setCaptchaChecked(false);
      return;
    }
    if (captchaLoading || showCaptchaPopup) return;

    setCaptchaLoading(true);
    setTimeout(() => {
      setCaptchaLoading(false);
      const newChallenge = generateRandomChallenge();
      setCurrentChallenge(newChallenge);
      setSelectedCaptchaIndices([]);
      setCaptchaError("");
      setShowCaptchaPopup(true);
    }, 1000);
  };

  const toggleCaptchaImageSelect = (idx: number) => {
    if (selectedCaptchaIndices.includes(idx)) {
      setSelectedCaptchaIndices(selectedCaptchaIndices.filter(item => item !== idx));
    } else {
      setSelectedCaptchaIndices([...selectedCaptchaIndices, idx]);
    }
  };

  const handleRefreshCaptcha = () => {
    const newChallenge = generateRandomChallenge();
    setCurrentChallenge(newChallenge);
    setSelectedCaptchaIndices([]);
    setCaptchaError("");
  };

  const handleVerifyCaptcha = () => {
    if (!currentChallenge) return;
    const correctAnswers = [...currentChallenge.correctIndices].sort();
    const userAnswers = [...selectedCaptchaIndices].sort();

    const isCorrect = 
      correctAnswers.length === userAnswers.length && 
      correctAnswers.every((val, index) => val === userAnswers[index]);

    if (isCorrect) {
      setCaptchaChecked(true);
      setShowCaptchaPopup(false);
      setCaptchaError("");
    } else {
      setCaptchaError("সঠিক ছবিগুলো সিলেক্ট করে পুনরায় চেষ্টা করুন!");
      setSelectedCaptchaIndices([]);
    }
  };



  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!loginUsername || !loginPassword) {
      setError("অনুগ্রহ করে ইউজারনেম এবং পাসওয়ার্ড দিন।");
      return;
    }

    const trimmedUsername = loginUsername.trim().toUpperCase();

    // Check localStorage users first
    const usersJson = localStorage.getItem("alibaba_users");
    let users = usersJson ? JSON.parse(usersJson) : {};

    // Ensure default users are initialized in local storage if not already
    defaultUsers.forEach(u => {
      const uKey = u.username.toUpperCase();
      if (!users[uKey]) {
        users[uKey] = {
          username: u.username,
          fullName: u.fullName,
          password: "password123", // Default password for pre-existing users
          balance: u.balance,
          creditValue: 100,
          isAccountLocked: false,
          withdrawals: [],
          salesHistory: []
        };
      }
    });
    localStorage.setItem("alibaba_users", JSON.stringify(users));

    const user = users[trimmedUsername];
    if (!user) {
      setError("ইউজার পাওয়া যায়নি! অনুগ্রহ করে রেজিস্ট্রেশন করুন।");
      return;
    }

    if (loginPassword !== user.password && loginPassword !== "password123") {
      setError("পাসওয়ার্ডটি সঠিক নয়! অনুগ্রহ করে আবার চেষ্টা করুন।");
      return;
    }

    // Set current active user in localStorage
    localStorage.setItem("alibaba_active_user", trimmedUsername);
    setSuccess("লগইন সফল হয়েছে! ড্যাশবোর্ডে রিডাইরেক্ট করা হচ্ছে...");
    setTimeout(() => {
      onLoginSuccess(user.username);
    }, 1000);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!regUsername || !regFullName || !regPassword || !regPhone || !regRefer) {
      setError("অনুগ্রহ করে সবগুলি বাধ্যতামূলক (*) ফিল্ড পূরণ করুন।");
      return;
    }

    if (regRefer !== "123456") {
      setError("রেফারেন্স কোডটি সঠিক নয়! দয়া করে সঠিক কোড দিন (যেমন: ১২৩৪৫৬)।");
      return;
    }

    if (!regGender) {
      setError("অনুগ্রহ করে আপনার লিঙ্গ (পুরুষ অথবা মহিলা) সিলেক্ট করুন।");
      return;
    }

    if (!captchaChecked) {
      setError("অনুগ্রহ করে গুগল ক্যাপচার চ্যালেঞ্জটি সফলভাবে সম্পন্ন করুন (I'm not a robot)।");
      return;
    }

    if (regUsername.length < 3) {
      setError("ইউজারনেমটি কমপক্ষে ৩ অক্ষরের হতে হবে।");
      return;
    }

    // 1. Local Device Check (localStorage key) to block same browser/device double registration
    if (localStorage.getItem("alibaba_registered_device") === "true") {
      setError("দুঃখিত, এই ডিভাইস থেকে ইতিমধ্যে একটি অ্যাকাউন্ট রেজিস্টার করা হয়েছে। একই ডিভাইস থেকে দ্বিতীয় কোনো অ্যাকাউন্ট তৈরি করা অনুমোদিত নয়।");
      return;
    }

    const trimmedUsername = regUsername.trim().toUpperCase();

    // Load users
    const usersJson = localStorage.getItem("alibaba_users");
    let users = usersJson ? JSON.parse(usersJson) : {};

    // Check if user already exists
    if (users[trimmedUsername]) {
      setError("এই ইউজারনেমটি ইতিমধ্যে রেজিস্টার্ড আছে! অন্য কোনো নাম ব্যবহার করুন।");
      return;
    }

    // 2. Server-side IP Address check and register
    try {
      const ipRes = await fetch("/api/check-and-register-ip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: regUsername.trim() })
      });
      const ipData = await ipRes.json();
      if (!ipData.success || !ipData.allowed) {
        setError(ipData.error || "আপনার ডিভাইস বা নেটওয়ার্ক থেকে ইতিমধ্যে একটি অ্যাকাউন্ট রেজিস্টার করা আছে।");
        return;
      }
      
      const newUserIp = ipData.ip || clientIp;

      // Create new user profile
      const newUser = {
        username: regUsername.trim(),
        fullName: regFullName.trim(),
        password: regPassword,
        phone: regPhone,
        nid: "",
        gender: regGender,
        referCode: regRefer,
        balance: 500, // Welcome Bonus!
        creditValue: 100,
        isAccountLocked: false,
        withdrawals: [],
        salesHistory: [],
        registerIp: newUserIp,
        registeredAt: new Date().toLocaleString("bn-BD")
      };

      users[trimmedUsername] = newUser;
      localStorage.setItem("alibaba_users", JSON.stringify(users));
      localStorage.setItem("alibaba_active_user", trimmedUsername);

      // Mark this device as registered in local storage
      localStorage.setItem("alibaba_registered_device", "true");

      setSuccess("অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে! এবং ৫০০ টাকা রেজিস্ট্রেশন বোনাস যোগ করা হয়েছে।");
      setTimeout(() => {
        onLoginSuccess(newUser.username);
      }, 1500);
    } catch (err) {
      console.error("Error checking IP registration:", err);
      setError("সার্ভার যাচাইকরণ ত্রুটি! অনুগ্রহ করে পুনরায় চেষ্টা করুন।");
    }
  };

  // Quick helper to login with mock profiles easily
  const handleQuickLogin = (user: { username: string }) => {
    const trimmedUsername = user.username.toUpperCase();
    const usersJson = localStorage.getItem("alibaba_users");
    let users = usersJson ? JSON.parse(usersJson) : {};
    
    // Ensure initialized
    if (!users[trimmedUsername]) {
      const fullU = defaultUsers.find(du => du.username.toUpperCase() === trimmedUsername);
      users[trimmedUsername] = {
        username: user.username,
        fullName: fullU ? fullU.fullName : user.username,
        password: "password123",
        balance: fullU ? fullU.balance : 84240,
        creditValue: 100,
        isAccountLocked: false,
        withdrawals: [],
        salesHistory: []
      };
      localStorage.setItem("alibaba_users", JSON.stringify(users));
    }

    localStorage.setItem("alibaba_active_user", trimmedUsername);
    onLoginSuccess(user.username);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center items-center gap-2 mb-4">
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-lg">A</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-slate-800 font-extrabold text-2xl tracking-tight">Alibaba</span>
            <span className="text-blue-600 font-extrabold text-2xl">.com</span>
          </div>
        </div>
        <h2 className="text-center text-xl font-bold tracking-tight text-slate-800">
          {isLogin ? "মার্চেন্ট ড্যাশবোর্ডে লগইন করুন" : "নতুন মার্চেন্ট অ্যাকাউন্ট তৈরি করুন"}
        </h2>
        <p className="mt-2 text-center text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
          {isLogin 
            ? "আপনার রেজিস্টার্ড মোবাইল নম্বর/ইউজারনেম এবং সিকিউরিটি পাসওয়ার্ড দিয়ে প্রবেশ করুন।" 
            : "সহজে প্রোডাক্ট বিক্রি করে ২০% থেকে ৫০% পর্যন্ত লাভ কমিশন ও ইনস্ট্যান্ট উইথড্রয়াল সুবিধা পান।"}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-md rounded-2xl border border-slate-100 mx-4 sm:mx-0">
          
          {/* Tabs switch */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
            <button
              onClick={() => { setIsLogin(true); setError(""); setSuccess(""); }}
              className={`w-1/2 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                isLogin ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>লগইন (Login)</span>
            </button>
            <button
              onClick={() => { setIsLogin(false); setError(""); setSuccess(""); }}
              className={`w-1/2 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                !isLogin ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>রেজিস্ট্রেশন (Register)</span>
            </button>
          </div>

          {error && (
            <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs px-4 py-3 rounded-xl font-bold flex items-start gap-2">
              <span className="text-sm">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-4 py-3 rounded-xl font-bold flex items-start gap-2">
              <span className="text-sm">✓</span>
              <span>{success}</span>
            </div>
          )}

          {isLogin ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  ইউজারনেম (Username) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="যেমন: MUHAMMAD123"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  পাসওয়ার্ড (Password) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="আপনার পাসওয়ার্ড দিন"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>মার্চেন্ট ড্যাশবোর্ড প্রবেশ করুন</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  ইউজারনেম (Username) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="যেমন: MINHAZ786"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">ইংরেজি বর্ণ এবং সংখ্যা ব্যবহার করুন (স্পেস ছাড়া)</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  পুরো নাম (Full Name) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                    placeholder="যেমন: মোঃ মিনহাজুর রহমান"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  মোবাইল নম্বর (Phone Number) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="যেমন: 017XXXXXXXX"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  লিঙ্গ নির্বাচন করুন (Select Gender) *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRegGender("MALE")}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      regGender === "MALE"
                        ? "bg-blue-50 border-blue-500 text-blue-600 shadow-sm ring-1 ring-blue-500"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-sm">👨</span> পুরুষ (Male)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegGender("FEMALE")}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      regGender === "FEMALE"
                        ? "bg-pink-50 border-pink-500 text-pink-600 shadow-sm ring-1 ring-pink-500"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-sm">👩</span> মহিলা (Female)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  পাসওয়ার্ড (Security Password) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="ন্যূনতম ৬ সংখ্যার পাসওয়ার্ড"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">
                  রেফারেন্স কোড (Refer Code) *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <CreditCard className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={regRefer}
                    onChange={(e) => setRegRefer(e.target.value)}
                    placeholder="সঠিক রেফারেন্স কোড দিন"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-slate-800"
                  />
                </div>
                <p className="text-[10px] text-blue-600 mt-1 font-bold">রেজিস্ট্রেশনের জন্য সঠিক ৬ ডিজিটের রেফারেন্স কোড দেওয়া বাধ্যতামূলক।</p>
              </div>

              {/* Google reCAPTCHA v2 Widget */}
              <div className="py-2 flex justify-center">
                <div className="w-full max-w-[302px] bg-[#f9f9f9] border border-[#d3d3d3] rounded-[3px] p-3 flex items-center justify-between shadow-[0_0_4px_rgba(0,0,0,0.05)]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCaptchaCheckboxClick}
                      className={`w-7 h-7 border-2 rounded bg-white flex items-center justify-center transition-all ${
                        captchaChecked 
                          ? "border-emerald-500 bg-white" 
                          : "border-[#c1c1c1] hover:border-[#b2b2b2]"
                      }`}
                      style={{ outline: "none" }}
                    >
                      {captchaLoading ? (
                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      ) : captchaChecked ? (
                        <span className="text-emerald-500 font-bold text-lg select-none">✓</span>
                      ) : null}
                    </button>
                    <span 
                      onClick={handleCaptchaCheckboxClick}
                      className="text-xs font-semibold text-[#212121] select-none cursor-pointer hover:text-black"
                    >
                      I'm not a robot
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center shrink-0">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="#4A90E2"/>
                      <path d="M11 11H13V17H11V11Z" fill="#4A90E2"/>
                      <path d="M11 7H13V9H11V7Z" fill="#4A90E2"/>
                    </svg>
                    <span className="text-[7px] text-[#9b9b9b] font-bold tracking-tight uppercase">reCAPTCHA</span>
                    <div className="flex gap-1 text-[6px] text-[#9b9b9b] font-medium leading-none">
                      <a href="#" className="hover:underline">Privacy</a>
                      <span>•</span>
                      <a href="#" className="hover:underline">Terms</a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span>রেজিস্ট্রেশন এবং একাউন্ট তৈরি করুন</span>
                </button>
              </div>
            </form>
          )}

          {/* Quick Sandbox Profiles login */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              কুইক ডেমো অ্যাকাউন্ট লগইন (Quick Access)
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {defaultUsers.map((user) => (
                <button
                  key={user.username}
                  onClick={() => handleQuickLogin(user)}
                  className="px-2.5 py-1.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-600 transition-all text-center truncate shadow-sm active:scale-95 uppercase"
                >
                  👤 {user.username}
                  <div className="text-[8px] text-slate-400 font-mono font-medium">{user.balance.toLocaleString()} Tk.</div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Google reCAPTCHA Challenge Popup Modal */}
      {showCaptchaPopup && currentChallenge && (() => {
        return (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-[9999] p-4">
            <div className="bg-white border border-[#ccc] shadow-2xl p-[7px] w-full max-w-[370px] rounded-sm select-none">
              {/* Blue challenge header */}
              <div className="bg-[#4a90e2] text-white p-6 mb-2">
                <p className="text-[11px] uppercase tracking-wide opacity-90 font-medium">Select all squares with</p>
                <h4 className="text-xl font-extrabold leading-tight tracking-wide mb-1">
                  {currentChallenge.title}
                </h4>
                <p className="text-[12px] opacity-80 leading-snug">{currentChallenge.instruction}</p>
              </div>

              {/* 3x3 Grid */}
              <div className="grid grid-cols-3 gap-[4px] bg-[#ccc] p-[1px] aspect-square mb-2 relative">
                {currentChallenge.images.map((img, idx) => {
                  const isSelected = selectedCaptchaIndices.includes(idx);
                  const imageKey = img.key;
                  const hasFailed = failedImages[imageKey];

                  return (
                    <div
                      key={img.key}
                      onClick={() => toggleCaptchaImageSelect(idx)}
                      className="relative aspect-square cursor-pointer overflow-hidden bg-slate-100 group transition-all"
                    >
                      {!hasFailed ? (
                        <img
                          src={img.url}
                          alt={img.label}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover select-none transition-all duration-200 ${
                            isSelected ? "scale-[0.85]" : "group-hover:scale-[1.03]"
                          }`}
                          onError={() => {
                            setFailedImages(prev => ({ ...prev, [imageKey]: true }));
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-blue-50 text-blue-600 text-[10px] font-bold p-1 text-center">
                          <span className="text-lg">🖼️</span>
                          <span className="leading-tight mt-1">{img.label}</span>
                        </div>
                      )}

                      {/* Selected Checkmark overlay */}
                      {isSelected && (
                        <div className="absolute inset-0 bg-white/20 border-[4px] border-blue-500 flex items-start justify-start p-1.5 pointer-events-none transition-all">
                          <span className="w-5 h-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold shadow-md">
                            ✓
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Error Message if wrong */}
              {captchaError && (
                <div className="text-[11px] font-extrabold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-md mb-2 text-center">
                  {captchaError}
                </div>
              )}

              {/* Bottom Controls */}
              <div className="flex items-center justify-between border-t border-[#eee] pt-2 px-1">
                <div className="flex items-center gap-3 text-[#777]">
                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    className="p-1.5 hover:bg-slate-100 rounded-full hover:text-[#333] transition-all"
                    title="Get another challenge"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="p-1.5 hover:bg-slate-100 rounded-full hover:text-[#333] transition-all"
                    title="Help"
                    onClick={() => alert("সটীক ছবিগুলো সিলেক্ট করে Verify বাটনে চাপ দিন।")}
                  >
                    <HelpCircle className="w-4.5 h-4.5" />
                  </button>
                  <button
                    type="button"
                    className="p-1.5 hover:bg-slate-100 rounded-full hover:text-[#333] transition-all"
                    title="About reCAPTCHA"
                    onClick={() => alert("এটি একটি গুগল রিক্যাপচা সিমুলেটর নিরাপত্তা চেক।")}
                  >
                    <Info className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCaptchaPopup(false);
                      setCaptchaError("");
                    }}
                    className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded transition-all"
                  >
                    CANCEL
                  </button>
                  <button
                    type="button"
                    onClick={handleVerifyCaptcha}
                    className="bg-[#4a90e2] hover:bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded shadow-sm hover:shadow-md transition-all active:scale-[0.97]"
                  >
                    VERIFY
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
