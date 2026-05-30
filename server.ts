import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { INITIAL_PRODUCTS, INITIAL_COUPONS } from "./src/data/mockDatabase";
import { Product, Coupon, PriceAlert, AdminAnalytics, UserWallet } from "./src/types";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = 3000;

// Initialize Google Gemini API
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Google GenAI initialized successfully.");
  } else {
    console.log("No valid GEMINI_API_KEY found, running in offline fallback mode for AI components.");
  }
} catch (err) {
  console.error("Failed to initialize Google GenAI:", err);
}

// In-Memory Database State for PriceKart Platform
let products: Product[] = [...INITIAL_PRODUCTS];
let coupons: Coupon[] = [...INITIAL_COUPONS];
let alerts: PriceAlert[] = [
  {
    id: "alert-1",
    productId: "prod-tomato",
    productName: "Fresh Desi Tomatoes (Tamatar)",
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=100",
    targetPrice: 30,
    currentPrice: 32,
    platformId: "zepto",
    active: true
  }
];

let cashbackWallet: UserWallet = {
  cashbackBalance: 120.50,
  referralsCount: 3,
  referralCode: "PRICEKART500",
  history: [
    { id: "tx-1", type: "credit", amount: 50.00, description: "Referral Bonus for inviting Piyush", date: "2026-05-20" },
    { id: "tx-2", type: "credit", amount: 70.50, description: "10% Cashback on Zepto grocery checkout", date: "2026-05-25" }
  ]
};

// Admin Tracking Stats
let adminAnalytics: AdminAnalytics = {
  totalUsers: 342,
  totalSearches: 1890,
  totalAffiliateRevenue: 450.75, // in ₹
  popularSearches: [
    { query: "tomato", count: 324, date: "2026-05-28" },
    { query: "milk", count: 285, date: "2026-05-28" },
    { query: "atta 10kg", count: 198, date: "2026-05-28" },
    { query: "chips masala", count: 112, date: "2026-05-28" }
  ],
  platformShares: [
    { platform: "Zepto", searches: 480, clicks: 120, revenue: 154.20 },
    { platform: "Blinkit", searches: 512, clicks: 145, revenue: 180.50 },
    { platform: "Instamart", searches: 390, clicks: 90, revenue: 75.00 },
    { platform: "BigBasket", searches: 220, clicks: 42, revenue: 21.05 },
    { platform: "JioMart", searches: 288, clicks: 50, revenue: 20.00 }
  ],
  dailySearches: [
    { date: "May 22", counts: 210 },
    { date: "May 23", counts: 245 },
    { date: "May 24", counts: 310 },
    { date: "May 25", counts: 280 },
    { date: "May 26", counts: 360 },
    { date: "May 27", counts: 410 },
    { date: "May 28", counts: 480 }
  ],
  alertsCount: 1
};

// Helper to update prices dynamically (simulate real-time scraping shifts)
setInterval(() => {
  products = products.map(p => {
    const updatedPrices = p.prices.map(pf => {
      // Small fluctuation: -2 to +2 rupees
      const change = Math.round((Math.random() - 0.5) * 4);
      let newPrice = pf.price + change;
      if (newPrice < pf.originalPrice * 0.4) newPrice = Math.round(pf.originalPrice * 0.5); // protect floor
      if (newPrice > pf.originalPrice) newPrice = pf.originalPrice; // capped at original
      
      const discount = Math.round(((pf.originalPrice - newPrice) / pf.originalPrice) * 100);
      return {
        ...pf,
        price: newPrice,
        discountPercentage: discount > 0 ? discount : 0,
      };
    });

    // Determine new best deal
    let minPriceIndex = 0;
    let minPriceVal = Infinity;
    updatedPrices.forEach((pf, i) => {
      if (pf.price < minPriceVal && pf.inStock) {
        minPriceVal = pf.price;
        minPriceIndex = i;
      }
    });

    const refreshedPrices = updatedPrices.map((pf, i) => ({
      ...pf,
      bestDeal: i === minPriceIndex && pf.inStock
    }));

    return {
      ...p,
      prices: refreshedPrices
    };
  });
}, 12000); // Simulate scrapers update prices every 12 seconds

