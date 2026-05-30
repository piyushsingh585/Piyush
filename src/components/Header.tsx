import React, { useState, useEffect, useRef } from "react";
import { Search, ShoppingCart, Barcode, Mic, Bell, Sparkles, LogIn, Database, Wallet, Smartphone, Menu, X, Check } from "lucide-react";
import { CartItem, Product } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cart: CartItem[];
  walletBalance: number;
  alertsCount: number;
  onSearchSubmit: (query: string) => void;
  onBarcodeScanSimulated: (product: Product) => void;
  onVoiceSearchSimulated: (query: string) => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  cart,
  walletBalance,
  alertsCount,
  onSearchSubmit,
  onBarcodeScanSimulated,
  onVoiceSearchSimulated
}: HeaderProps) {
  const [searchVal, setSearchVal] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [barcodeModalOpen, setBarcodeModalOpen] = useState(false);
  const [voiceSearchActive, setVoiceSearchActive] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Calculate cart items count
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Handle outside click for autocomplete
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch autocompletion data from our server API dynamically
  useEffect(() => {
    if (searchVal.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/autocomplete?query=${encodeURIComponent(searchVal)}`);
        const data = await res.json();
        setSuggestions(data.suggestions || []);
      } catch (err) {
        console.error("Autocomplete fetch error:", err);
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [searchVal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      onSearchSubmit(searchVal);
      setShowSuggestions(false);
      setActiveTab("search");
    }
  };

  const handleSuggestionClick = (val: string) => {
    setSearchVal(val);
    onSearchSubmit(val);
    setShowSuggestions(false);
    setActiveTab("search");
  };

  const startVoiceSimulation = () => {
    setVoiceSearchActive(true);
    setVoiceText("Listening for grocery items...");
    
    // Step 1: Simulate detecting audio speech
    setTimeout(() => {
      setVoiceText('Detecting: "Chakki Atta, Milk, and Desi tomato"');
    }, 1500);

    // Step 2: Finalize search query
    setTimeout(() => {
      setVoiceSearchActive(false);
      setSearchVal("Atta Milk Tomato");
      onVoiceSearchSimulated("Atta Milk Tomato");
      setActiveTab("search");
    }, 3000);
  };

  const triggerMockBarcode = async () => {
    // Fetches fresh tomatoes as standard barcode mock scan demo
    try {
      const res = await fetch("/api/products/prod-tomato");
      const data = await res.json();
      if (data.product) {
        onBarcodeScanSimulated(data.product);
        setBarcodeModalOpen(false);
        setActiveTab("search");
      }
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-gray-200/80 bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => setActiveTab("home")}>
            <div className="bg-emerald-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md shadow-emerald-600/20">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-xl tracking-tight text-gray-900 block leading-none">
                PriceKart <span className="text-emerald-600">AI</span>
              </span>
              <span className="text-[10px] font-sans text-gray-500 font-medium tracking-wide gap-1 items-center flex">
                <Smartphone className="h-2 w-2 text-rose-500" /> INSTANT COMPARE APP
              </span>
            </div>
          </div>

          {/* Core AI Smart Search Interface */}
          <form onSubmit={handleSubmit} className="relative flex-1 max-w-lg hidden md:block">
            <div className="relative">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => {
                  setSearchVal(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search tomatoes, Amul butter, Fortune Atta, milk... (Hindi & English)"
                className="w-full bg-slate-50/80 border border-slate-200/90 rounded-2xl pl-10 pr-24 py-2 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all text-gray-800 shadow-sm"
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              
              <div className="absolute right-2 top-1.5 flex items-center gap-1">
                <button
                  type="button"
                  title="Voice Search Helper"
                  onClick={startVoiceSimulation}
                  className="p-1 text-slate-500 hover:text-emerald-600 transition-colors rounded-lg hover:bg-slate-100"
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  title="Simulate Barcode Scan"
                  onClick={() => setBarcodeModalOpen(true)}
                  className="p-1 text-slate-500 hover:text-indigo-600 transition-colors rounded-lg hover:bg-indigo-50"
                >
                  <Barcode className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Smart Autocomplete Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  ref={suggestionsRef}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-100 rounded-xl shadow-xl overflow-hidden z-50 text-sm"
                >
                  {suggestions.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSuggestionClick(item)}
                      className="w-full px-4 py-2.5 text-left text-gray-700 hover:bg-slate-50 border-b border-slate-50 last:border-0 flex items-center gap-2 transition-colors font-sans"
                    >
                      <Search className="h-3 w-3 text-slate-400 shrink-0" />
                      <span>{item}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* Right Navigation & Status Chips */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Tab navigation headers */}
            <button
              onClick={() => setActiveTab("home")}
              className={`hidden lg:block px-3 py-1.5 text-sm font-medium rounded-xl transition-all ${
                activeTab === "home" ? "bg-emerald-50 text-emerald-700 font-semibold" : "text-gray-600 hover:text-gray-900 hover:bg-slate-50"
              }`}
            >
              Compare
            </button>
            <button
              onClick={() => setActiveTab("assistant")}
              className={`hidden sm:flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-xl transition-all ${
                activeTab === "assistant" ? "bg-purple-50 text-purple-700 font-semibold animate-pulse" : "text-gray-600 hover:text-purple-600 hover:bg-purple-50/20"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> AI Chat
            </button>
            <button
              onClick={() => setActiveTab("offers")}
              className={`hidden lg:block px-3 py-1.5 text-sm font-medium rounded-xl transition-all ${
                activeTab === "offers" ? "bg-yellow-50 text-yellow-800 font-semibold" : "text-gray-600 hover:text-gray-900 hover:bg-slate-50"
              }`}
            >
              Coupons
            </button>

            {/* Wallet Cash Balance indicator */}
            <button 
              onClick={() => setActiveTab("offers")}
              className="flex items-center gap-1 bg-yellow-50/80 hover:bg-yellow-100 border border-yellow-200/50 text-amber-800 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold cursor-pointer transition-all"
            >
              <Wallet className="h-3.5 w-3.5 text-amber-600" />
              <span>₹{walletBalance.toFixed(1)}</span>
            </button>

            {/* Wishlist Active Alerts */}
            <button
              onClick={() => setActiveTab("wishlist")}
              className="relative p-2 text-slate-600 hover:text-rose-600 hover:bg-rose-50/30 rounded-xl transition-colors shrink-0"
              title="Price alerts"
            >
              <Bell className="h-5 w-5" />
              {alertsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 bg-rose-500 rounded-full ring-2 ring-white"></span>
              )}
            </button>

            {/* Compare Cart Basket Trigger */}
            <button
              onClick={() => setActiveTab("cart")}
              className="relative flex items-center justify-center p-2 text-slate-800 bg-slate-100/80 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-all cursor-pointer"
              title="Show cart comparison"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white font-mono text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin toggle gateway */}
            <button
              onClick={() => setActiveTab("admin")}
              className={`p-2 rounded-xl transition-all ${
                activeTab === "admin" ? "bg-indigo-50 text-indigo-700 border border-indigo-200" : "text-slate-600 hover:text-slate-950 hover:bg-slate-100"
              }`}
              title="Admin Dashboard Insights"
            >
              <Database className="h-5 w-5" />
            </button>

            {/* Mobile Layout control */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-gray-900 md:hidden rounded-lg hover:bg-slate-100"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile drop-down search and links menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-4"
          >
            {/* Mobile query box */}
            <form onSubmit={handleSubmit} className="relative">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Search tomatoes, paneer, Lays chips..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-20 py-2 text-xs focus:outline-none focus:border-emerald-500"
              />
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
              <div className="absolute right-2 top-1.5 flex items-center gap-1">
                <button
                  type="button"
                  onClick={startVoiceSimulation}
                  className="p-1 text-slate-500 hover:text-emerald-600 rounded-lg"
                >
                  <Mic className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setBarcodeModalOpen(true)}
                  className="p-1 text-slate-500 hover:text-amber-600 rounded-lg"
                >
                  <Barcode className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>

            <div className="grid grid-cols-2 gap-2 text-center text-xs font-medium">
              <button
                onClick={() => { setActiveTab("home"); setIsMobileMenuOpen(false); }}
                className={`py-2 rounded-xl border ${activeTab === "home" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-white border-slate-100 text-gray-600"}`}
              >
                Compare Home
              </button>
              <button
                onClick={() => { setActiveTab("assistant"); setIsMobileMenuOpen(false); }}
                className={`py-2 rounded-xl border ${activeTab === "assistant" ? "bg-purple-50 border-purple-200 text-purple-800" : "bg-white border-slate-100 text-gray-600"}`}
              >
                AI Assistant
              </button>
              <button
                onClick={() => { setActiveTab("offers"); setIsMobileMenuOpen(false); }}
                className={`py-2 rounded-xl border ${activeTab === "offers" ? "bg-yellow-50 border-yellow-200 text-yellow-800" : "bg-white border-slate-100 text-gray-600"}`}
              >
                Coupons & Cashback
              </button>
              <button
                onClick={() => { setActiveTab("wishlist"); setIsMobileMenuOpen(false); }}
                className={`py-2 rounded-xl border ${activeTab === "wishlist" ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-white border-slate-100 text-gray-600"}`}
              >
                Price alerts ({alertsCount})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulated voice popup */}
      <AnimatePresence>
        {voiceSearchActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center border border-emerald-500/10"
            >
              <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <Mic className="h-8 w-8 animate-bounce" />
              </div>
              <h3 className="font-display font-medium text-lg text-gray-900">PriceKart Voice Assistant</h3>
              <p className="mt-2 text-sm text-slate-500 font-sans">{voiceText}</p>
              <div className="mt-6 flex justify-center gap-1.5">
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping delay-75"></span>
                <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping delay-150"></span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulated camera barcode reader modal */}
      <AnimatePresence>
        {barcodeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-indigo-500/10 overflow-hidden relative"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display font-semibold text-lg text-slate-900 flex items-center gap-2">
                  <Barcode className="h-5 w-5 text-indigo-500" /> Scanner Simulator
                </h3>
                <button onClick={() => setBarcodeModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Simulated camera capture stream alignment */}
              <div className="bg-slate-900 aspect-video rounded-2xl relative overflow-hidden flex flex-col justify-center items-center text-slate-350 border border-slate-750">
                
                {/* Horizontal scanner red light animation */}
                <div className="absolute left-0 right-0 h-0.5 bg-rose-500 top-1/2 -translate-y-1/2 animate-pulse shadow-[0_0_8px_#ef4444]"></div>
                
                <span className="text-xs text-slate-400 mt-2 font-sans z-10 select-none bg-slate-950/80 px-2 py-1 rounded-full border border-slate-800">
                  CAMERA LIVE PREVIEW
                </span>
                
                <p className="text-[11px] text-center text-slate-500 px-4 mt-1 font-sans">
                  Place grocery item barcode within red scanline to identify on PriceKart
                </p>
              </div>

              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={triggerMockBarcode}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
                >
                  <X className="hidden" /> Click to Scan Simulated Barcode
                </button>
                <div className="text-center text-[10px] text-gray-500 font-sans">
                  Tests scanner behavior by matching "Fresh Desi Tomatoes (Tamatar)" barcode
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
