import React, { useState } from "react";
import { Coupon } from "../types";
import { Ticket, Copy, Check, Star, RefreshCw, Sparkles, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CouponFinderProps {
  coupons: Coupon[];
  onClaimPromo: (promoCode: string) => void;
}

export default function CouponFinder({ coupons, onClaimPromo }: CouponFinderProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    setCopiedCode(code);
    navigator.clipboard.writeText(code);
    onClaimPromo(code); // auto claim in shopping list to make it seamless
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  const getPlatformClass = (id: string) => {
    switch(id) {
      case "zepto": return "from-emerald-50 to-teal-50 text-emerald-800 border-emerald-100";
      case "blinkit": return "from-amber-50 to-yellow-50 text-amber-800 border-amber-100";
      case "instamart": return "from-rose-50 to-pink-50 text-rose-800 border-rose-100";
      case "all": return "from-indigo-50 to-blue-50 text-indigo-800 border-indigo-150";
      default: return "from-slate-50 to-slate-100 text-slate-800 border-slate-200";
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-50">
        <div>
          <h3 className="font-display font-semibold text-slate-900 text-lg flex items-center gap-2">
            <Ticket className="h-5 w-5 text-emerald-600 animate-pulse" /> Active Promo Codes & Coupons
          </h3>
          <p className="text-xs text-yaml text-gray-500 font-sans">
            Apply these codes inside checkout to claim instant discounts + referral cashback!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coupons.map((coupon) => (
          <motion.div
            key={coupon.code}
            whileHover={{ scale: 1.01 }}
            className={`border rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br ${getPlatformClass(coupon.platformId)}`}
          >
            {/* Dashed separator visual card coupon cutouts */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 h-4 w-4 bg-white rounded-full border-r border-slate-200"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 h-4 w-4 bg-white rounded-full border-l border-slate-200"></div>

            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold bg-white/70 px-2 py-0.5 rounded border border-white">
                  Target: {coupon.platformId === "all" ? "All Retailers" : coupon.platformId.toUpperCase()}
                </span>
                <p className="font-sans text-xs text-gray-600 mt-2 font-medium">
                  {coupon.description}
                </p>
              </div>

              <div className="text-right">
                <span className="font-display font-bold text-lg block leading-none">
                  {coupon.discountType === "flat" ? `₹${coupon.discountValue}` : `${coupon.discountValue}%`}
                </span>
                <span className="text-[9px] uppercase font-mono tracking-wider font-semibold text-gray-400">
                  OFF
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200/40 mt-1">
              <span className="text-[10px] font-mono text-gray-500 italic">
                Min Order: ₹{coupon.minOrder}
              </span>

              <button
                onClick={() => handleCopyCode(coupon.code)}
                className="bg-white hover:bg-slate-50 text-slate-800 font-mono text-xs font-semibold px-3.5 py-1.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedCode === coupon.code ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Applied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-gray-400" />
                    <span>{coupon.code}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Instant Cashback Referral Reward Promo Unit Card */}
      <div className="mt-6 bg-gradient-to-r from-emerald-600 to-indigo-600 rounded-2xl p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-emerald-500/15">
        <div className="space-y-1 text-center sm:text-left">
          <span className="bg-emerald-500/30 border border-emerald-400/20 text-emerald-200 rounded px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold font-mono">
            PriceKart Referral System Block
          </span>
          <h4 className="font-display font-semibold text-base flex items-center justify-center sm:justify-start gap-1">
            <Sparkles className="h-4 w-4 text-emerald-300 animate-spin" /> Invite Friends & Earn ₹50 Instant Cashback!
          </h4>
          <p className="text-[11px] text-emerald-100 font-sans leading-relaxed">
            Invite friends to PriceKart. When they claim referral, you BOTH get ₹50 flat cashback added directly into your wallet.
          </p>
        </div>

        <button 
          onClick={() => handleCopyCode("PRICEKART500")}
          className="bg-white hover:bg-slate-50 text-slate-950 font-mono font-bold text-xs px-5 py-2.5 rounded-xl border shadow-md shrink-0 flex items-center gap-1.5 transition-all cursor-pointer"
        >
          {copiedCode === "PRICEKART500" ? <Check className="h-4 w-4 text-emerald-600" /> : <Ticket className="h-4 w-4 text-emerald-600" />}
          <span>PRICEKART500</span>
        </button>
      </div>

    </div>
  );
}