// --- REST API ENDPOINTS ---

// 1. Get all products and categories
app.get("/api/products", (req, res) => {
  const { query, category } = req.query;
  let result = [...products];

  if (category) {
    result = result.filter(p => p.categoryFriendly === category || p.category === category);
  }

  if (query) {
    const term = (query as string).toLowerCase().trim();
    result = result.filter(p => 
      p.title.toLowerCase().includes(term) || 
      p.brand.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    );
    
    // Log search query in admin logs
    adminAnalytics.totalSearches += 1;
    const popularIndex = adminAnalytics.popularSearches.findIndex(s => s.query === term);
    if (popularIndex >= 0) {
      adminAnalytics.popularSearches[popularIndex].count += 1;
    } else {
      adminAnalytics.popularSearches.push({ query: term, count: 1, date: new Date().toISOString().split('T')[0] });
    }
  }

  res.json({ products: result });
});

// 2. Get Single Product detail
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json({ product });
});

// 3. Auto-complete endpoint
app.get("/api/autocomplete", (req, res) => {
  const { query } = req.query;
  if (!query) {
    res.json({ suggestions: [] });
    return;
  }
  const term = (query as string).toLowerCase().trim();
  const matched = products
    .filter(p => p.title.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term))
    .slice(0, 5)
    .map(p => p.title);
  res.json({ suggestions: matched });
});

// 4. Coupons list
app.get("/api/coupons", (req, res) => {
  res.json({ coupons });
});

// 5. Price Alerts endpoints
app.post("/api/alerts", (req, res) => {
  const { productId, productName, image, targetPrice, currentPrice, platformId } = req.body;
  if (!productId || !targetPrice) {
    res.status(400).json({ error: "Missing product or target price" });
    return;
  }
  const newAlert: PriceAlert = {
    id: `alert-${Date.now()}`,
    productId,
    productName,
    image,
    targetPrice: Number(targetPrice),
    currentPrice: Number(currentPrice),
    platformId,
    active: true
  };
  alerts.push(newAlert);
  adminAnalytics.alertsCount = alerts.length;
  res.json({ success: true, alert: newAlert });
});

app.get("/api/alerts", (req, res) => {
  res.json({ alerts });
});

app.delete("/api/alerts/:id", (req, res) => {
  alerts = alerts.filter(a => a.id !== req.params.id);
  adminAnalytics.alertsCount = alerts.length;
  res.json({ success: true });
});

// 6. User Cashback Wallet
app.get("/api/wallet", (req, res) => {
  res.json({ wallet: cashbackWallet });
});

app.post("/api/wallet/claim-referral", (req, res) => {
  const { friendCode } = req.body;
  if (!friendCode) {
    res.status(400).json({ error: "Invalid referral code" });
    return;
  }
  
  cashbackWallet.referralsCount += 1;
  cashbackWallet.cashbackBalance += 50;
  cashbackWallet.history.unshift({
    id: `tx-${Date.now()}`,
    type: "credit",
    amount: 50.00,
    description: `Referral registration with code ${friendCode}`,
    date: new Date().toISOString().split('T')[0]
  });

  res.json({ success: true, wallet: cashbackWallet });
});

// 7. Affiliate Tracking Click Log
app.post("/api/affiliate/click", (req, res) => {
  const { productId, platformId, price } = req.body;
  
  // Calculate a mock 2% commission fee earned by PriceKart
  const commission = Number((price * 0.02).toFixed(2));
  
  adminAnalytics.totalAffiliateRevenue += commission;
  
  // Update Platform Share Click Count
  const pl = adminAnalytics.platformShares.find(p => p.platform.toLowerCase() === platformId.toLowerCase());
  if (pl) {
    pl.clicks += 1;
    pl.revenue = Number((pl.revenue + commission).toFixed(2));
  }

  // Also yield a small 0.5% cashback back into user's wallet automatically to incentivize them!
  const cashbackEarned = Number((price * 0.005).toFixed(2));
  cashbackWallet.cashbackBalance = Number((cashbackWallet.cashbackBalance + cashbackEarned).toFixed(2));
  cashbackWallet.history.unshift({
    id: `tx-${Date.now()}`,
    type: "credit",
    amount: cashbackEarned,
    description: `0.5% CashBack on ${platformId} purchase redirect`,
    date: new Date().toISOString().split('T')[0]
  });

  res.json({ success: true, earnedCommission: commission, userCashback: cashbackEarned });
});

