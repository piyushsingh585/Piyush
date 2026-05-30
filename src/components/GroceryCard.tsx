import React, { useState } from "react";
import { Product, PlatformPrice } from "../types";
import { Sparkles, Bell, ArrowUpRight, TrendingDown, ShoppingBag, ShoppingCart, Info, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import PriceChart from "./PriceChart";

interface GroceryCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product, platformId: string) => void;
  onAddToAlerts: (product: Product, platformId: string, targetPrice: number) => void;
  onPlatformRedirect: (product: Product, platformId: string, price: number) => void;
}

export default function GroceryCard({
  product,
  onAddToCart,
  onAddToAlerts,
  onPlatformRedirect
}: GroceryCardProps) {
  const [showChart, setShowChart] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [targetPriceVal, setTargetPriceVal] = useState<number>(0);
  const [selectedAlertPlatform, setSelectedAlertPlatform] = useState<string>("");
  const [addingToCartState, setAddingToCartState] = useState<string | null>(null);

  // Find lowest price among platform options
  const sortedPrices = [...product.prices]
    .filter(pf => pf.inStock)
    .sort((a, b) => a.price - b.price);
  
  const cheapestOption = sortedPrices[0];

  // Helper to open the mock price alert modal
  const openAlertModal = (platformId: string, currentPrice: number) => {
    setSelectedAlertPlatform(platformId);
    setTargetPriceVal(Math.round(currentPrice * 0.9)); // default target: 10% off
    setAlertModalOpen(true);
  };

  const handleSaveAlert = () => {
    if (targetPriceVal > 0) {
      onAddToAlerts(product, selectedAlertPlatform, targetPriceVal);
      setAlertModalOpen(false);
    }
  };

  const handleCartAddWithAnimation = (platformId: string) => {
    setAddingToCartState(platformId);
    onAddToCart(product, platformId);
    setTimeout(() => {
      setAddingToCartState(null);
    }, 850);
  };

  // Platform styling helper
  const getPlatformChipStyle = (id: string) => {
    switch(id) {
      case "zepto": return "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100";
      case "blinkit": return "bg-amber-50 text-amber-805 border-amber-100 hover:bg-amber-100";
      case "instamart": return "bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100";
      case "bigbasket": return "bg-purple-50 text-purple-700 border-purple-100 hover:bg-purple-100";
      case "jiomart": return "bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100";
      case "amazonfresh": return "bg-green-50 text-green-700 border-green-100 hover:bg-green-100";
      default: return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  const getPlatformLabel = (id: string) => {
    switch(id) {
      case "zepto": return "Zepto (9M)";
      case "blinkit": return "Blinkit (11M)";
      case "instamart": return "Instamart (12M)";
      case "bigbasket": return "BigBasket (2H)";
      case "jiomart": return "JioMart (SD)";
      case "amazonfresh": return "Amazon (3H)";
      default: return id;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200/60 overflow-hidden transition-all flex flex-col h-full group">
      
      {/* Product Image Panel and Badges */}
      <div className="relative aspect-square overflow-hidden bg-slate-50/50 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="max-h-44 object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {/* Real-time Best Deal Alert Banner Overlay */}
        {cheapestOption && (
          <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-sm text-white text-[10px] font-sans font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-black/10">
            <TrendingDown className="h-3 w-3 text-emerald-400" />
            <span>Cheapest: ₹{cheapestOption.price} ({getPlatformLabel(cheapestOption.platformId)})</span>
          </div>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {/* Quick Price Trend trigger button */}
          <button
            onClick={() => setShowChart(!showChart)}
            className={`p-1.5 rounded-xl border shadow-sm transition-all ${
              showChart ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-500 border-slate-100 hover:text-emerald-600"
            }`}
            title="Show History Trend Chart"
          >
            <Activity className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Category Label strip */}
        <span className="absolute bottom-2 left-3 bg-slate-100 text-slate-600 text-[9px] font-medium tracking-wider uppercase px-2 py-0.5 rounded-md">
          {product.brand} • {product.unit}
        </span>

        {/* Rating star count top */}
        <span className="absolute bottom-2 right-3 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-150 rounded-md px-1.5 py-0.5 flex items-center gap-0.5">
          ★ {product.rating} <span className="text-gray-400 font-normal">({product.reviewsCount})</span>
        </span>
      </div>

      {/* Product Information panel */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="mb-2">
          <h3 className="font-display font-semibold text-slate-800 text-base leading-tight hover:text-emerald-700 shrink-0 select-none">
            {product.title}
          </h3>
          {product.description && (
            <p className="text-[11px] text-gray-400 line-clamp-2 mt-1 leading-normal font-sans">
              {product.description}
            </p>
          )}
        </div>

        {/* Platform Pricing matrix comparison list */}
        <div className="bg-slate-50/50 rounded-2xl p-2.5 space-y-1.5 border border-slate-100 my-3 flex-1 flex flex-col justify-center">
          <span className="text-[10px] font-mono text-gray-400 block tracking-wider uppercase font-semibold mb-1">
            Real-time Comparison Matrix
          </span>
          {product.prices.map((pf) => (
            <div
              key={pf.platformId}
              className={`flex items-center justify-between text-xs py-1.5 px-2 rounded-xl transition-all border ${
                pf.bestDeal 
                  ? "bg-emerald-50/70 border-emerald-200 text-emerald-800 font-semibold" 
                  : "bg-white/80 border-slate-100 text-slate-700 hover:border-slate-200"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase rounded border ${getPlatformChipStyle(pf.platformId)}`}>
                  {pf.platformName}
                </span>
                {pf.bestDeal && (
                  <span className="bg-emerald-100 text-emerald-800 border border-emerald-200/50 text-[8px] font-extrabold px-1 rounded uppercase tracking-wider animate-pulse font-sans">
                    Best Deal
                  </span>
                )}
                {pf.offerText && (
                  <span className="hidden md:block text-[8px] font-medium text-rose-500 bg-rose-50 px-1 rounded-md border border-rose-100">
                    {pf.offerText}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {/* Simulated original price if discounted */}
                {pf.discountPercentage > 0 && (
                  <span className="text-[10px] line-through text-gray-400 font-sans">
                    ₹{pf.originalPrice}
                  </span>
                )}
                <span className="font-mono font-bold text-gray-800 hover:text-emerald-700">
                  ₹{pf.price}
                </span>

                <div className="flex items-center gap-1 border-l border-gray-100 pl-2">
                  {/* Action triggers */}
                  <button
                    onClick={() => handleCartAddWithAnimation(pf.platformId)}
                    disabled={!pf.inStock}
                    className={`p-1 rounded-lg transition-colors cursor-pointer ${
                      addingToCartState === pf.platformId 
                        ? "bg-emerald-600 text-white" 
                        : pf.inStock 
                          ? "text-emerald-600 hover:bg-emerald-50" 
                          : "text-gray-300 pointer-events-none"
                    }`}
                    title={pf.inStock ? "Add platform item to basket" : "Out of Stock"}
                  >
                    <ShoppingCart className="h-3 w-3" />
                  </button>

                  <button
                    onClick={() => openAlertModal(pf.platformId, pf.price)}
                    className="p-1 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                    title="Set alert price drop"
                  >
                    <Bell className="h-3 w-3" />
                  </button>

                  <button
                    onClick={() => onPlatformRedirect(product, pf.platformId, pf.price)}
                    className="p-1 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                    title="One-Tap Checkout Redirect"
                  >
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Nutritional guidelines collapsible detail */}
        {product.nutritionalInfo && (
          <div className="border border-emerald-50 rounded-xl p-2.5 text-[10px] text-emerald-800 bg-emerald-50/30 flex items-start gap-1 mb-2">
            <Info className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="font-sans font-medium line-clamp-2 leading-relaxed">
              <strong>Nutritional Intake:</strong> {product.nutritionalInfo}
            </p>
          </div>
        )}

        {/* Price History trend section */}
        <AnimatePresence>
          {showChart && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-slate-100 pt-3"
            >
              <PriceChart historyData={product.priceHistory} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Price Alert Config simulator details */}
      <AnimatePresence>
        {alertModalOpen && (
          <div className="fixed inset-0 bg-slate-950/30 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-100 shadow-2xl relative">
              <h3 className="font-display font-semibold text-slate-900 border-b border-slate-50 pb-2 mb-4 flex items-center gap-2">
                <Bell className="h-4 w-4 text-emerald-600" /> Track Price Drop
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400">Platform monitored</label>
                  <p className="text-sm font-semibold capitalize text-slate-800">{selectedAlertPlatform}</p>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 block mb-1">Target Price (₹)</label>
                  <input
                    type="number"
                    value={targetPriceVal}
                    onChange={(e) => setTargetPriceVal(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-emerald-500"
                    placeholder="Enter target price e.g. 25"
                  />
                  <span className="text-[9px] text-gray-400 font-sans mt-1 block">
                    You will receive a push drop highlight once price drops to ₹{targetPriceVal}.
                  </span>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={() => setAlertModalOpen(false)}
                    className="px-3.5 py-1.5 border border-slate-200 text-slate-500 hover:bg-slate-50 rounded-xl text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveAlert}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/20"
                  >
                    Save Tracker
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
