// DineEQR by Black Cardinal — Storage Manager
import { INITIAL_RESTAURANTS, INITIAL_ENQUIRIES, INITIAL_ANALYTICS, TEMPLATES, SUBSCRIPTION_PLANS } from "./seedData";
import { validateBackupSchema } from "../utils/security";

const STORAGE_KEYS = {
  RESTAURANTS: "dineeqr_restaurants_v5",
  ENQUIRIES: "dineeqr_enquiries_v5",
  ANALYTICS: "dineeqr_analytics_v5",
  SETTINGS: "dineeqr_settings_v5"
};

const LEGACY_KEYS = {
  RESTAURANTS: "dineeqr_restaurants_v4",
  ENQUIRIES: "dineeqr_enquiries_v4",
  ANALYTICS: "dineeqr_analytics_v4",
  SETTINGS: "dineeqr_settings_v4"
};

const REMOVED_DUMMY_RESTAURANT_IDS = new Set([
  "rest-urban-roast",
  "rest-bombay-patty",
  "rest-la-croissant",
  "rest-cardinal-spice",
  "rest-jatt-roll-menu"
]);

const REMOVED_DUMMY_ENQUIRY_IDS = new Set([
  "enq-101",
  "enq-102",
  "enq-103",
  "enq-104"
]);

function applyBankeBihariPizzaSplit(record, bbSeed) {
  if (!record || record.slug !== "banke-bihari-fast-food" || record.pizzaSplitApplied) {
    return { record, updated: false };
  }

  const seedMap = new Map((bbSeed?.items || []).map((si) => [si.id, si]));
  const nextCategories = [];
  const sourceCategories = Array.isArray(record.categories) ? record.categories : [];

  for (const cat of sourceCategories) {
    if (cat === "Pizza") {
      if (!nextCategories.includes("Mini Pizza")) nextCategories.push("Mini Pizza");
      if (!nextCategories.includes("Big Pizza")) nextCategories.push("Big Pizza");
    } else if (!nextCategories.includes(cat)) {
      nextCategories.push(cat);
    }
  }

  if (nextCategories.length === 0 && bbSeed?.categories) {
    nextCategories.push(...bbSeed.categories);
  }

  const nextItems = Array.isArray(record.items)
    ? record.items.map((item) => {
        if (item.category !== "Pizza") return item;
        const seedItem = seedMap.get(item.id);
        if (seedItem) {
          return {
            ...item,
            category: seedItem.category,
            subGroup: seedItem.subGroup || item.subGroup
          };
        }
        const lowerName = (item.name || "").toLowerCase();
        const isBig =
          item.subGroup === "Big Pizza" ||
          item.badge === "Big Pizza" ||
          lowerName.includes("(big)") ||
          /\bbig\b/.test(lowerName);
        const splitCat = isBig ? "Big Pizza" : "Mini Pizza";
        return {
          ...item,
          category: splitCat,
          subGroup: splitCat
        };
      })
    : record.items;

  return {
    record: {
      ...record,
      categories: nextCategories,
      items: nextItems,
      pizzaSplitApplied: true
    },
    updated: true
  };
}