// 8. Admin Control and Insights
app.get("/api/admin/analytics", (req, res) => {
  res.json({ analytics: adminAnalytics });
});

app.post("/api/admin/products", (req, res) => {
  const { title, brand, category, unit, defaultPrice, image } = req.body;
  if (!title || !defaultPrice) {
    res.status(400).json({ error: "Title and default price are required" });
    return;
  }

  const platformsList = ["zepto", "blinkit", "instamart", "bigbasket", "jiomart", "amazonfresh"];
  const dynamicPrices = platformsList.map(pf => {
    // vary prices across sites
    const variance = (Math.random() - 0.5) * 0.3; // +- 15%
    const finalPrice = Math.round(Number(defaultPrice) * (1 + variance));
    const original = Math.round(Number(defaultPrice) * 1.2);
    const disc = Math.round(((original - finalPrice) / original) * 100);
    return {
      platformId: pf,
      platformName: pf.charAt(0).toUpperCase() + pf.slice(1),
      price: finalPrice,
      originalPrice: original,
      discountPercentage: disc,
      deliveryFee: Math.round(Math.random() * 20),
      deliveryTime: pf === "zepto" ? "9 mins" : pf === "blinkit" ? "11 mins" : pf === "instamart" ? "12 mins" : "2 hours",
      deliveryMinutes: pf === "zepto" ? 9 : pf === "blinkit" ? 11 : pf === "instamart" ? 12 : 120,
      inStock: true,
      bestDeal: false
    };
  });

  // Assign lowest price as Best Deal
  let minIndex = 0;
  let minVal = Infinity;
  dynamicPrices.forEach((dp, i) => {
    if (dp.price < minVal) {
      minVal = dp.price;
      minIndex = i;
    }
  });
  dynamicPrices[minIndex].bestDeal = true;

  const newProduct: Product = {
    id: `prod-user-${Date.now()}`,
    title,
    brand: brand || "Generic",
    category: category || "Snacks & Munchies",
    categoryFriendly: "snacks",
    unit: unit || "500 g",
    rating: 4.5,
    reviewsCount: 1,
    image: image || "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400",
    prices: dynamicPrices,
    priceHistory: {}
  };

  products.push(newProduct);
  res.json({ success: true, product: newProduct });
});


// --- AI FEATURE INTEGRATION USING GEMINI ---

