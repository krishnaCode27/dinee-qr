// DineEQR by Black Cardinal — Initial Seed Data
import {
  BANKE_BIHARI_BRAND,
  BANKE_BIHARI_CATEGORIES,
  BANKE_BIHARI_MENU_ITEMS
} from "./bankeBihariData.js";

export const TEMPLATES = [
  {
    id: "premium-restaurant",
    name: "Premium Restaurant",
    tagline: "Sophisticated charcoal tones with gold-coral accents",
    category: "Luxury & Contemporary",
    previewBg: "linear-gradient(135deg, #111317 0%, #1c212a 100%)",
    accentColor: "#FF4D38",
    badge: "Most Popular",
    description: "Designed for polished dining rooms, rooftop bistros, and modern upscale eateries.",
    themeClass: "theme-premium"
  },
  {
    id: "modern-cafe",
    name: "Modern Cafe",
    tagline: "Warm latte, cream and oat tones with clean modern lines",
    category: "Coffee & Brunch",
    previewBg: "linear-gradient(135deg, #2b211a 0%, #523e32 100%)",
    accentColor: "#E09F67",
    badge: "Trending",
    description: "Tailored for artisan roasteries, espresso bars, brunch spots, and dessert cafes.",
    themeClass: "theme-cafe"
  },
  {
    id: "street-food",
    name: "Street Food",
    tagline: "Vibrant high-contrast amber and coral with punchy badges",
    category: "Fast & Vibrant",
    previewBg: "linear-gradient(135deg, #FF4D38 0%, #E83620 100%)",
    accentColor: "#FFE600",
    badge: "High Energy",
    description: "Built for shawarma hubs, chaat counters, burger shacks, and night food stalls.",
    themeClass: "theme-street"
  },
  {
    id: "fine-dining",
    name: "Fine Dining",
    tagline: "Editorial typography with minimalist borders and classic elegance",
    category: "High End",
    previewBg: "linear-gradient(135deg, #0d131a 0%, #182029 100%)",
    accentColor: "#D4AF37",
    badge: "Signature",
    description: "Curated multi-course menus with refined wine lists and chef recommendations.",
    themeClass: "theme-finedining"
  },
  {
    id: "bakery",
    name: "Bakery & Patisserie",
    tagline: "Soft rose, vanilla cream and artisan pastry aesthetics",
    category: "Bakehouse & Sweets",
    previewBg: "linear-gradient(135deg, #4A2835 0%, #753F54 100%)",
    accentColor: "#FFAAA6",
    badge: "Artisanal",
    description: "Ideal for sourdough bakeries, French patisseries, waffle shops, and custom cake studios.",
    themeClass: "theme-bakery"
  },
  {
    id: "fast-food",
    name: "Fast Food",
    tagline: "Punchy red and bright mustard designed for quick scanning",
    category: "Quick Service (QSR)",
    previewBg: "linear-gradient(135deg, #991b1b 0%, #dc2626 100%)",
    accentColor: "#FBBF24",
    badge: "QSR Special",
    description: "Combos, meal deals, wings, pizza slices, and fast order items.",
    themeClass: "theme-fastfood"
  },
  {
    id: "minimal-menu",
    name: "Minimal Menu",
    tagline: "Black-and-white clarity with distraction-free layout",
    category: "Modern Minimalist",
    previewBg: "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
    accentColor: "#FFFFFF",
    badge: "Clean Slate",
    description: "Pure, typographic menu for boutique eateries, cocktail bars, and farm-to-table spots.",
    themeClass: "theme-minimal"
  },
  {
    id: "colorful-food-menu",
    name: "Colorful Food Menu",
    tagline: "Playful multi-hue tags, friendly icons and vibrant food cards",
    category: "Casual & Family",
    previewBg: "linear-gradient(135deg, #065f46 0%, #047857 100%)",
    accentColor: "#34D399",
    badge: "Family Friendly",
    description: "Lively menus for family restaurants, juice bars, ice cream parlors, and diners.",
    themeClass: "theme-colorful"
  }
];

