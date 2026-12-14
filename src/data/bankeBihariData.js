// Banke Bihari Fast Food — Official Brand & Menu Data
// Theme: Royal Purple, Magenta Glow, Bright Golden Yellow & Crimson Red

export const BANKE_BIHARI_BRAND = {
  id: "banke-bihari-fast-food",
  name: "Banke Bihari Fast Food",
  slug: "banke-bihari-fast-food",
  blessing: "|| श्री राधे-कृष्णा ||",
  subtitle: "Pizza | Patties | Burger | Sandwich | Chowmein | Maggi | Shake | Rolls",
  tagline: "Tasty Food... Happy Mood...",
  owner: "Suraj",
  experience: "8 Saal",
  description:
    "100% Pure Veg Fast Food Kitchen in Morena serving freshly baked Mini & Big Pizzas, Crispy Patties, Burgers, Sandwiches, Chowmein, Maggi, Kulhad Specials, Shakes, Cold Coffee & Wrap Rolls.",
  badge: "100% PURE VEG",
  openingHours: "11:00 AM – 10:30 PM (Daily)",
  location: "Agrasen Park ke samne, Bunty Chai wale ke bagal se",
  city: "Jivaji Ganj, Morena",
  phone: "+91 8349907571",
  phoneDisplay: "8349907571",
  whatsapp: "918349907571",
  instagramUrl: "https://www.instagram.com/banke_bihari_fastfood_adda?knvt=MWdrYmVxbnYwZ2cybg==",
  instagramHandle: "@banke_bihari_fastfood_adda",
  logoEmoji: "🍕",
  logoImage: "/images/logo/banke-bihari-logo.png",
  accentColor: "#FACC15",
  secondaryColor: "#DC2626",
  darkColor: "#1B0636",
  menuUrl: "https://dineeqr.krishnaguptaedu-04.workers.dev/banke-bihari-fast-food"
};

export function isItemOfferActive(item) {
  if (!item?.offerValidTill) return true;
  const now = new Date();
  const localToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return localToday <= item.offerValidTill;
}

export const BANKE_BIHARI_CATEGORIES = [
  "All",
  "Special Combo",
  "Mini Pizza",
  "Big Pizza",
  "Patties",
  "Burger",
  "Sandwich",
  "Chowmein",
  "Maggi",
  "Kulhad Special",
  "Shake",
  "Cold Coffee",
  "Wrap Rolls"
];