// 1. Multilingual Search & Product Extraction Intent
app.post("/api/gemini/search", async (req, res) => {
  const { query } = req.body;
  if (!query) {
    res.json({ query: "", matchedProducts: [] });
    return;
  }

  if (!ai) {
    // Offline fallback rules matching
    const normalized = query.toLowerCase().trim();
    res.json({ normalizedQuery: query, matchedProducts: products.slice(0, 3) });
    return;
  }

  try {
    const prompt = `You are a shopping search translator of Indian groceries.
The user search query is: "${query}".
The current product base has titles like: ${products.map(p => `"${p.title}"`).join(", ")}.

Translate/normalize the query from Hinglish, Hindi written in English or devanagari (e.g., tamatar to tomato, pyaz to onion or aalu to potato, dudh to milk, atta to flour) and identify relevant products.
Return a valid JSON object matching this schema:
{
  "normalizedQuery": "the standard english search term",
  "matchedProductIds": ["list of product ids that might match"]
}
Only output structural JSON. Do not write a markdown explanation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            normalizedQuery: { type: Type.STRING },
            matchedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["normalizedQuery", "matchedProductIds"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const matched = products.filter(p => 
      parsed.matchedProductIds?.includes(p.id) || 
      p.title.toLowerCase().includes(parsed.normalizedQuery?.toLowerCase())
    );

    res.json({
      normalizedQuery: parsed.normalizedQuery || query,
      matchedProducts: matched.length > 0 ? matched : products.slice(0, 3)
    });
  } catch (err) {
    console.error("Gemini Search integration error:", err);
    res.json({ normalizedQuery: query, matchedProducts: products.slice(0, 3) });
  }
});

// 2. Chatbot, Recipe-to-Cart recommendation, and Smart Basket Optimizer
app.post("/api/gemini/assistant", async (req, res) => {
  const { messages, cart } = req.body;
  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Invalid messages format" });
    return;
  }

  const lastUserMessage = messages[messages.length - 1]?.text || "";
  const catalogText = products.map(p => `ID: ${p.id} Name: ${p.title} Brand: ${p.brand} Unit: ${p.unit} Price Options: ${p.prices.map(pf => `${pf.platformName}: ₹${pf.price}`).join(", ")}`).join("\n");

  if (!ai) {
    // High-quality rules-based chatbot response if GEMINI_API_KEY is not setup
    let reply = "Hello! I am your PriceKart AI Shopping Assistant. To unlock absolute real-time smart suggestions, recipe calculations, and fake discount detection, please provide your **GEMINI_API_KEY** in the **Settings > Secrets** panel of AI Studio. \n\nCheck out these cheapest offers right now: \n- Tomatoes are best suited on Zepto at ₹32/kg!\n- Milk is lowest on JioMart at ₹54/L!";
    let recommendedProducts: Product[] = [];

    const normalizedMsg = lastUserMessage.toLowerCase();
    if (normalizedMsg.includes("milk") || normalizedMsg.includes("dairy")) {
      reply = "Great choice! Amul fresh toned milk is only ₹54 on JioMart, saving you almost 3% compared to local offline vendors. English Oven brown bread at ₹48 on Zepto goes perfectly with it! Would you like me to add these to your basket?";
      recommendedProducts = products.filter(p => p.id === "prod-milk-amul" || p.id === "prod-butter-amul");
    } else if (normalizedMsg.includes("tomato") || normalizedMsg.includes("onion") || normalizedMsg.includes("vegetable") || normalizedMsg.includes("recipe")) {
      reply = "Here's an amazing smart deal! Our AI deal engine detected Desi Tomatoes and Red Onions are lowest price right now! Let's optimize a healthy veggie salad basket for you.";
      recommendedProducts = products.filter(p => p.id === "prod-tomato" || p.id === "prod-onion");
    }

    res.json({ text: reply, recommendedProducts });
    return;
  }

  try {
    const prompt = `You are the ultimate PriceKart AI Groceries Shopping Assistant. You speak naturally, helpfully, and with high intelligence like a top concierge.
Current cart contains: ${JSON.stringify(cart || [])}
Available grocery catalog with real-time live prices:
${catalogText}

User Query: "${lastUserMessage}"

Please provide.
1. Answer the query comprehensively, analyzing which delivery apps are the best regarding price and delivery speed (e.g. Zepto is immediate 9 min ETAs under ₹15 delivery, JioMart takes hours but has massive flat discounts).
2. Spot any fake discounts (where originalPrice matches current price, or the margin is tiny).
3. If user asks for recipe suggestions (like tomato soup, sandwich, chai, maggi meal), give them the exact list of ingredients, a cooking tip, and recommend matched product IDs to add straight to cart.

Produce a structured JSON response matching this schema:
{
  "reply": "your rich friendly response markdown here",
  "recommendedProductIds": ["list of product ids that user should add to cart depending on query"],
  "savingsInsight": "optional text summarizing savings recommendation"
}
Output only pure JSON structure.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            savingsInsight: { type: Type.STRING }
          },
          required: ["reply", "recommendedProductIds"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    const recommended = products.filter(p => parsed.recommendedProductIds?.includes(p.id));

    res.json({
      text: parsed.reply,
      recommendedProducts: recommended,
      savingsInsight: parsed.savingsInsight
    });
  } catch (err) {
    console.error("Gemini Assistant error:", err);
    res.json({
      text: "I experienced an error fetching AI comparison advice. Here's a quick insight from my catalog: Tomatoes are at a best deal of ₹32 per kg on Zepto and Fortune Chakki Atta is at ₹389 on JioMart!",
      recommendedProducts: products.slice(0, 2)
    });
  }
});