export const storage = {
  // Restaurants
  getRestaurants() {
    try {
      const v5Data = localStorage.getItem(STORAGE_KEYS.RESTAURANTS);
      if (v5Data) {
        let parsed = JSON.parse(v5Data);
        if (Array.isArray(parsed) && parsed.length > 0) {
          let changed = false;
          const bbSeed = INITIAL_RESTAURANTS.find(r => r.slug === "banke-bihari-fast-food");
          if (bbSeed && !parsed.some(r => r.slug === "banke-bihari-fast-food" || r.id === bbSeed.id)) {
            parsed = [...parsed, bbSeed];
            changed = true;
          } else if (bbSeed) {
            parsed = parsed.map(r => {
              if (r.slug === "banke-bihari-fast-food") {
                const updates = {};
                if (!r.instagramUrl) {
                  updates.instagramUrl = bbSeed.instagramUrl;
                  updates.instagramEnabled = true;
                }
                if (!r.posterLightApplied) {
                  updates.templateId = "poster";
                  updates.posterLightApplied = true;
                }
                if ((!r.imageAuditApplied || !r.localPhotosApplied || !r.allDishesImagesApplied) && Array.isArray(r.items)) {
                  const seedMap = new Map((bbSeed.items || []).map((si) => [si.id, si]));
                  updates.items = r.items.map((item) => {
                    const seedItem = seedMap.get(item.id);
                    if (!seedItem) return item;
                    return {
                      ...seedItem,
                      ...item,
                      image:
                        item.image && item.image.startsWith("data:")
                          ? item.image
                          : seedItem.image,
                      hasSizes: seedItem.hasSizes ?? item.hasSizes,
                      sizes: seedItem.sizes ?? item.sizes,
                      subGroup: seedItem.subGroup ?? item.subGroup
                    };
                  });
                  updates.imageAuditApplied = true;
                  updates.localPhotosApplied = true;
                  updates.allDishesImagesApplied = true;
                }
                if (Object.keys(updates).length > 0) {
                  changed = true;
                  r = { ...r, ...updates };
                }
                const splitResult = applyBankeBihariPizzaSplit(r, bbSeed);
                if (splitResult.updated) {
                  changed = true;
                  return splitResult.record;
                }
                return r;
              }
              return r;
            });
          }
          if (changed) localStorage.setItem(STORAGE_KEYS.RESTAURANTS, JSON.stringify(parsed));
          return parsed;
        }
      }

      // Migrate from v4/v3/v2/v1 while purging JATT ROLL MENU, The Spice Route, and dummy records
      const legacyData =
        localStorage.getItem(LEGACY_KEYS.RESTAURANTS) ||
        localStorage.getItem("dineeqr_restaurants_v3") ||
        localStorage.getItem("dineeqr_restaurants_v2") ||
        localStorage.getItem("dineqr_restaurants_v2");
      if (legacyData) {
        let parsed = JSON.parse(legacyData);
        if (Array.isArray(parsed)) {
          const bbSeed = INITIAL_RESTAURANTS.find(r => r.slug === "banke-bihari-fast-food");
          let cleaned = parsed
            .filter(r => !REMOVED_DUMMY_RESTAURANT_IDS.has(r.id) && r.slug !== "jatt-roll-menu" && r.slug !== "the-spice-route")
            .map(r => {
              const updated = (r.slug === "banke-bihari-fast-food" && !r.posterLightApplied)
                ? { ...r, templateId: "poster", posterLightApplied: true }
                : r;
              return applyBankeBihariPizzaSplit(updated, bbSeed).record;
            });
          for (const seed of INITIAL_RESTAURANTS) {
            if (!cleaned.some(r => r.slug === seed.slug || r.id === seed.id)) {
              cleaned = [...cleaned, seed];
            }
          }
          localStorage.setItem(STORAGE_KEYS.RESTAURANTS, JSON.stringify(cleaned));
          return cleaned;
        }
      }
    } catch (e) {
      console.warn("Error reading restaurants from localStorage", e);
    }
    // Initialize with clean seed
    localStorage.setItem(STORAGE_KEYS.RESTAURANTS, JSON.stringify(INITIAL_RESTAURANTS));
    return INITIAL_RESTAURANTS;
  },

  saveRestaurants(restaurants) {
    try {
      localStorage.setItem(STORAGE_KEYS.RESTAURANTS, JSON.stringify(restaurants));
    } catch (e) {
      console.error("Error saving restaurants", e);
    }
  },

  getRestaurantBySlug(slug) {
    const list = this.getRestaurants();
    return list.find(r => r.slug === slug || r.id === slug);
  },

  getRestaurantById(id) {
    const list = this.getRestaurants();
    return list.find(r => r.id === id);
  },

  saveRestaurant(restaurant) {
    const list = this.getRestaurants();
    const existingIndex = list.findIndex(r => r.id === restaurant.id);
    let updated;
    if (existingIndex >= 0) {
      updated = [...list];
      updated[existingIndex] = { ...updated[existingIndex], ...restaurant, updatedAt: new Date().toISOString() };
    } else {
      updated = [restaurant, ...list];
    }
    this.saveRestaurants(updated);
    return updated;
  },

  deleteRestaurant(id) {
    const list = this.getRestaurants();
    const filtered = list.filter(r => r.id !== id);
    this.saveRestaurants(filtered);
    return filtered;
  },

  incrementRestaurantViews(slug) {
    const list = this.getRestaurants();
    const index = list.findIndex(r => r.slug === slug || r.id === slug);
    if (index >= 0) {
      const updated = [...list];
      updated[index] = {
        ...updated[index],
        viewsCount: (updated[index].viewsCount || 0) + 1
      };
      this.saveRestaurants(updated);
      return updated[index];
    }
    return null;
  },

  // Enquiries
  getEnquiries() {
    try {
      const v3Data = localStorage.getItem(STORAGE_KEYS.ENQUIRIES);
      if (v3Data) {
        const parsed = JSON.parse(v3Data);
        if (Array.isArray(parsed)) return parsed;
      }

      // Migrate real enquiries while dropping old dummy sample leads
      const legacyData =
        localStorage.getItem(LEGACY_KEYS.ENQUIRIES) ||
        localStorage.getItem("dineeqr_enquiries_v3") ||
        localStorage.getItem("dineeqr_enquiries_v2") ||
        localStorage.getItem("dineqr_enquiries_v2");
      if (legacyData) {
        const parsed = JSON.parse(legacyData);
        if (Array.isArray(parsed)) {
          const cleaned = parsed.filter(item => !REMOVED_DUMMY_ENQUIRY_IDS.has(item.id));
          localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(cleaned));
          return cleaned;
        }
      }
    } catch (e) {
      console.warn("Error reading enquiries", e);
    }
    localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(INITIAL_ENQUIRIES));
    return INITIAL_ENQUIRIES;
  },

  saveEnquiries(enquiries) {
    try {
      localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(enquiries));
    } catch (e) {
      console.error("Error saving enquiries", e);
    }
  },

  addEnquiry(enquiry) {
    const list = this.getEnquiries();
    const newEnquiry = {
      id: `enq-${Date.now()}`,
      date: new Date().toISOString(),
      status: "New",
      ...enquiry
    };
    const updated = [newEnquiry, ...list];
    this.saveEnquiries(updated);
    return newEnquiry;
  },

  updateEnquiryStatus(id, status) {
    const list = this.getEnquiries();
    const updated = list.map(item => item.id === id ? { ...item, status } : item);
    this.saveEnquiries(updated);
    return updated;
  },

  deleteEnquiry(id) {
    const list = this.getEnquiries();
    const updated = list.filter(item => item.id !== id);
    this.saveEnquiries(updated);
    return updated;
  },

  // Settings
  getSettings() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS) || localStorage.getItem(LEGACY_KEYS.SETTINGS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn("Error reading settings", e);
    }
    return {
      currency: "₹",
      brandName: "DineEQR",
      parentCompany: "Black Cardinal",
      supportEmail: "blackcardinalbusiness@gmail.com",
      supportPhone: "+91 7067492239",
      whatsappPhone: "+91 8815806560",
      location: "Morena, MP",
      instagram: "blackcardinal1",
      baseUrl: typeof window !== "undefined" ? window.location.origin : "https://dineeqr.blackcardinal.in"
    };
  },

  saveSettings(settings) {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Reset to seed
  resetAllData() {
    localStorage.setItem(STORAGE_KEYS.RESTAURANTS, JSON.stringify(INITIAL_RESTAURANTS));
    localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(INITIAL_ENQUIRIES));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({
      currency: "₹",
      brandName: "DineEQR",
      parentCompany: "Black Cardinal",
      supportEmail: "blackcardinalbusiness@gmail.com",
      supportPhone: "+91 7067492239",
      whatsappPhone: "+91 8815806560",
      location: "Morena, MP",
      instagram: "blackcardinal1"
    }));
    return {
      restaurants: INITIAL_RESTAURANTS,
      enquiries: INITIAL_ENQUIRIES
    };
  },

  // Export JSON backup
  exportBackup() {
    const payload = {
      version: "2.0.0",
      timestamp: new Date().toISOString(),
      restaurants: this.getRestaurants(),
      enquiries: this.getEnquiries(),
      settings: this.getSettings()
    };
    return JSON.stringify(payload, null, 2);
  },

  // Import JSON backup
  importBackup(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (!validateBackupSchema(data)) {
        console.warn("Rejected JSON backup import: Schema validation failed.");
        return false;
      }
      this.saveRestaurants(data.restaurants);
      if (Array.isArray(data.enquiries)) this.saveEnquiries(data.enquiries);
      if (data.settings && typeof data.settings === "object") this.saveSettings(data.settings);
      return true;
    } catch (e) {
      console.error("Invalid backup file", e);
      return false;
    }
  }
};

export const slugify = (str) => {
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
};