export const BANKE_BIHARI_MENU_ITEMS = [
  // ================= SPECIAL COMBO (VALID TILL 31 DEC 2026) =================
  {
    id: "bb-combo-1",
    name: "Special Cheese Combo",
    category: "Special Combo",
    subGroup: "Special Combo",
    dietary: "veg",
    price: 199,
    originalPrice: 257,
    offerValidTill: "2026-12-31",
    offerLabel: "Offer till 31 Dec 2026",
    badge: "Save ₹58",
    description:
      "Cheese Patties (₹50) + Cheese Burger (₹69) + Ultimate Sandwich (₹59) + Mini Cheese Pizza (₹79) • Offer valid till 31 Dec 2026.",
    comboItems: [
      {
        name: "Cheese Patties",
        price: 50,
        image: "/images/dishes/cheese-cream-patties.jpg"
      },
      {
        name: "Cheese Burger",
        price: 69,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&auto=format&fm=webp&fit=crop&q=75"
      },
      {
        name: "Ultimate Sandwich",
        price: 59,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&auto=format&fm=webp&fit=crop&q=75"
      },
      {
        name: "Mini Cheese Pizza",
        price: 79,
        image: "/images/dishes/cheese-pizza-mini.jpg"
      }
    ],
    image: "/images/dishes/combo-199.jpg",
    spiceLevel: 1,
    featured: true,
    available: true
  },
  {
    id: "bb-combo-2",
    name: "Special Classic Combo",
    category: "Special Combo",
    subGroup: "Special Combo",
    dietary: "veg",
    price: 149,
    originalPrice: 188,
    offerValidTill: "2026-12-31",
    offerLabel: "Offer till 31 Dec 2026",
    badge: "Save ₹39",
    description:
      "Paneer Patties (₹30) + Burger (₹49) + Sandwich (₹59) + Maggi (₹50) • Offer valid till 31 Dec 2026.",
    comboItems: [
      {
        name: "Paneer Patties",
        price: 30,
        image: "/images/dishes/sp-paneer-patties.jpg"
      },
      {
        name: "Aalu Tikki Burger",
        price: 49,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&auto=format&fm=webp&fit=crop&q=75"
      },
      {
        name: "Ultimate Sandwich",
        price: 59,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&auto=format&fm=webp&fit=crop&q=75"
      },
      {
        name: "Vegetable Maggi",
        price: 50,
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&auto=format&fm=webp&fit=crop&q=75"
      }
    ],
    image: "/images/dishes/combo-149.jpg",
    spiceLevel: 1,
    featured: true,
    available: true
  },

  // ================= PIZZA (MINI PIZZA) =================
  {
    id: "bb-mini-pizza-1",
    name: "Mini Pizza",
    category: "Mini Pizza",
    subGroup: "Mini Pizza",
    dietary: "veg",
    price: 69,
    badge: "Mini Pizza",
    description: "Freshly baked mini crust pizza topped with tangy pizza sauce, veggies and melted cheese.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-mini-pizza-2",
    name: "Cheese Pizza (Mini)",
    category: "Mini Pizza",
    subGroup: "Mini Pizza",
    dietary: "veg",
    price: 79,
    badge: "Mini Pizza",
    description: "Loaded mozzarella cheese baked on a crisp golden mini pizza base.",
    image: "/images/dishes/combo-199.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-mini-pizza-3",
    name: "Sp Cheese Paneer (Mini)",
    category: "Mini Pizza",
    subGroup: "Mini Pizza",
    dietary: "veg",
    price: 99,
    badge: "Mini Pizza",
    description: "Special spiced paneer cubes with rich cheese and crunchy veggies on a mini crust.",
    image: "/images/dishes/sp-cheese-paneer-mini-pizza.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-mini-pizza-4",
    name: "Sp Double Cheese (Mini)",
    category: "Mini Pizza",
    subGroup: "Mini Pizza",
    dietary: "veg",
    price: 119,
    badge: "Mini Pizza",
    description: "Extra double layer of creamy melted cheese on a crisp mini crust.",
    image: "/images/dishes/sp-double-cheese-mini-pizza.jpg",
    spiceLevel: 1,
    featured: true,
    available: true
  },

  // ================= PIZZA (BIG PIZZA) =================
  {
    id: "bb-big-pizza-1",
    name: "Cream Pizza (Big)",
    category: "Big Pizza",
    subGroup: "Big Pizza",
    dietary: "veg",
    price: 119,
    badge: "Big Pizza",
    description: "Large hand-stretched crust topped with rich creamy dressing, veggies and baked cheese.",
    image: "/images/dishes/cream-pizza.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-big-pizza-2",
    name: "Cheese Pizza (Big)",
    category: "Big Pizza",
    subGroup: "Big Pizza",
    dietary: "veg",
    price: 139,
    badge: "Big Pizza",
    description: "Classic large cheese pizza bursting with golden bubbling mozzarella.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-big-pizza-3",
    name: "Cheese Paneer (Big)",
    category: "Big Pizza",
    subGroup: "Big Pizza",
    dietary: "veg",
    price: 149,
    badge: "Big Pizza",
    description: "Soft marinated paneer chunks layered with cheese, onion and capsicum on a big base.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-big-pizza-4",
    name: "Cheese Sweet Corn (Big)",
    category: "Big Pizza",
    subGroup: "Big Pizza",
    dietary: "veg",
    price: 159,
    badge: "Big Pizza",
    description: "Juicy golden sweet corn kernels baked over creamy mozzarella and tangy tomato base.",
    image: "/images/dishes/cheese-sweet-corn-pizza.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-big-pizza-5",
    name: "Tandoori Cheese Paneer (Big)",
    category: "Big Pizza",
    subGroup: "Big Pizza",
    dietary: "veg",
    price: 169,
    badge: "Big Pizza",
    description: "Smoky tandoori sauce base with spiced paneer cubes, crisp veggies and generous cheese.",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-big-pizza-6",
    name: "Special Banke Bihari (Big)",
    category: "Big Pizza",
    subGroup: "Big Pizza",
    dietary: "veg",
    price: 199,
    badge: "House Special",
    description: "Our signature loaded large pizza packed with double cheese, paneer, sweet corn, special sauces and veggies.",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 2,
    featured: true,
    available: true
  },

  // ================= PATTIES =================
  {
    id: "bb-pat-1",
    name: "Sp Paneer Patties",
    category: "Patties",
    dietary: "veg",
    price: 30,
    badge: "Classic",
    description: "Flaky hot puff pastry stuffed with seasoned masala potato & soft paneer.",
    image: "/images/dishes/combo-149.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-pat-2",
    name: "Cut Gravy Patties",
    category: "Patties",
    dietary: "veg",
    price: 40,
    badge: "Street Style",
    description: "Crispy crushed patties topped with tangy red & green chutneys, onion and gravy.",
    image: "/images/dishes/cut-gravy-patties.jpg",
    spiceLevel: 2,
    featured: false,
    available: true
  },
  {
    id: "bb-pat-3",
    name: "Cream Cut Paneer Patties",
    category: "Patties",
    dietary: "veg",
    price: 40,
    badge: "Creamy",
    description: "Cut puff patties dressed with rich fresh cream, paneer bits, sev and house spices.",
    image: "/images/dishes/cream-cut-paneer-patties.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-pat-4",
    name: "Ultimate Patties",
    category: "Patties",
    dietary: "veg",
    price: 50,
    badge: "",
    description: "Loaded masala patties packed with sauces, crunchy veggies, and signature seasoning.",
    image: "/images/dishes/ultimate-patties.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-pat-5",
    name: "Chur Chur Patties",
    category: "Patties",
    dietary: "veg",
    price: 50,
    badge: "Crunchy",
    description: "Crushed crispy golden patties tossed chaat-style with chutneys, namkeen and tangy masala.",
    image: "/images/dishes/chur-chur-patties.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-pat-6",
    name: "Cheese Cream Patties",
    category: "Patties",
    dietary: "veg",
    price: 50,
    badge: "Cheesy",
    description: "Flaky patties layered with liquid cheese, creamy mayo and aromatic herbs.",
    image: "/images/dishes/cheese-cream-patties.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-pat-7",
    name: "Cheese Sweet Corn Patties",
    category: "Patties",
    dietary: "veg",
    price: 60,
    badge: "Sweet Corn",
    description: "Hot puff pastry filled with sweet golden corn, melted cheese and creamy sauces.",
    image: "/images/dishes/cheese-sweet-corn-patties.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-pat-8",
    name: "Sp. Cheese Patties",
    category: "Patties",
    dietary: "veg",
    price: 60,
    badge: "Special",
    description: "Special chef-style cheesy puff patties loaded with extra mozzarella & spices.",
    image: "/images/dishes/sp-cheese-patties.jpg",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-pat-9",
    name: "Sp. Cheese Paneer Patties",
    category: "Patties",
    dietary: "veg",
    price: 70,
    badge: "Special",
    description: "Generous paneer cubes, melted cheese, veggies and special sauces inside crispy patties.",
    image: "/images/dishes/sp-cheese-paneer-patties.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-pat-10",
    name: "Sp. Pizza Patties",
    category: "Patties",
    dietary: "veg",
    price: 70,
    badge: "Pizza Style",
    description: "Baked pizza-style patties topped with pizza sauce, oregano, chili flakes and melted cheese.",
    image: "/images/dishes/sp-pizza-patties.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-pat-11",
    name: "Sp. Tandoori Patties",
    category: "Patties",
    dietary: "veg",
    price: 70,
    badge: "Tandoori",
    description: "Patties infused with smoky tandoori mayo, crunchy onions and paneer seasoning.",
    image: "/images/dishes/sp-tandoori-patties.jpg",
    spiceLevel: 2,
    featured: false,
    available: true
  },
  {
    id: "bb-pat-12",
    name: "Sp. Banke Bihari Patties",
    category: "Patties",
    dietary: "veg",
    price: 80,
    badge: "House Special",
    description: "Our heaviest, richest signature patties loaded with cheese, paneer, sweet corn, cream & special sauces.",
    image: "/images/dishes/sp-banke-bihari-patties.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  },

  // ================= BURGER =================
  {
    id: "bb-burger-1",
    name: "Aalu Tikki Burger",
    category: "Burger",
    dietary: "veg",
    price: 49,
    badge: "Classic",
    description: "Crispy golden spiced aloo tikki with fresh veggies and creamy burger sauce in a soft bun.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-burger-2",
    name: "Cheese Burger",
    category: "Burger",
    dietary: "veg",
    price: 69,
    badge: "Cheesy",
    description: "Crisp veggie patty topped with melted cheese slice, crunchy lettuce, tomato and tangy mayo.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: true,
    available: true
  },
  {
    id: "bb-burger-3",
    name: "Cheese Tandoori Paneer Burger",
    category: "Burger",
    dietary: "veg",
    price: 89,
    badge: "Tandoori",
    description: "Rich tandoori spiced paneer patty, melted cheese, smoky tandoori mayo and fresh crisp veggies.",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 2,
    featured: true,
    available: true
  },

  // ================= SANDWICH =================
  {
    id: "bb-sand-1",
    name: "Ultimate Sandwich",
    category: "Sandwich",
    dietary: "veg",
    price: 59,
    badge: "Grilled",
    description: "Toasted triple-layer grilled sandwich packed with spiced veggies, green chutney and creamy spread.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-sand-2",
    name: "Cheese Paneer Sandwich",
    category: "Sandwich",
    dietary: "veg",
    price: 69,
    badge: "Cheesy",
    description: "Butter-grilled sandwich stuffed with soft masala paneer, melted cheese and crisp vegetables.",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: true,
    available: true
  },

  // ================= CHOWMEIN =================
  {
    id: "bb-chaw-1",
    name: "Desi Street Chowmein",
    category: "Chowmein",
    dietary: "veg",
    price: 30,
    hasSizes: true,
    sizes: {
      half: { label: "Half", price: 30 },
      full: { label: "Full", price: 60 }
    },
    badge: "Wok Tossed",
    description: "Smoky wok-tossed street noodles cooked with shredded cabbage, capsicum, onion, soy & chili sauce.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 2,
    featured: true,
    available: true
  },

  // ================= MAGGI =================
  {
    id: "bb-maggi-1",
    name: "Vegetable Maggi",
    category: "Maggi",
    dietary: "veg",
    price: 50,
    badge: "Classic",
    description: "Steaming hot masala Maggi cooked with fresh crunchy carrots, peas, capsicum, onions and aromatic spices.",
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-maggi-2",
    name: "Cheese Maggi",
    category: "Maggi",
    dietary: "veg",
    price: 70,
    badge: "Cheesy",
    description: "Creamy masala Maggi topped with generous melted cheese and butter.",
    image: "/images/dishes/cheese-maggi.jpg",
    spiceLevel: 1,
    featured: true,
    available: true
  },

  // ================= KULHAD SPECIAL =================
  {
    id: "bb-kulhad-1",
    name: "Kulhad Maggi",
    category: "Kulhad Special",
    dietary: "veg",
    price: 60,
    badge: "Kulhad",
    description: "Spiced cheese & masala Maggi baked and served piping hot in a traditional earthen kulhad.",
    image: "/images/dishes/kulhad-maggi.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  },
  {
    id: "bb-kulhad-2",
    name: "Kulhad Pizza",
    category: "Kulhad Special",
    dietary: "veg",
    price: 60,
    badge: "Kulhad",
    description: "Cheesy bread chunks, pizza sauce, paneer, sweet corn & herbs baked to gooey perfection in a kulhad.",
    image: "/images/dishes/kulhad-pizza.jpg",
    spiceLevel: 1,
    featured: true,
    available: true
  },

  // ================= SHAKE =================
  {
    id: "bb-shake-1",
    name: "Strawberry Shake",
    category: "Shake",
    dietary: "veg",
    price: 59,
    badge: "Chilled",
    description: "Thick creamy chilled strawberry milkshake blended to perfection.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 0,
    featured: false,
    available: true
  },
  {
    id: "bb-shake-2",
    name: "Pineapple Shake",
    category: "Shake",
    dietary: "veg",
    price: 59,
    badge: "Refreshing",
    description: "Sweet tropical pineapple creamy shake served chilled.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 0,
    featured: false,
    available: true
  },
  {
    id: "bb-shake-3",
    name: "Mango Shake",
    category: "Shake",
    dietary: "veg",
    price: 59,
    badge: "Seasonal",
    description: "Rich velvety mango milkshake with pure ripe mango flavour.",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 0,
    featured: true,
    available: true
  },

  // ================= COLD COFFEE =================
  {
    id: "bb-coffee-1",
    name: "Cold Coffee",
    category: "Cold Coffee",
    dietary: "veg",
    price: 60,
    badge: "Chilled",
    description: "Classic frothy chilled espresso blended with milk and sugar.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 0,
    featured: true,
    available: true
  },
  {
    id: "bb-coffee-2",
    name: "Chocolate Cold Coffee",
    category: "Cold Coffee",
    dietary: "veg",
    price: 80,
    badge: "Choco Thick",
    description: "Frothy iced cold coffee swirled with rich chocolate syrup and cocoa.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 0,
    featured: true,
    available: true
  },

  // ================= WRAP ROLLS =================
  {
    id: "bb-roll-1",
    name: "Veg Wrap Roll",
    category: "Wrap Rolls",
    dietary: "veg",
    price: 60,
    badge: "Fresh Wrap",
    description: "Warm flatbread wrapped around seasoned crispy veggies, sauces and crunchy onions.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&h=400&auto=format&fm=webp&fit=crop&q=75",
    spiceLevel: 1,
    featured: false,
    available: true
  },
  {
    id: "bb-roll-2",
    name: "Paneer Wrap Roll",
    category: "Wrap Rolls",
    dietary: "veg",
    price: 70,
    badge: "Paneer Wrap",
    description: "Spiced golden paneer filling wrapped with creamy sauces, crisp veggies & masala.",
    image: "/images/dishes/paneer-wrap-roll.jpg",
    spiceLevel: 2,
    featured: true,
    available: true
  }
];