// 3. AI Smart Basket Optimizer (Split Cart or Compare Full Basket)
app.post("/api/gemini/smart-optimize", async (req, res) => {
  const { cartItems } = req.body;
  if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
    res.json({ optimizedResult: null });
    return;
  }

  // Generate platform-level aggregates
  const platforms = ["zepto", "blinkit", "instamart", "bigbasket", "jiomart", "amazonfresh"];
  const platformNames: { [key: string]: string } = {
    zepto: "Zepto",
    blinkit: "Blinkit",
    instamart: "Swiggy Instamart",
    bigbasket: "BigBasket",
    jiomart: "JioMart",
    amazonfresh: "Amazon Fresh"
  };

  const results = platforms.map(plat => {
    let totalItemsCost = 0;
    let missingCount = 0;
    let itemsCount = 0;
    const itemsDetail: any[] = [];

    cartItems.forEach(cartItem => {
      const pf = cartItem.product.prices.find(p => p.platformId === plat);
      if (pf && pf.inStock) {
        const itemCost = pf.price * cartItem.quantity;
        totalItemsCost += itemCost;
        itemsCount += 1;
        itemsDetail.push({
          id: cartItem.product.id,
          title: cartItem.product.title,
          unit: cartItem.product.unit,
          qty: cartItem.quantity,
          unitPrice: pf.price,
          totalPrice: itemCost
        });
      } else {
        // Platform doesn't have it in stock or available
        missingCount += 1;
      }
    });

    // delivery standard charge
    const delivery = itemsCount > 0 ? (totalItemsCost > 500 ? 0 : 19) : 0;
    const gstAndTax = Math.round(totalItemsCost * 0.05); // 5% GST
    const grandTotal = totalItemsCost > 0 ? (totalItemsCost + delivery + gstAndTax) : 0;

    return {
      platformId: plat,
      platformName: platformNames[plat],
      itemsCost: totalItemsCost,
      deliveryFee: delivery,
      taxes: gstAndTax,
      grandTotal: grandTotal,
      availableCount: itemsCount,
      missingCount: missingCount,
      items: itemsDetail
    };
  }).filter(r => r.grandTotal > 0);

  // Find absolute cheapest single-app platform
  let cheapestSingleApp = results[0];
  results.forEach(r => {
    if (r.grandTotal < (cheapestSingleApp?.grandTotal || Infinity) && r.missingCount === 0) {
      cheapestSingleApp = r;
    }
  });

  // Calculate Optimal Split Cart Strategy (buy each item where it is absolute cheapest)
  let splitTotalCost = 0;
  const splitItemsByPlatform: { [key: string]: any[] } = {};
  
  cartItems.forEach(cartItem => {
    let bestPlatPrice = Infinity;
    let bestPlat: any = null;

    cartItem.product.prices.forEach(pf => {
      if (pf.inStock && pf.price < bestPlatPrice) {
        bestPlatPrice = pf.price;
        bestPlat = pf;
      }
    });

    if (bestPlat) {
      const itemCost = bestPlat.price * cartItem.quantity;
      splitTotalCost += itemCost;
      if (!splitItemsByPlatform[bestPlat.platformId]) {
        splitItemsByPlatform[bestPlat.platformId] = [];
      }
      splitItemsByPlatform[bestPlat.platformId].push({
        title: cartItem.product.title,
        quantity: cartItem.quantity,
        price: bestPlat.price,
        itemCost
      });
    }
  });

  // Split calculation summary
  const splitPlatformList = Object.keys(splitItemsByPlatform).map(platId => {
    const items = splitItemsByPlatform[platId];
    const cost = items.reduce((sum, item) => sum + item.itemCost, 0);
    return {
      platformId: platId,
      platformName: platformNames[platId] || platId,
      items,
      cost
    };
  });

  // Predict future price trends based on model if AI, else simulated drop analysis
  let aiExplanation = "Based on PriceKart smart analytics: Split of checkout is highly recommended if you prioritize lowest cost. JioMart has best staples prices but longer wait times, whereas Zepto and Blinkit offer sub-10 mins instant delivery.";

  if (ai) {
    try {
      const prompt = `Evaluate our user's grocery cart optimization:
Cart Items: ${JSON.stringify(cartItems.map(c => ({ name: c.product.title, quantity: c.quantity })))}
Cheapest full merchant app option: ${cheapestSingleApp ? cheapestSingleApp.platformName : "Multiple distinct solutions"} at ₹${cheapestSingleApp ? cheapestSingleApp.grandTotal : 0} total.
Splitting checkout across stores costs ₹${splitTotalCost} items raw cost.

Write an incredibly professional, brief AI insight explaining:
1. Whether splitting across 2 deliveries (e.g. Zepto + JioMart) is worth the secondary delivery fee.
2. Direct alert prediction: Will these items lower or raise in price in the next few days? (e.g. Tomato rates falling soon, high supplies).
Make it under 120 words. No code.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });
      aiExplanation = response.text || aiExplanation;
    } catch(e) {
      console.error("AI smart basket explanation failed:", e);
    }
  }

  res.json({
    fullPlatformComparison: results,
    cheapestSingleApp,
    splitStrategy: {
      splitPlatformList,
      rawCost: splitTotalCost,
      estimatedDeliveryGrandTotal: splitTotalCost + (splitPlatformList.length * 15) // ₹15 standard delivery flat per active store
    },
    aiExplanation
  });
});

// 4. Barcode Simulator or Receipt Image analyzer
app.post("/api/gemini/receipt", async (req, res) => {
  const { imageBase64 } = req.body;
  if (!imageBase64) {
    res.status(400).json({ error: "No receipt layout or picture provided" });
    return;
  }

  if (!ai) {
    // offline fallback parses a default mock receipt or returns random match
    res.json({
      success: true,
      extractedItems: [
        { name: "Fresh Desi Tomatoes (Tamatar)", quantity: 1, matchedProductId: "prod-tomato", confidence: 0.95 },
        { name: "Amul Salted Butter Block", quantity: 1, matchedProductId: "prod-butter-amul", confidence: 0.88 }
      ],
      aiAdvice: "I scanned your grocery bill simulation! Found Tomatoes and Butter. Zepto is currently 3% cheaper for this basket."
    });
    return;
  }

  try {
    const imagePart = {
      inlineData: {
        mimeType: "image/jpeg",
        data: imageBase64.replace(/^data:image\/\w+;base64,/, "")
      }
    };
    const textPart = {
      text: `Analyze this grocery shopping list, bill receipt, or product image. Identitfy the items. 
We have a local catalog containing: ${products.map(p => p.title).join(", ")}.
Assign each identified item to the closest match title and return a JSON structure list of extracted items with their quantity.
Match with standard schema format:
{
  "extracted": [
    {"name": "Name of extracted product", "quantity": 1, "matchedProductId": "matching catalog product ID or null", "confidence": 0.9}
  ],
  "advice": "Short friendly tip about saving money on these items"
}
Output only pure JSON.`
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            extracted: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  quantity: { type: Type.INTEGER },
                  matchedProductId: { type: Type.STRING },
                  confidence: { type: Type.NUMBER }
                },
                required: ["name", "quantity", "matchedProductId", "confidence"]
              }
            },
            advice: { type: Type.STRING }
          },
          required: ["extracted", "advice"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({
      success: true,
      extractedItems: parsed.extracted || [],
      aiAdvice: parsed.advice
    });

  } catch(err) {
    console.error("Receipt upload analyzer failed:", err);
    res.status(500).json({ error: "Failed to parse receipt image with Gemini API." });
  }
});


// Serve static frontend files in production, integrate Vite middleware in development
import { createServer as createViteServer } from "vite";

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting development server with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving build artifacts in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PriceKart AI Backend] running on http://localhost:${PORT}`);
  });
}

startServer();