export const SUBSCRIPTION_PLANS = [
  {
    id: "free-trial",
    name: "Free Trial",
    price: 0,
    durationDays: 8,
    durationLabel: "8 Days Free",
    billingCycle: "trial",
    description: "Test drive DineEQR with your complete menu and instantly generated QR code.",
    features: [
      "Dynamic QR code (PNG & SVG)",
      "Mobile-optimized customer view",
      "Unlimited items & categories",
      "Standard menu template"
    ],
    highlight: false,
    ctaText: "Start Free Trial"
  },
  {
    id: "extended-trial",
    name: "Extended Trial Pass",
    price: 100,
    durationDays: 15,
    durationLabel: "15 Days Access",
    billingCycle: "15-day pass",
    description: "Starter pass including custom-branded QR design and up to 8 physical table sticker prints.",
    features: [
      "Everything in Free Trial",
      "15 days active menu hosting",
      "Custom QR design with restaurant branding",
      "Up to 8 small printed QR stickers (Hard copy)",
      "Email & WhatsApp support"
    ],
    highlight: false,
    ctaText: "Get Started"
  },
  {
    id: "monthly-plan",
    name: "Monthly Pro",
    price: 100,
    durationDays: 30,
    durationLabel: "Per Month",
    billingCycle: "monthly",
    description: "The complete digital menu solution for restaurants, cafes, and cloud kitchens.",
    features: [
      "Custom restaurant URL (dineeqr.in/menu/...)",
      "Access to all 8 premium templates",
      "Monthly 3 menu updates / changes included",
      "Customized QR design with 8 small printed stickers (Hard copy)",
      "Priority Black Cardinal support",
      "Zero commission on orders"
    ],
    highlight: true,
    badge: "Best Value",
    ctaText: "Get Started"
  },
  {
    id: "annual-plan",
    name: "Annual Pro",
    price: 1000,
    durationDays: 365,
    durationLabel: "1 Year Validity",
    billingCycle: "annual",
    description: "Complete 1-year digital menu package with maximum savings and zero monthly renewals.",
    features: [
      "Full 1 Year (365 Days) active menu hosting",
      "Save ₹200 vs monthly billing",
      "Custom restaurant URL (dineeqr.in/menu/...)",
      "Access to all 8 premium templates",
      "Monthly 3 menu updates / changes included",
      "Customized QR design with 8 small printed stickers (Hard copy)",
      "Priority Black Cardinal support"
    ],
    highlight: false,
    badge: "1 Year Saver",
    ctaText: "Get Started"
  }
];

export const INITIAL_RESTAURANTS = [
  {
    id: "rest-banke-bihari-fast-food",
    name: BANKE_BIHARI_BRAND.name,
    slug: BANKE_BIHARI_BRAND.slug,
    ownerName: BANKE_BIHARI_BRAND.owner,
    email: "orders@bankebiharifastfood.in",
    phone: BANKE_BIHARI_BRAND.phone,
    address: BANKE_BIHARI_BRAND.location,
    city: BANKE_BIHARI_BRAND.city,
    description: BANKE_BIHARI_BRAND.description,
    tagline: BANKE_BIHARI_BRAND.tagline,
    logo: BANKE_BIHARI_BRAND.logoEmoji,
    logoImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=160&auto=format&fit=crop&q=80",
    coverImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&auto=format&fit=crop&q=85",
    openingHours: BANKE_BIHARI_BRAND.openingHours,
    category: "Pure Veg Fast Food",
    templateId: "poster",
    posterLightApplied: true,
    imageAuditApplied: true,
    localPhotosApplied: true,
    allDishesImagesApplied: true,
    pizzaSplitApplied: true,
    status: "active",
    googleReviewEnabled: false,
    instagramUrl: BANKE_BIHARI_BRAND.instagramUrl,
    instagramEnabled: true,
    subscription: {
      planId: "annual-plan",
      planName: "Annual Pro",
      status: "active",
      startDate: "2026-12-01",
      expiryDate: "2027-12-01",
      paymentStatus: "Verified"
    },
    viewsCount: 1240,
    categories: BANKE_BIHARI_CATEGORIES.filter((c) => c !== "All"),
    items: BANKE_BIHARI_MENU_ITEMS.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      subGroup: item.subGroup || "",
      badge: item.badge || "",
      price: item.price,
      hasSizes: Boolean(item.hasSizes),
      sizes: item.sizes || null,
      spiceLevel: item.spiceLevel ?? 1,
      dietary: item.dietary || "veg",
      description: item.description,
      image: item.image,
      available: item.available !== false,
      featured: Boolean(item.featured)
    })),
    createdAt: "2026-12-01T10:00:00Z"
  }
];

export const INITIAL_ENQUIRIES = [];

export const INITIAL_ANALYTICS = {
  dailyViews: [
    { day: "Mon", views: 240, scans: 195 },
    { day: "Tue", views: 310, scans: 260 },
    { day: "Wed", views: 420, scans: 345 },
    { day: "Thu", views: 390, scans: 310 },
    { day: "Fri", views: 680, scans: 590 },
    { day: "Sat", views: 920, scans: 810 },
    { day: "Sun", views: 850, scans: 740 }
  ],
  deviceBreakdown: [
    { device: "Mobile (iOS / Android)", percentage: 89 },
    { device: "Tablet", percentage: 7 },
    { device: "Desktop", percentage: 4 }
  ],
  recentActivity: [
    { id: "act-1", text: "Digital menu live: Banke Bihari Fast Food (Morena)", time: "Active", type: "register" },
    { id: "act-2", text: "QR code ready for Banke Bihari Fast Food", time: "Active", type: "qr" }
  ]
};
