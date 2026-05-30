export interface PlatformPrice {
  platformId: string; // "blinkit" | "zepto" | "instamart" | "bigbasket" | "jiomart" | "amazonfresh" | "flipkartminutes" | "dmart"
  platformName: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  deliveryFee: number;
  deliveryTime: string; // e.g. "9 mins", "2 hours"
  inStock: boolean;
  bestDeal: boolean;
  deliveryMinutes: number; // For sorting by speed
  offerText?: string; // Combo/coupon offer
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  image: string;
  category: string;
  unit: string; // e.g. "1 kg", "500 g", "100 ml", "1 Pack"
  categoryFriendly: string;
  rating: number;
  reviewsCount: number;
  prices: PlatformPrice[]; // real-time prices per platform
  priceHistory: {
    [platformId: string]: { date: string; price: number }[];
  };
  score?: number; // Search match rating or quality rating
  description?: string;
  nutritionalInfo?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  platformPrices: { [platformId: string]: PlatformPrice };
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  suggestions?: string[];
  recommendedProducts?: Product[];
  basketOptimization?: {
    optimizedPlatform: string;
    totalSavings: number;
    splitSavings?: {
      platform: string;
      items: string[];
      cost: number;
    }[];
  };
}

export interface PriceAlert {
  id: string;
  productId: string;
  productName: string;
  image: string;
  targetPrice: number;
  currentPrice: number;
  platformId: string;
  active: boolean;
}

export interface Coupon {
  code: string;
  description: string;
  discountValue: number;
  discountType: "flat" | "percentage";
  minOrder: number;
  platformId: string; // e.g. "blinkit" or "all"
}

export interface UserWallet {
  cashbackBalance: number;
  referralsCount: number;
  referralCode: string;
  history: {
    id: string;
    type: "credit" | "debit";
    amount: number;
    description: string;
    date: string;
  }[];
}

export interface AdminAnalytics {
  totalUsers: number;
  totalSearches: number;
  totalAffiliateRevenue: number;
  popularSearches: { query: string; count: number; date: string }[];
  platformShares: { platform: string; searches: number; clicks: number; revenue: number }[];
  dailySearches: { date: string; counts: number }[];
  alertsCount: number;
}
