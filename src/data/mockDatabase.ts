import { Product, Coupon } from "../types";

export const INITIAL_PRODUCTS: Product[] = [
  // Fruits & Vegetables
  {
    id: "prod-tomato",
    title: "Fresh Desi Tomatoes (Tamatar)",
    brand: "Fresh Farms",
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=400",
    category: "Fruits & Vegetables",
    categoryFriendly: "fresh-produce",
    unit: "1 kg",
    rating: 4.4,
    reviewsCount: 1240,
    description: "Desi round tomatoes, directly sourced from farmers. Perfect for daily curry, salads, and soups with tangy flavor.",
    nutritionalInfo: "Calories: 18 kcal, Vitamin C: 14%, Carb: 3.9g, Potassium: 237mg per 100g",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 32, originalPrice: 45, discountPercentage: 28, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: true, offerText: "Buy 2 Get 10% Off" },
      { platformId: "blinkit", platformName: "Blinkit", price: 34, originalPrice: 48, discountPercentage: 29, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: false },
      { platformId: "instamart", platformName: "Instamart", price: 35, originalPrice: 50, discountPercentage: 30, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false, offerText: "Flat ₹5 Off on ₹150 Dairy combo" },
      { platformId: "bigbasket", platformName: "BigBasket", price: 29, originalPrice: 40, discountPercentage: 27, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 28, originalPrice: 42, discountPercentage: 33, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: false },
      { platformId: "amazonfresh", platformName: "Amazon Fresh", price: 30, originalPrice: 45, discountPercentage: 33, deliveryFee: 20, deliveryTime: "3 hours", deliveryMinutes: 180, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      zepto: [
        { date: "May 22", price: 36 }, { date: "May 23", price: 35 }, { date: "May 24", price: 32 }, { date: "May 25", price: 35 }, { date: "May 26", price: 34 }, { date: "May 27", price: 32 }, { date: "May 28", price: 32 }
      ],
      blinkit: [
        { date: "May 22", price: 38 }, { date: "May 23", price: 37 }, { date: "May 24", price: 34 }, { date: "May 25", price: 36 }, { date: "May 26", price: 35 }, { date: "May 27", price: 34 }, { date: "May 28", price: 34 }
      ],
      jiomart: [
        { date: "May 22", price: 30 }, { date: "May 23", price: 30 }, { date: "May 24", price: 28 }, { date: "May 25", price: 28 }, { date: "May 26", price: 28 }, { date: "May 27", price: 28 }, { date: "May 28", price: 28 }
      ]
    }
  },
  {
    id: "prod-onion",
    title: "Fresh Onion (Pyaz)",
    brand: "Fresh Farms",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&q=80&w=400",
    category: "Fruits & Vegetables",
    categoryFriendly: "fresh-produce",
    unit: "1 kg",
    rating: 4.5,
    reviewsCount: 3120,
    description: "Premium quality Nashik spring-type red onions. Intense flavor and crispy texture, essential culinary base for all curries.",
    nutritionalInfo: "Calories: 40 kcal, Vitamin B6: 5%, Vitamin C: 12% per 100g",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 42, originalPrice: 55, discountPercentage: 23, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 39, originalPrice: 58, discountPercentage: 32, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: true, offerText: "Super saver Deal" },
      { platformId: "instamart", platformName: "Instamart", price: 41, originalPrice: 55, discountPercentage: 25, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false },
      { platformId: "bigbasket", platformName: "BigBasket", price: 35, originalPrice: 50, discountPercentage: 30, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 34, originalPrice: 48, discountPercentage: 29, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: false },
      { platformId: "amazonfresh", platformName: "Amazon Fresh", price: 36, originalPrice: 52, discountPercentage: 30, deliveryFee: 20, deliveryTime: "3 hours", deliveryMinutes: 180, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      zepto: [
        { date: "May 22", price: 45 }, { date: "May 23", price: 45 }, { date: "May 24", price: 44 }, { date: "May 25", price: 43 }, { date: "May 26", price: 42 }, { date: "May 27", price: 42 }, { date: "May 28", price: 42 }
      ],
      blinkit: [
        { date: "May 22", price: 42 }, { date: "May 23", price: 42 }, { date: "May 24", price: 40 }, { date: "May 25", price: 40 }, { date: "May 26", price: 39 }, { date: "May 27", price: 39 }, { date: "May 28", price: 39 }
      ]
    }
  },
  {
    id: "prod-potato",
    title: "Fresh Potato (Aloo) - Jyoti Premium",
    brand: "Fresh Farms",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=400",
    category: "Fruits & Vegetables",
    categoryFriendly: "fresh-produce",
    unit: "1 kg",
    rating: 4.6,
    reviewsCount: 1890,
    description: "Premium Jyoti variety potatoes from West Bengal. Medium-sized, thin skin, low sugar, perfect for frying and boiling.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 28, originalPrice: 35, discountPercentage: 20, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 29, originalPrice: 36, discountPercentage: 19, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: false },
      { platformId: "instamart", platformName: "Instamart", price: 26, originalPrice: 35, discountPercentage: 25, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: true },
      { platformId: "bigbasket", platformName: "BigBasket", price: 24, originalPrice: 32, discountPercentage: 25, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 22, originalPrice: 30, discountPercentage: 26, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      zepto: [{ date: "May 24", price: 30 }, { date: "May 28", price: 28 }],
      instamart: [{ date: "May 24", price: 28 }, { date: "May 28", price: 26 }]
    }
  },
  {
    id: "prod-banana",
    title: "Robusta Banana (Kela)",
    brand: "Organic Basket",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&q=80&w=400",
    category: "Fruits & Vegetables",
    categoryFriendly: "fresh-produce",
    unit: "6 Units",
    rating: 4.3,
    reviewsCount: 950,
    description: "Fresh and semi-ripe premium robusta bananas. Direct from southern Karnataka co-operatives.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 44, originalPrice: 60, discountPercentage: 26, deliveryFee: 15, deliveryTime: "10 mins", deliveryMinutes: 10, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 45, originalPrice: 59, discountPercentage: 23, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: false },
      { platformId: "instamart", platformName: "Instamart", price: 42, originalPrice: 58, discountPercentage: 27, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: true },
      { platformId: "bigbasket", platformName: "BigBasket", price: 38, originalPrice: 48, discountPercentage: 20, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 35, originalPrice: 45, discountPercentage: 22, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      zepto: [{ date: "May 24", price: 48 }, { date: "May 28", price: 44 }],
      instamart: [{ date: "May 24", price: 43 }, { date: "May 28", price: 42 }]
    }
  },

  // Dairy & Bread
  {
    id: "prod-milk-amul",
    title: "Amul Taaza Toned Fresh Milk",
    brand: "Amul",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=400",
    category: "Milk, Bread & Dairy",
    categoryFriendly: "dairy",
    unit: "1 L",
    rating: 4.8,
    reviewsCount: 14500,
    description: "Amul Taaza pasteurized toned milk is direct source of Calcium, Proteins and Vitamins. Zero preservatives.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 56, originalPrice: 56, discountPercentage: 0, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 56, originalPrice: 56, discountPercentage: 0, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: false },
      { platformId: "instamart", platformName: "Instamart", price: 56, originalPrice: 56, discountPercentage: 0, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false },
      { platformId: "bigbasket", platformName: "BigBasket", price: 56, originalPrice: 56, discountPercentage: 0, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 54, originalPrice: 56, discountPercentage: 3, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: true }
    ],
    priceHistory: {
      zepto: [{ date: "May 24", price: 56 }, { date: "May 28", price: 56 }],
      jiomart: [{ date: "May 24", price: 54 }, { date: "May 28", price: 54 }]
    }
  },
  {
    id: "prod-butter-amul",
    title: "Amul Salted Butter Block",
    brand: "Amul",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=400",
    category: "Milk, Bread & Dairy",
    categoryFriendly: "dairy",
    unit: "500 g",
    rating: 4.9,
    reviewsCount: 8900,
    description: "Utterly Butterly Delicious Amul Butter blocks, a kitchen staple of India since generations.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 275, originalPrice: 275, discountPercentage: 0, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 268, originalPrice: 275, discountPercentage: 2, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: true, offerText: "Flat ₹7 Off" },
      { platformId: "instamart", platformName: "Instamart", price: 272, originalPrice: 275, discountPercentage: 1, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false },
      { platformId: "bigbasket", platformName: "BigBasket", price: 275, originalPrice: 275, discountPercentage: 0, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 269, originalPrice: 275, discountPercentage: 2, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      blinkit: [{ date: "May 24", price: 275 }, { date: "May 28", price: 268 }]
    }
  },
  {
    id: "prod-bread-english",
    title: "English Oven Premium Brown Bread",
    brand: "English Oven",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400",
    category: "Milk, Bread & Dairy",
    categoryFriendly: "dairy",
    unit: "400 g",
    rating: 4.5,
    reviewsCount: 3110,
    description: "Freshly baked whole wheat brown fiber-rich bread. Zero trans-fat.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 48, originalPrice: 50, discountPercentage: 4, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: true },
      { platformId: "blinkit", platformName: "Blinkit", price: 50, originalPrice: 50, discountPercentage: 0, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: false },
      { platformId: "instamart", platformName: "Instamart", price: 49, originalPrice: 50, discountPercentage: 2, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false }
    ],
    priceHistory: {}
  },

  // Grocery & Staples
  {
    id: "prod-atta-fortune",
    title: "Fortune Chakki Fresh Atta",
    brand: "Fortune",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400", // generic flour / wheat representation
    category: "Atta, Rice & Dal",
    categoryFriendly: "staples",
    unit: "10 kg",
    rating: 4.7,
    reviewsCount: 15200,
    description: "Made from 100% MP wheat, chakki ground to preserve high fiber, nutritional minerals and optimal water absorption.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 429, originalPrice: 490, discountPercentage: 12, deliveryFee: 0, deliveryTime: "10 mins", deliveryMinutes: 10, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 425, originalPrice: 490, discountPercentage: 13, deliveryFee: 15, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: false },
      { platformId: "instamart", platformName: "Instamart", price: 432, originalPrice: 490, discountPercentage: 11, deliveryFee: 0, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false },
      { platformId: "bigbasket", platformName: "BigBasket", price: 399, originalPrice: 490, discountPercentage: 18, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 389, originalPrice: 490, discountPercentage: 20, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: true, offerText: "JioUtsav: Flat ₹101 Off combos" },
      { platformId: "amazonfresh", platformName: "Amazon Fresh", price: 395, originalPrice: 490, discountPercentage: 19, deliveryFee: 0, deliveryTime: "3 hours", deliveryMinutes: 180, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      zepto: [{ date: "May 22", price: 440 }, { date: "May 28", price: 429 }],
      jiomart: [{ date: "May 21", price: 399 }, { date: "May 28", price: 389 }]
    }
  },
  {
    id: "prod-rice-india",
    title: "India Gate Super Rozana Basmati Rice",
    brand: "India Gate",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400",
    category: "Atta, Rice & Dal",
    categoryFriendly: "staples",
    unit: "5 kg",
    rating: 4.6,
    reviewsCount: 7420,
    description: "Premium basmati rice fit for daily cooking, with delightful aroma and rich grain size expansion.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 415, originalPrice: 475, discountPercentage: 12, deliveryFee: 0, deliveryTime: "10 mins", deliveryMinutes: 10, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 399, originalPrice: 475, discountPercentage: 16, deliveryFee: 0, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: true },
      { platformId: "jiomart", platformName: "JioMart", price: 388, originalPrice: 475, discountPercentage: 18, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      blinkit: [{ date: "May 24", price: 410 }, { date: "May 28", price: 399 }]
    }
  },

  // Snacks & Biscuits
  {
    id: "prod-noodles-maggi",
    title: "Maggi 2-Minute Masala Noodles",
    brand: "Nestle Maggi",
    image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&q=80&w=400",
    category: "Snacks & Munchies",
    categoryFriendly: "snacks",
    unit: "12 Pack (840 g)",
    rating: 4.9,
    reviewsCount: 22400,
    description: "The favorite instant comfort food of India. Complete with authentic Tastemaker seasoning sachets.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 168, originalPrice: 180, discountPercentage: 6, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 165, originalPrice: 180, discountPercentage: 8, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: true },
      { platformId: "instamart", platformName: "Instamart", price: 169, originalPrice: 180, discountPercentage: 6, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false },
      { platformId: "bigbasket", platformName: "BigBasket", price: 172, originalPrice: 180, discountPercentage: 4, deliveryFee: 29, deliveryTime: "2 hours", deliveryMinutes: 120, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 166, originalPrice: 180, discountPercentage: 7, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: true, bestDeal: false }
    ],
    priceHistory: {
      blinkit: [{ date: "May 24", price: 172 }, { date: "May 28", price: 165 }]
    }
  },
  {
    id: "prod-lays-chips",
    title: "Lay's India's Magic Masala Chips",
    brand: "PepsiCo Lays",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=400",
    category: "Snacks & Munchies",
    categoryFriendly: "snacks",
    unit: "90 g",
    rating: 4.7,
    reviewsCount: 9400,
    description: "Crispy fried potato chips seasoned with authentic local Indian magic spices. Irresistible taste.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 30, originalPrice: 30, discountPercentage: 0, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: false },
      { platformId: "blinkit", platformName: "Blinkit", price: 28, originalPrice: 30, discountPercentage: 6, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: true, offerText: "Buy 3 for ₹80" },
      { platformId: "instamart", platformName: "Instamart", price: 30, originalPrice: 30, discountPercentage: 0, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false }
    ],
    priceHistory: {}
  },
  {
    id: "prod-coke",
    title: "Coca-Cola Soft Drink",
    brand: "Coca-Cola",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400",
    category: "Cold Drinks & Beverages",
    categoryFriendly: "beverages",
    unit: "1.25 L",
    rating: 4.8,
    reviewsCount: 11200,
    description: "Feel the fizz, refreshing classic Coca-Cola taste, best served chilled with snacks.",
    prices: [
      { platformId: "zepto", platformName: "Zepto", price: 62, originalPrice: 70, discountPercentage: 11, deliveryFee: 15, deliveryTime: "9 mins", deliveryMinutes: 9, inStock: true, bestDeal: true },
      { platformId: "blinkit", platformName: "Blinkit", price: 65, originalPrice: 70, discountPercentage: 7, deliveryFee: 19, deliveryTime: "11 mins", deliveryMinutes: 11, inStock: true, bestDeal: false },
      { platformId: "instamart", platformName: "Instamart", price: 64, originalPrice: 70, discountPercentage: 8, deliveryFee: 15, deliveryTime: "12 mins", deliveryMinutes: 12, inStock: true, bestDeal: false },
      { platformId: "jiomart", platformName: "JioMart", price: 60, originalPrice: 70, discountPercentage: 14, deliveryFee: 0, deliveryTime: "Same Day", deliveryMinutes: 480, inStock: false, bestDeal: false } // Out of Stock demonstration
    ],
    priceHistory: {
      zepto: [{ date: "May 24", price: 65 }, { date: "May 28", price: 62 }]
    }
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: "PRICEKART100", description: "Get flat ₹100 Off on your first order redirection via PriceKart on order items > ₹700", discountValue: 100, discountType: "flat", minOrder: 700, platformId: "all" },
  { code: "ZEPTOKART10", description: "Exclusive: Extra 10% cash bonus on Zepto items checkout", discountValue: 10, discountType: "percentage", minOrder: 500, platformId: "zepto" },
  { code: "BLINKKART50", description: "Flat ₹50 Super cashback on Blinkit groceries", discountValue: 50, discountType: "flat", minOrder: 600, platformId: "blinkit" },
  { code: "INSTAKARTFLAT", description: "Get ₹75 off on Swiggy Instamart baskets", discountValue: 75, discountType: "flat", minOrder: 800, platformId: "instamart" }
];
