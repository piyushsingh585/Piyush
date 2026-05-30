import React, { useState, useEffect } from "react";
import { Product, CartItem, ChatMessage, PriceAlert, Coupon, AdminAnalytics } from "./types";
import Header from "./components/Header";
import GroceryCard from "./components/GroceryCard";
import CouponFinder from "./components/CouponFinder";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Search, ShoppingCart, Bell, Wallet, Database, Navigation, CheckCircle2, 
  ArrowRight, ShieldAlert, ArrowUpRight, TrendingDown, Clock, HelpCircle, RefreshCw, 
  Trash2, Plus, Info, Upload, Check, UserCheck, AlertTriangle
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [products, setProducts] = useState<Product[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [walletBalance, setWalletBalance] = useState<number>(120.50);
  const [walletHistory, setWalletHistory] = useState<any[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  
  // Geolocation & Delivery context states
  const [detectedCity, setDetectedCity] = useState<string>("Mumbai (Lower Parel)");
  const [detectingGPS, setDetectingGPS] = useState<boolean>(false);
  
  // AI assistant chat states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: "assistant",
      text: "Hello! I am your PriceKart AI Shopper. I track prices *live* across Zepto, Blinkit, Instamart, BigBasket, JioMart, and Amazon Fresh.\n\nAsk me anything! For example:\n- *'Suggest healthy protein salad ingredients'*\n- *'Which app offers cheapest groceries for high quantities?'*\n- *'Detect fake discount strategies on butter.'*",
      timestamp: "09:55 AM",
      suggestions: ["Tomato Soup Recipe combo", "Butter & Bread deals", "Optimize current basket"]
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const [receiptAnalyzing, setReceiptAnalyzing] = useState<boolean>(false);
  
  // Smart cart optimization values
  const [optimizedCart, setOptimizedCart] = useState<any | null>(null);
  const [optimizingCart, setOptimizingCart] = useState<boolean>(false);

  // Admin insights states
  const [adminAnalytics, setAdminAnalytics] = useState<AdminAnalytics | null>(null);
  const [newProductForm, setNewProductForm] = useState({
    title: "",
    brand: "",
    category: "Snacks & Munchies",
    unit: "500 g",
    defaultPrice: ""
  });
  const [adminSaveMessage, setAdminSaveMessage] = useState<string>("");

  // Live activity crawl tracker ticks
  const [crawlerActivityLog, setCrawlerActivityLog] = useState<string>(
    "Zepto crawler updated Tomatoes pricing 3s ago."
  );

  // Load baseline statistics from Node API
  useEffect(() => {
    fetchData();
    fetchWallet();
    fetchAlerts();
    fetchCoupons();
    fetchAdminAnalytics();
  }, []);

  // Update dynamic basket optimization automatically whenever cart state alters
  useEffect(() => {
    if (cart.length > 0) {
      calculateSmartOptimize();
    } else {
      setOptimizedCart(null);
    }
  }, [cart]);

  // Activity Log simulation ticks
  useEffect(() => {
    const logs = [
      "Blinkit crawler refreshed Lays potato chips 2s ago.",
      "Amazon Fresh updated brown bread count successfully.",
      "JioMart massive 20% discount crawled on Fortune Chakki Atta!",
      "Zepto pricing fluctuation detected on robustness bananas.",
      "Swiggy Instamart updated dairy category stocks in Mumbai region."
    ];
    const timer = setInterval(() => {
      const idx = Math.floor(Math.random() * logs.length);
      setCrawlerActivityLog(logs[idx]);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const fetchData = async (term = "", cat = "") => {
    setLoading(true);
    try {
      const url = `/api/products?query=${encodeURIComponent(term)}&category=${encodeURIComponent(cat)}`;
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error("Products loading failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchWallet = async () => {
    try {
      const res = await fetch("/api/wallet");
      const data = await res.json();
      if (data.wallet) {
        setWalletBalance(data.wallet.cashbackBalance);
        setWalletHistory(data.wallet.history);
      }
    } catch(err) {
      console.error(err);
    }
  };

  const fetchAlerts = async () => {
    try {
      const res = await fetch("/api/alerts");
      const data = await res.json();
      setAlerts(data.alerts || []);
    } catch(err) {
      console.error(err);
    }
  };

  const fetchCoupons = async () => {
    try {
      const res = await fetch("/api/coupons");
      const data = await res.json();
      setCoupons(data.coupons || []);
    } catch(err) {
      console.error(err);
    }
  };

  const fetchAdminAnalytics = async () => {
    try {
      const res = await fetch("/api/admin/analytics");
      const data = await res.json();
      if (data.analytics) {
        setAdminAnalytics(data.analytics);
      }
    } catch(err) {
      console.error(err);
    }
  };

  // GPS geolocation detector
  const handleGPSDetect = () => {
    setDetectingGPS(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Success: simulate mapping coordinate back to realistic Indian city area
          setTimeout(() => {
            setDetectedCity("Bengaluru (Indiranagar HQ)");
            setDetectingGPS(false);
          }, 1500);
        },
        (error) => {
          // Fallback manual transition
          setTimeout(() => {
            setDetectedCity("Delhi NCR (Connaught Place)");
            setDetectingGPS(false);
          }, 1500);
        }
      );
    } else {
      setDetectingGPS(false);
    }
  };

  // Adding item to compare list selection
  const handleAddToCart = (product: Product, platformId: string) => {
    // Find price config chosen
    const priceConfig = product.prices.find(pf => pf.platformId === platformId);
    if (!priceConfig) return;

    setCart(prevCart => {
      const existIndex = prevCart.findIndex(item => item.product.id === product.id);
      if (existIndex >= 0) {
        const nextCart = [...prevCart];
        nextCart[existIndex].quantity += 1;
        return nextCart;
      } else {
        const platformPricesMap: { [key: string]: any } = {};
        product.prices.forEach(p => { platformPricesMap[p.platformId] = p; });
        return [...prevCart, {
          product,
          quantity: 1,
          platformPrices: platformPricesMap
        }];
      }
    });
  };

  // Creating a new target price drop alert
  const handleAddToAlerts = async (product: Product, platformId: string, targetPrice: number) => {
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          productName: product.title,
          image: product.image,
          targetPrice,
          currentPrice: product.prices.find(pf => pf.platformId === platformId)?.price || targetPrice,
          platformId
        })
      });
      if (res.ok) {
        fetchAlerts();
      }
    } catch(err) {
      console.error(err);
    }
  };

  const handleDeleteAlert = async (alertId: string) => {
    try {
      const res = await fetch(`/api/alerts/${alertId}`, { method: "DELETE" });
      if (res.ok) {
        fetchAlerts();
      }
    } catch(e) {
      console.error(e);
    }
  };

  // Claim customized promo coupons or invite references
  const handleClaimPromo = async (promoCode: string) => {
    try {
      const res = await fetch("/api/wallet/claim-referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ friendCode: promoCode })
      });
      const data = await res.json();
      if (data.success) {
        fetchWallet();
        fetchAdminAnalytics();
      }
    } catch(err) {
      console.error(err);
    }
  };

  // Buy Now platform redirects logs
  const handlePlatformRedirect = async (product: Product, platformId: string, price: number) => {
    // Log redirect through affiliate tracking service API
    try {
      const res = await fetch("/api/affiliate/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          platformId,
          price
        })
      });
      const data = await res.json();
      
      // Update wallet values
      fetchWallet();
      fetchAdminAnalytics();

      // Simulate external browser navigation securely to selected grocery vendor
      const shopURLs: { [key: string]: string } = {
        zepto: "https://www.zepto.com",
        blinkit: "https://www.blinkit.com",
        instamart: "https://www.swiggy.com/instamart",
        bigbasket: "https://www.bigbasket.com",
        jiomart: "https://www.jiomart.com",
        amazonfresh: "https://www.amazon.in/fresh"
      };
      
      const targetURL = shopURLs[platformId] || "https://www.google.com/search?q=" + encodeURIComponent(product.title);
      
      // Prompt user with redirect transition alert info
      alert(`[PriceKart AI Tracking Active] Logging commission... \n\nRedirecting you to ${platformId.toUpperCase()} to buy "${product.title}" at cheapest ₹${price}.\n\nPlus, we credited 0.5% Cashback (₹${(price * 0.005).toFixed(2)}) straight into your PriceKart Wallet!`);
      window.open(targetURL, "_blank");
      
    } catch(e) {
      console.error(e);
    }
  };

  // Dynamic side-by-side smart optimize multi-cart calculator
  const calculateSmartOptimize = async () => {
    setOptimizingCart(true);
    try {
      const res = await fetch("/api/gemini/smart-optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartItems: cart })
      });
      const data = await res.json();
      setOptimizedCart(data);
    } catch (err) {
      console.error(err);
    } finally {
      setOptimizingCart(false);
    }
  };

  // Searching submitted by header query
  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory("");
    fetchData(query, "");
  };

  // Voice command simulates normal searches
  const handleVoiceSearchSimulated = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory("");
    fetchData(query, "");
  };

  // Scanned item trigger
  const handleBarcodeScanSimulated = (product: Product) => {
    setSearchQuery(product.title);
    setSelectedCategory("");
    setProducts([product]);
    alert(`[Scanner Detected] Barcode scanned successfully! Found "${product.title}". Compared live prices below.`);
  };

  // AI Chat Messages handler
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: "user",
      text: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    const inputToSend = chatInput;
    setChatInput("");
    setChatLoading(true);

    try {
      const res = await fetch("/api/gemini/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg],
          cart
        })
      });
      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `msg-assist-${Date.now()}`,
        sender: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedProducts: data.recommendedProducts
      };
      setChatMessages(prev => [...prev, assistantMsg]);
    } catch(err) {
      console.error(err);
    } finally {
      setChatLoading(false);
    }
  };

  const handleSuggestionChat = (text: string) => {
    setChatInput(text);
    // Submit query
    setTimeout(() => {
      const sendBtn = document.getElementById("chat-send-btn");
      if (sendBtn) sendBtn.click();
    }, 100);
  };

  // Scan a receipt uploader
  const handleReceiptAnalyzeSimulated = () => {
    setReceiptAnalyzing(true);
    setTimeout(async () => {
      try {
        const res = await fetch("/api/gemini/receipt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: "MOCK_BASE64_RECEIPT" }) // Simulate receipt photo
        });
        const data = await res.json();
        
        // Add scanned output info directly to Chat Assistant log
        const assistantMsg: ChatMessage = {
          id: `msg-receipt-${Date.now()}`,
          sender: "assistant",
          text: `📄 **AI Scanned Simulated Bill Receipt Details**:\n${data.aiAdvice}\n\nI detected tomato and salted butter. Let's list these compared products straight below or add them into your cart comparing prices!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          recommendedProducts: products.filter(p => p.id === "prod-tomato" || p.id === "prod-butter-amul")
        };
        
        setChatMessages(prev => [...prev, assistantMsg]);
        setActiveTab("assistant");
        alert("Receipt Mock Image analyzed! Found Tomato & Butter. Advice recorded in AI Chat!");
      } catch(err) {
        console.error(err);
      } finally {
        setReceiptAnalyzing(false);
      }
    }, 2000);
  };

  // Admin save catalog items
  const handleAdminProductSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductForm.title || !newProductForm.defaultPrice) {
      alert("Please provide Title and Default Price");
      return;
    }

    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProductForm)
      });
      const data = await res.json();
      if (data.success) {
        setAdminSaveMessage("Product successfully registered to PriceKart catalog across 6 merchants!");
        setNewProductForm({
          title: "",
          brand: "",
          category: "Snacks & Munchies",
          unit: "500 g",
          defaultPrice: ""
        });
        fetchData();
        fetchAdminAnalytics();
        setTimeout(() => setAdminSaveMessage(""), 4000);
      }
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-gray-800 font-sans flex flex-col">
      {/* Dynamic Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cart={cart}
        walletBalance={walletBalance}
        alertsCount={alerts.length}
        onSearchSubmit={handleSearchSubmit}
        onBarcodeScanSimulated={handleBarcodeScanSimulated}
        onVoiceSearchSimulated={handleVoiceSearchSimulated}
      />

      {/* Crawled prices live updates ticker strip */}
      <div className="bg-emerald-950 text-white py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-600 text-[9px] uppercase font-bold px-1.5 py-0.5 rounded tracking-wider animate-pulse">CRAWLER ALIVE</span>
            <span className="text-[11px] text-emerald-250 font-medium font-mono">{crawlerActivityLog}</span>
          </div>
          <div className="flex items-center gap-3 text-[10px] text-emerald-300">
            <span className="flex items-center gap-1">
              <Navigation className="h-3 w-3 text-rose-400" /> City: <strong className="text-white">{detectedCity}</strong>
            </span>
            <button 
              onClick={handleGPSDetect} 
              disabled={detectingGPS}
              className="hover:text-white underline font-medium text-[9px] flex items-center gap-0.5 cursor-pointer"
            >
              {detectingGPS ? "Mapping GPS Coord..." : "Recalibrate City Map"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Container Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* TAB WORKSPACE ROUTER */}
        <AnimatePresence mode="wait">
          
          {/* HOME TAB - Includes visually pristine Hero Section, Promos and categories */}
          {activeTab === "home" && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-8"
            >
              {/* Premium Glow glassmorphic banner header layout area */}
              <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-950 p-6 sm:p-10 shadow-xl shadow-slate-900/10 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
                <div className="space-y-4 max-w-lg text-center md:text-left">
                  <span className="inline-flex items-center gap-1 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                    <Sparkles className="h-3.5 w-3.5" /> Google Gemini Powered Platform
                  </span>
                  
                  <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl leading-tight tracking-tight">
                    Smart Grocery Price <span className="text-emerald-400">Comparison Engine</span>
                  </h1>
                  
                  <p className="text-slate-450 text-sm font-sans leading-relaxed">
                    Instantly crawling groceries across Zepto, Blinkit, Swiggy Instamart, BigBasket, JioMart and Amazon Fresh in <strong className="text-white">{detectedCity}</strong>! Avoid paying high markups and detect artificial discount strategies!
                  </p>

                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                    <button
                      onClick={() => { setSelectedCategory(""); fetchData(); }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs px-4 py-2.5 rounded-xl shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/25 flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      Explore Catalog <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setActiveTab("assistant")}
                      className="bg-white/10 hover:bg-white/15 border border-white/10 text-white font-medium text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-purple-400" /> Consult AI Assistant
                    </button>
                  </div>
                </div>

                {/* Simulated Receipts bill drag and drop scanner portal visual */}
                <div className="bg-slate-800/80 border border-slate-700/50 p-5 rounded-2xl w-full max-w-sm flex flex-col items-center justify-center text-center shadow-inner relative group">
                  <div className="absolute top-2 right-2 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="text-[8px] text-gray-500 uppercase font-mono">Simulators Online</span>
                  </div>

                  <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3">
                    <Upload className="h-5 w-5 text-emerald-400" />
                  </div>
                  <h4 className="text-xs font-semibold text-white tracking-wide uppercase font-display">AI Receipt Bill Scanner</h4>
                  <p className="text-[10px] text-slate-400 px-6 mt-1 font-sans">
                    Drop shopping lists, grocery receipts or bills to automatically extract and list compared products.
                  </p>
                  
                  <button 
                    onClick={handleReceiptAnalyzeSimulated}
                    disabled={receiptAnalyzing}
                    className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-700 text-white font-semibold py-2 rounded-xl text-[11px] transition-all cursor-pointer"
                  >
                    {receiptAnalyzing ? "Scanning Simulated receipt..." : "Simulate Receipt Scan Process"}
                  </button>
                </div>
              </div>

              {/* Ticker values */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-center gap-3">
                  <span className="h-9 w-9 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 font-bold font-mono">01</span>
                  <div>
                    <h5 className="text-[10px] text-gray-400 uppercase font-bold tracking-wider font-mono">Supported Apps</h5>
                    <p className="text-sm font-bold text-slate-800 font-display">6 Big Retailers</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-center gap-3">
                  <span className="h-9 w-9 bg-yellow-50 rounded-xl flex items-center justify-center text-yellow-600 font-bold font-mono">02</span>
                  <div>
                    <h5 className="text-[10px] text-gray-400 uppercase font-bold tracking-wider font-mono">Average Savings</h5>
                    <p className="text-sm font-bold text-slate-800 font-display">25% Cheapy Cost</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-center gap-3">
                  <span className="h-9 w-9 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600 font-bold font-mono">03</span>
                  <div>
                    <h5 className="text-[10px] text-gray-400 uppercase font-bold tracking-wider font-mono">Delivery Time</h5>
                    <p className="text-sm font-bold text-slate-800 font-display">Sub-10 Mins ETAs</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-center gap-3">
                  <span className="h-9 w-9 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold font-mono">04</span>
                  <div>
                    <h5 className="text-[10px] text-gray-400 uppercase font-bold tracking-wider font-mono">AI Optimizer</h5>
                    <p className="text-sm font-bold text-slate-800 font-display">Splits Checkouts</p>
                  </div>
                </div>
              </div>

              {/* Categories filters scroll strip */}
              <div>
                <h3 className="font-display font-semibold text-slate-800 text-lg mb-4">Browse Compared Categories</h3>
                <div className="flex flex-wrap gap-2.5 items-center">
                  {[
                    { label: "🥦 Vegetables & Fruits", key: "fresh-produce" },
                    { label: "🥛 Bread, Butter & Dairy", key: "dairy" },
                    { label: "🍚 Atta, Rice & Staples", key: "staples" },
                    { label: "🍪 Snacks & Munchies", key: "snacks" },
                    { label: "🥤 Cold Drinks & Beverages", key: "beverages" }
                  ].map(cat => (
                    <button
                      key={cat.key}
                      onClick={() => {
                        const nextCat = selectedCategory === cat.key ? "" : cat.key;
                        setSelectedCategory(nextCat);
                        fetchData(searchQuery, nextCat);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        selectedCategory === cat.key 
                          ? "bg-slate-900 text-white border-slate-900" 
                          : "bg-white text-gray-600 border-slate-100 hover:border-slate-350"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}

                  {selectedCategory && (
                    <button
                      onClick={() => {
                        setSelectedCategory("");
                        fetchData(searchQuery, "");
                      }}
                      className="text-xs text-rose-600 hover:underline font-semibold font-mono"
                    >
                      Clear Category filter
                    </button>
                  )}
                </div>
              </div>

              {/* Products Directory Grid listing */}
              <div>
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-display font-bold text-slate-900 text-xl flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-emerald-600" /> Hot Devaluated Deals in {detectedCity}
                  </h3>
                  <span className="text-xs text-zinc-500 font-sans italic">
                    Scraped live pricing flucutuations occur every 12 seconds
                  </span>
                </div>

                {loading ? (
                  <div className="py-24 text-center">
                    <RefreshCw className="h-10 w-10 text-emerald-600 animate-spin mx-auto mb-4" />
                    <p className="text-sm text-gray-500 font-mono">Fetching crawl databases and matching duplicates...</p>
                  </div>
                ) : products.length === 0 ? (
                  <div className="bg-white border rounded-3xl p-12 text-center text-gray-500">
                    <p className="text-sm">No matched groceries currently compiled. Try adjusting your query filters or using categories.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map(p => (
                      <GroceryCard 
                        key={p.id} 
                        product={p}
                        onAddToCart={handleAddToCart}
                        onAddToAlerts={handleAddToAlerts}
                        onPlatformRedirect={handlePlatformRedirect}
                      />
                    ))}
                  </div>
                )}
              </div>

            </motion.div>
          )}

          {/* SEARCH TAB VIEW */}
          {activeTab === "search" && (
            <motion.div
              key="search-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-4 gap-2">
                <div>
                  <h2 className="font-display font-bold text-slate-900 text-2xl">
                    Search Compiled Results 
                  </h2>
                  <p className="text-xs text-gray-400 font-sans leading-normal">
                    Comparing normalized list matching query: <strong className="text-emerald-700 italic">"{searchQuery || "All"}"</strong> in <span className="font-semibold text-slate-700">{detectedCity}</span>
                  </p>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => { setSearchQuery(""); setSelectedCategory(""); fetchData(); }}
                    className="border border-slate-200 text-slate-600 px-3.5 py-1.5 rounded-xl text-xs hover:bg-slate-50 transition-colors"
                  >
                    Reset Directory
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="py-24 text-center">
                  <RefreshCw className="h-8 w-8 text-emerald-600 animate-spin mx-auto mb-4" />
                  <p className="text-xs text-gray-500 font-mono">Compiling live platform pricing lists...</p>
                </div>
              ) : products.length === 0 ? (
                <div className="bg-white border rounded-3xl p-12 text-center max-w-md mx-auto">
                  <AlertTriangle className="h-8 w-8 text-amber-500 mx-auto mb-3" />
                  <p className="text-sm font-semibold text-slate-800">No directly matched products found</p>
                  <p className="text-xs text-yaml text-gray-500 font-sans mt-2">
                    Try searching other standard items like Atta, Milk, Salt, Tomatoes, Onions or Crispy Chips.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map(p => (
                    <GroceryCard 
                      key={p.id} 
                      product={p}
                      onAddToCart={handleAddToCart}
                      onAddToAlerts={handleAddToAlerts}
                      onPlatformRedirect={handlePlatformRedirect}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* COMPARE CART TAB VIEW */}
          {activeTab === "cart" && (
            <motion.div
              key="cart-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <div className="border-b border-slate-100 pb-4">
                <h2 className="font-display font-bold text-slate-900 text-2xl">
                  Cheapest Total Cart Comparison
                </h2>
                <p className="text-xs text-gray-500 font-sans mt-1">
                  Add matching products to your basket and witness our AI deal engine calculate total cheapest basket rates across all delivery services side-by-side!
                </p>
              </div>

              {cart.length === 0 ? (
                <div className="bg-white border text-center p-14 rounded-3xl max-w-lg mx-auto">
                  <ShoppingCart className="h-10 w-10 text-gray-300 mx-auto mb-4" />
                  <h3 className="font-display font-semibold text-slate-800 text-base">Your Basket is Empty</h3>
                  <p className="text-xs text-gray-500 font-sans mt-2 max-w-sm mx-auto leading-relaxed">
                    Build a simulated shopping basket. Search items like tomatoes, milk or chips and add platform items. We will calculate where you save the most money!
                  </p>
                  <button
                    onClick={() => setActiveTab("home")}
                    className="mt-5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-all"
                  >
                    Browse Grocery Catalog
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Left list of items chosen */}
                  <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white rounded-3xl p-5 border border-slate-100">
                      <div className="flex justify-between items-center mb-4 border-b border-slate-50 pb-2">
                        <h3 className="font-display font-semibold text-slate-900 text-sm">Shopping Basket ({cart.length} unique items)</h3>
                        <button 
                          onClick={() => setCart([])}
                          className="text-xs text-rose-500 hover:underline flex items-center gap-1 font-semibold"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Empty Basket
                        </button>
                      </div>

                      <div className="divide-y divide-slate-100">
                        {cart.map((item, index) => {
                          const lowestPrice = Math.min(...Object.values(item.platformPrices).map((p: any) => p.price));
                          return (
                            <div key={index} className="py-4 flex items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.product.image}
                                  alt={item.product.title}
                                  className="h-12 w-12 rounded-xl object-contain border border-slate-50 bg-slate-50/50 p-1"
                                />
                                <div>
                                  <h4 className="text-xs font-semibold text-slate-800 line-clamp-1">{item.product.title}</h4>
                                  <p className="text-[10px] text-gray-500 font-sans font-medium">{item.product.brand} • {item.product.unit}</p>
                                </div>
                              </div>

                              <div className="flex items-center gap-6">
                                {/* Quantity counters */}
                                <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-150 py-1 px-2.5 rounded-xl">
                                  <button
                                    onClick={() => {
                                      setCart(prev => {
                                        const c = [...prev];
                                        if (c[index].quantity > 1) {
                                          c[index].quantity -= 1;
                                        } else {
                                          c.splice(index, 1);
                                        }
                                        return c;
                                      });
                                    }}
                                    className="text-slate-500 hover:text-slate-900 text-xs font-bold font-mono px-1.5"
                                  >
                                    -
                                  </button>
                                  <span className="text-xs font-bold font-mono text-slate-900">{item.quantity}</span>
                                  <button
                                    onClick={() => {
                                      setCart(prev => {
                                        const c = [...prev];
                                        c[index].quantity += 1;
                                        return c;
                                      });
                                    }}
                                    className="text-emerald-700 hover:text-emerald-900 text-xs font-bold font-mono px-1.5"
                                  >
                                    +
                                  </button>
                                </div>

                                <div className="text-right font-mono shrink-0">
                                  <span className="text-[10px] text-gray-400 block font-sans">Cheapest Unit</span>
                                  <span className="text-sm font-extrabold text-slate-800">
                                    ₹{(lowestPrice * item.quantity).toFixed(0)}
                                  </span>
                                </div>
                              </div>

                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Show Coupon Finder code inside Basket directly! */}
                    <CouponFinder coupons={coupons} onClaimPromo={handleClaimPromo} />
                  </div>

                  {/* Right optimized comparison results side bar list */}
                  <div className="space-y-6">
                    
                    {/* Visual merchant pricing compared aggregates list */}
                    <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-950 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 h-40 w-40 bg-emerald-600/10 rounded-full blur-3xl"></div>
                      
                      <div className="border-b border-white/10 pb-3 mb-4">
                        <h4 className="font-display font-semibold text-white text-sm flex items-center gap-1.5">
                          <Sparkles className="h-4 w-4 text-emerald-400" /> Multi-Cart Deal Engine
                        </h4>
                        <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mt-0.5">
                          Cheapest Complete Cart Analysis
                        </span>
                      </div>

                      {optimizingCart ? (
                        <div className="py-12 text-center text-slate-400 space-y-2">
                          <div className="h-6 w-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                          <p className="text-xs font-mono">Running saving algorithms...</p>
                        </div>
                      ) : optimizedCart ? (
                        <div className="space-y-4">
                          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">
                            Merchant App Comparatives
                          </span>

                          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                            {optimizedCart.fullPlatformComparison?.map((res: any) => (
                              <div 
                                key={res.platformId}
                                className={`flex justify-between items-center text-xs p-2 rounded-xl border ${
                                  res.platformId === optimizedCart.cheapestSingleApp?.platformId
                                    ? "bg-emerald-950/80 border-emerald-500 text-white font-semibold"
                                    : "bg-slate-800/40 border-slate-700/50 text-slate-300"
                                }`}
                              >
                                <div className="flex items-center gap-1.5">
                                  <span className="capitalize">{res.platformName}</span>
                                  {res.platformId === optimizedCart.cheapestSingleApp?.platformId && (
                                    <span className="text-[7px] font-extrabold bg-emerald-500 text-slate-950 px-1 rounded uppercase tracking-wider animate-pulse">
                                      Cheapest Single App
                                    </span>
                                  )}
                                </div>
                                <div className="font-mono flex items-center gap-2">
                                  {res.missingCount > 0 ? (
                                    <span className="text-[9px] text-rose-450 italic font-sans">(Missing {res.missingCount} items)</span>
                                  ) : (
                                    <strong>₹{res.grandTotal}</strong>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Optimal checkout recommendation splitting strategy block! */}
                          {optimizedCart.splitStrategy && (
                            <div className="border border-indigo-500/20 bg-indigo-950/40 rounded-2xl p-4 space-y-2 text-indigo-100">
                              <h5 className="text-[10px] uppercase font-mono tracking-wider font-bold text-indigo-400 flex items-center gap-1">
                                <TrendingDown className="h-3.5 w-3.5" /> Absolute Split-Cart Master savings!
                              </h5>
                              <p className="text-[11px] font-sans text-indigo-200">
                                Split your checkout across matching cheapest merchants. Buy items dynamically!
                              </p>
                              
                              <div className="space-y-1.5 text-xs py-1">
                                {optimizedCart.splitStrategy.splitPlatformList?.map((spl: any) => (
                                  <div key={spl.platformId} className="flex justify-between font-medium">
                                    <span className="text-zinc-400">{spl.platformName} items:</span>
                                    <span className="font-mono text-white">₹{spl.cost}</span>
                                  </div>
                                ))}
                              </div>

                              <div className="flex justify-between border-t border-indigo-700/50 pt-2 text-xs font-mono font-bold leading-none">
                                <span>Split checkout:</span>
                                <span className="text-emerald-400">₹{optimizedCart.splitStrategy.estimatedDeliveryGrandTotal}*</span>
                              </div>
                              <span className="text-[8px] text-zinc-500 block leading-tight">
                                *Includes ₹15 simulated platform routing fees per store.
                              </span>
                            </div>
                          )}

                          {/* Real checkout execution button simulator */}
                          <button
                            onClick={() => {
                              alert(`Executing Checkout Simulation! \n\nRedirecting and matching cart API tokens across ${cart.length} items. \n\nTotal commissions recorded for PriceKart: ₹${(cart.length * 2.5).toFixed(2)}. Claim cashback!`);
                              setCart([]);
                            }}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
                          >
                            <CheckCircle2 className="h-4 w-4" /> Place Optimized Direct Redirection
                          </button>

                        </div>
                      ) : null}
                    </div>

                    {/* AI explanation block card */}
                    {optimizedCart?.aiExplanation && (
                      <div className="bg-white rounded-3xl p-5 border border-slate-100 space-y-2">
                        <h4 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5">
                          <Sparkles className="h-4 w-4 text-purple-600" /> AI Basket Insights drop
                        </h4>
                        <p className="text-[11px] text-gray-500 font-sans leading-relaxed">
                          {optimizedCart.aiExplanation}
                        </p>
                      </div>
                    )}

                  </div>

                </div>
              )}
            </motion.div>
          )}

          {/* AI ASSISTANT CHAT TAB VIEW */}
          {activeTab === "assistant" && (
            <motion.div
              key="assistant-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
              {/* Chat interface box */}
              <div className="lg:col-span-2 flex flex-col h-[520px] bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                <div className="bg-slate-900 text-white p-4 flex justify-between items-center border-b border-slate-950 shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="bg-emerald-600 p-1.5 rounded-lg">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold tracking-wide font-display uppercase">PriceKart Chat Bot</h3>
                      <span className="text-[9px] text-emerald-400 font-mono block">GEMINI MODEL ONLINE</span>
                    </div>
                  </div>

                  <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-lg font-mono">
                    Session 1
                  </span>
                </div>

                {/* Messages log box */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm font-sans">
                  {chatMessages.map((msg, index) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl p-4 ${
                          msg.sender === "user"
                            ? "bg-slate-900 text-white rounded-tr-none"
                            : "bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100"
                        }`}
                      >
                        <p className="whitespace-pre-line text-xs leading-relaxed">{msg.text}</p>
                        
                        {/* If recipe chatbot logs recommend matched products */}
                        {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                          <div className="mt-3.5 space-y-2 border-t border-slate-200/50 pt-2">
                            <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500 font-semibold block">
                              Add recommended ingredients combo:
                            </span>
                            {msg.recommendedProducts.map((p) => (
                              <div key={p.id} className="bg-white rounded-xl p-2 border border-slate-200 flex items-center justify-between gap-3 shadow-xs">
                                <div className="flex items-center gap-2">
                                  <img src={p.image} className="h-6 w-6 object-contain" alt="" />
                                  <span className="text-[10px] font-semibold text-slate-705 line-clamp-1">{p.title}</span>
                                </div>
                                <button
                                  onClick={() => handleAddToCart(p, p.prices[0].platformId)}
                                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-emerald-200 cursor-pointer"
                                >
                                  + Basket
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <span className="text-[8px] text-gray-400 block text-right mt-1.5 font-mono">{msg.timestamp}</span>
                      </div>
                    </div>
                  ))}

                  {chatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-slate-50 text-slate-400 rounded-2xl rounded-tl-none p-4 border border-slate-100 flex items-center gap-2">
                        <div className="h-2 w-2 bg-emerald-600 rounded-full animate-bounce"></div>
                        <div className="h-2 w-2 bg-emerald-600 rounded-full animate-bounce delay-75"></div>
                        <div className="h-2 w-2 bg-emerald-600 rounded-full animate-bounce delay-150"></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input box */}
                <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 flex gap-2 shrink-0 bg-slate-50/50">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about ingredients, sandwich recipe helper, cheap dairy lists..."
                    className="flex-1 bg-white border border-slate-250 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    id="chat-send-btn"
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-850 text-white font-semibold px-4 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ask</span> <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  </button>
                </form>
              </div>

              {/* Suggestions Sidepanel bar */}
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-5 border border-slate-100">
                  <h4 className="font-display font-semibold text-slate-800 text-xs uppercase tracking-wider mb-3">AI Recipe Combos generator</h4>
                  <p className="text-[11px] text-gray-400 leading-normal font-sans mb-4">
                    Select any precompiled ingredient list recipe card to instantly test AI meal-to-cart generators!
                  </p>

                  <div className="space-y-2">
                    {[
                      { title: "🍅 Tomato Veggie Salad Bowl", desc: "Adds tomatoes and onions ingredients", query: "Tomato and Onion salad combo list" },
                      { title: "🧈 Bread Toast with Butter", desc: "Adds block butter and fiber bread ingredients", query: "Bread and Salted Butter breakfast combo" },
                      { title: "🍜 Instant Masala Comfort Meal", desc: "Adds coke soft drinks and maggi noodles", query: "Maggi Noodles comfort combo with Coke bottle" }
                    ].map((recipe, i) => (
                      <button
                        key={i}
                        onClick={() => handleSuggestionChat(recipe.query)}
                        className="w-full text-left p-3 rounded-2xl border border-slate-100 hover:bg-slate-50 hover:border-slate-200 transition-all font-sans cursor-pointer group"
                      >
                        <h5 className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">{recipe.title}</h5>
                        <p className="text-[10px] text-gray-450 mt-0.5">{recipe.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated receipt analyzer mock panel */}
                <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-indigo-100 p-5 rounded-3xl border border-indigo-950 shadow-md">
                  <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5"><Upload className="h-4 w-4 text-emerald-400" /> receipt image matcher</h4>
                  <p className="text-[11px] text-indigo-350 leading-relaxed font-sans mb-4">
                    Have a printed bill from Swiggy Instamart or Blinkit? Upload receipt photo to compare cheaper split rates immediately.
                  </p>

                  <button 
                    onClick={handleReceiptAnalyzeSimulated}
                    disabled={receiptAnalyzing}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-800 text-white font-semibold py-2.5 rounded-xl text-xs shadow-md shadow-emerald-700/20 transition-all cursor-pointer"
                  >
                    {receiptAnalyzing ? "Scanning receipt picture..." : "Process Mock Receipt Bill"}
                  </button>
                </div>
              </div>

            </motion.div>
          )}

          {/* WISHLIST TAB VIEW */}
          {activeTab === "wishlist" && (
            <motion.div
              key="wishlist-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-6"
            >
              <div className="border-b border-slate-100 pb-4">
                <h2 className="font-display font-bold text-slate-900 text-2xl">
                  Price Tracker Wishlist ({alerts.length})
                </h2>
                <p className="text-xs text-yaml text-gray-500 font-sans mt-1">
                  Once price falls down below your target value, price alerts instantly trigger. Track cost variables!
                </p>
              </div>

              {alerts.length === 0 ? (
                <div className="bg-white border rounded-3xl p-14 text-center max-w-sm mx-auto">
                  <Bell className="h-10 w-10 text-gray-300 mx-auto mb-4" />
                  <p className="text-sm font-semibold text-slate-800">No Active Price Trackers</p>
                  <p className="text-xs text-gray-400 mt-1 font-sans">
                    You can set drop price triggers directly from matrix compare grids on any card.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="bg-white rounded-3xl border border-rose-100/55 p-5 relative overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                      
                      <div className="absolute top-3 right-3">
                        <button
                          onClick={() => handleDeleteAlert(alert.id)}
                          className="bg-slate-50 hover:bg-rose-50 text-gray-400 hover:text-rose-600 p-2 rounded-xl transition-colors shrink-0"
                          title="Delete Tracker"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex items-start gap-3">
                        <img src={alert.image} className="h-12 w-12 object-contain rounded-xl border border-slate-50 p-1" alt="" />
                        <div className="max-w-[70%]">
                          <h4 className="text-xs font-semibold text-slate-800 line-clamp-1">{alert.productName}</h4>
                          <span className="text-[9px] uppercase font-mono bg-rose-50 border border-rose-100 text-rose-700 rounded px-1.5 py-0.5 mt-1 inline-block">
                            monitoring: {alert.platformId.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-50 text-center">
                        <div className="bg-slate-50 rounded-xl p-2">
                          <span className="text-[8px] uppercase tracking-wider font-mono font-bold text-gray-400 block">Current Price</span>
                          <span className="text-xs font-bold text-slate-800 font-mono">₹{alert.currentPrice}</span>
                        </div>
                        <div className="bg-emerald-50 rounded-xl p-2 border border-emerald-100">
                          <span className="text-[8px] uppercase tracking-wider font-mono font-bold text-emerald-600 block">Target Threshold</span>
                          <span className="text-xs font-extrabold text-emerald-800 font-mono">₹{alert.targetPrice}</span>
                        </div>
                      </div>

                      <button
                        onClick={async () => {
                          // Simulate dynamic crawler mock triggering price drop drop!
                          const matchingPr = products.find(p => p.id === alert.productId);
                          if (matchingPr) {
                            // Alter current value down!
                            matchingPr.prices = matchingPr.prices.map(pf => {
                              if (pf.platformId === alert.platformId) {
                                return { ...pf, price: alert.targetPrice - 2, bestDeal: true };
                              }
                              return pf;
                            });
                          }
                          alert(`[PriceDrop Simulation Triggered!] \n\nWe successfully simulated our crawler finding "${alert.productName}" on ${alert.platformId.toUpperCase()} at ₹${alert.targetPrice - 2}!\n\nCheck back on comparison cards grid! Saved!`);
                          // Refresh alerts list current
                          fetchAlerts();
                        }}
                        className="mt-4 w-full border border-rose-500/10 hover:border-rose-500/25 text-rose-600 font-semibold py-2 rounded-xl text-[10px] text-center bg-rose-50/20 cursor-pointer"
                      >
                        Force Simulated Price Drop Trigger
                      </button>

                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ACTIVE PROMOS & CASHBACK WALLET TAB VIEW */}
          {activeTab === "offers" && (
            <motion.div
              key="offers-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="space-y-8"
            >
              {/* Show Promo Coupons finder code */}
              <CouponFinder coupons={coupons} onClaimPromo={handleClaimPromo} />

              {/* Wallet Statement Transactions history */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center border-b border-slate-50 pb-3 mb-4">
                  <div>
                    <h3 className="font-display font-semibold text-slate-900 text-base flex items-center gap-1.5">
                      <Wallet className="h-5 w-5 text-amber-500" /> PriceKart Wallet Statements
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-yaml text-gray-500 tracking-wide font-sans block">Remaining Balance</span>
                    <strong className="text-lg font-mono text-slate-800">₹{walletBalance.toFixed(2)}</strong>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {walletHistory.map((statement, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs py-3 px-4 rounded-2xl bg-zinc-50 border border-zinc-100">
                      <div>
                        <strong className="text-slate-800 block font-medium">{statement.description}</strong>
                        <span className="text-[10px] text-gray-400 font-mono block mt-0.5">{statement.date}</span>
                      </div>
                      <span className="font-mono text-emerald-600 font-extrabold text-sm shrink-0">
                        +₹{statement.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {/* ADMIN INSIGHTS DASHBOARD TAB VIEW */}
          {activeTab === "admin" && (
            <motion.div
              key="admin-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              
              {/* Dynamic stats metrics column */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Visual Admin Metrics Grid */}
                {adminAnalytics ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white border rounded-2xl p-4 shadow-xs">
                      <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-gray-400 block">Total Active Users</span>
                      <strong className="text-2xl font-mono text-indigo-900 mt-2 block">{adminAnalytics.totalUsers}</strong>
                    </div>
                    <div className="bg-white border rounded-2xl p-4 shadow-xs">
                      <span className="text-[9px] uppercase font-mono tracking-wider font-bold text-gray-400 block">Crawled Searches</span>
                      <strong className="text-2xl font-mono text-indigo-900 mt-2 block">{adminAnalytics.totalSearches}</strong>
                    </div>
                    <div className="bg-white border rounded-2xl p-4 shadow-xs bg-indigo-950 text-white">
                      <span className="text-[9px] uppercase font-mono tracking-wider font-light text-zinc-400 block">Affiliate Revenue</span>
                      <strong className="text-2xl font-mono text-emerald-400 mt-2 block">₹{adminAnalytics.totalAffiliateRevenue.toFixed(1)}</strong>
                    </div>
                  </div>
                ) : null}

                {/* Popular searches analytics compiled summary table */}
                <div className="bg-white rounded-3xl p-5 border border-slate-100">
                  <h4 className="font-display font-semibold text-slate-800 text-sm mb-3">Popular Grocery Queries Stats</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-gray-400">
                          <th className="py-2.5 font-medium">Search Query Term</th>
                          <th className="py-2.5 font-medium text-center">Hit Counts (NLP normal)</th>
                          <th className="py-2.5 font-medium text-right">Date compiled</th>
                        </tr>
                      </thead>
                      <tbody>
                        {adminAnalytics?.popularSearches?.slice(0, 5).map((ps, i) => (
                          <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/55 transition-colors">
                            <td className="py-2 flex items-center gap-1.5 font-medium text-slate-800">
                              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span> {ps.query}
                            </td>
                            <td className="py-2 text-center font-bold text-slate-700">{ps.count} queries</td>
                            <td className="py-2 text-right text-gray-400">{ps.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Platform Market Shares log listing */}
                <div className="bg-white rounded-3xl p-5 border border-slate-100">
                  <h4 className="font-display font-semibold text-slate-800 text-sm mb-3">Platform Clicks & Affiliate Commission Shares</h4>
                  
                  <div className="space-y-3">
                    {adminAnalytics?.platformShares?.map((ps: any, i: number) => (
                      <div key={i} className="text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100 flex justify-between items-center">
                        <div>
                          <strong className="text-slate-800 block text-xs">{ps.platform}</strong>
                          <span className="text-[10px] text-gray-400 font-sans block mt-0.5">Matched searches: {ps.searches} • Clicks: {ps.clicks}</span>
                        </div>
                        <div className="text-right font-mono">
                          <span className="text-[9px] text-gray-400 block font-sans">Commission Earned</span>
                          <strong className="text-indigo-800 font-extrabold">₹{ps.revenue.toFixed(2)}</strong>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

              {/* Dynamic Catalog Insertion form */}
              <div className="space-y-6">
                <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
                  <h3 className="font-display font-bold text-slate-900 text-base mb-2">Insert New Product</h3>
                  <p className="text-[11px] text-gray-400 font-sans mb-4">
                    Instantly simulate importing custom products into the global comparison registry catalog.
                  </p>

                  <form onSubmit={handleAdminProductSave} className="space-y-3 text-xs">
                    <div>
                      <label className="text-[10px] uppercase font-mono text-gray-500 block mb-1">Product Title</label>
                      <input
                        type="text"
                        value={newProductForm.title}
                        onChange={(e) => setNewProductForm({...newProductForm, title: e.target.value})}
                        placeholder="e.g. Orginal Tata Tea Premium Gold"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-600"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono text-gray-500 block mb-1">Manufacturer Brand</label>
                      <input
                        type="text"
                        value={newProductForm.brand}
                        onChange={(e) => setNewProductForm({...newProductForm, brand: e.target.value})}
                        placeholder="e.g. Tata Global"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] uppercase font-mono text-gray-500 block mb-1">Weighing Unit</label>
                        <input
                          type="text"
                          value={newProductForm.unit}
                          onChange={(e) => setNewProductForm({...newProductForm, unit: e.target.value})}
                          placeholder="e.g. 500 g or 1 L"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono text-gray-500 block mb-1">Category</label>
                        <select
                          value={newProductForm.category}
                          onChange={(e) => setNewProductForm({...newProductForm, category: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
                        >
                          <option value="fresh-produce">Vegetables & Fruits</option>
                          <option value="dairy">Bread, Milk & Dairy</option>
                          <option value="staples">Atta, Rice & Staples</option>
                          <option value="snacks">Snacks & Biscuits</option>
                          <option value="beverages">Cold Drinks & Beverages</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono text-gray-500 block mb-1">Default Base Price (₹)</label>
                      <input
                        type="number"
                        value={newProductForm.defaultPrice}
                        onChange={(e) => setNewProductForm({...newProductForm, defaultPrice: e.target.value})}
                        placeholder="e.g. 150"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-indigo-600"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer text-center block mt-3"
                    >
                      Publish Item to Crawlers
                    </button>
                    
                    {adminSaveMessage && (
                      <p className="mt-2 text-[11px] text-emerald-600 font-sans font-medium">{adminSaveMessage}</p>
                    )}
                  </form>
                </div>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Styled Footer */}
      <footer className="mt-24 border-t border-slate-100 bg-white/80 py-10 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <span className="font-display font-bold text-lg text-slate-800 tracking-tight block">PriceKart AI</span>
            <p className="text-xs text-yaml text-gray-400 font-sans leading-normal">
              © 2026 PriceKart Indian Grocery Price Comparison Engine. Google Gemini Model.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500">
            <button onClick={() => setActiveTab("home")} className="hover:text-emerald-700 transition-colors">Compare Deals</button>
            <button onClick={() => setActiveTab("assistant")} className="hover:text-emerald-700 transition-colors">AI Shopping Assistant</button>
            <button onClick={() => setActiveTab("offers")} className="hover:text-emerald-700 transition-colors">Promo Coupons</button>
            <button onClick={() => setActiveTab("admin")} className="hover:text-emerald-700 transition-colors">Admins</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
