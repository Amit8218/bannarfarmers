export const PRODUCTS = [
  {
    id: "organic-tomatoes",
    name: "Organic Vine Tomatoes",
    category: "vegetables",
    price: 40,
    originalPrice: 55,
    rating: 4.9,
    reviewsCount: 128,
    badge: "Bestseller",
    stockQuantity: 100,
    images: [
      "/farm/tomatoes.jpg",
      "/farm/mixed-veg.webp"
    ],
    metals: [],
    sizes: ["500g", "1kg", "2kg"],
    description: "Sun-ripened heirloom tomatoes handpicked daily at our family farm. Naturally sweet, juicy, and grown with zero synthetic fertilizers or pesticides.",
    details: [
      "Harvested fresh within 12 hours of dispatch",
      "100% Chemical-free and naturally vine-ripened",
      "Rich in natural lycopene and farm freshness",
      "Packed in breathable eco-friendly paper crates"
    ],
    inStock: true,
    isFeatured: true
  },
  {
    id: "whole-wheat-atta",
    name: "Stone-Ground Whole Wheat",
    category: "grains",
    price: 60,
    originalPrice: 78,
    rating: 4.9,
    reviewsCount: 164,
    badge: "Bestseller",
    stockQuantity: 200,
    images: [
      "/farm/wheat.jpg",
      "/farm/harvest-crate.jpg"
    ],
    metals: [],
    sizes: ["1kg", "5kg", "10kg"],
    description: "Traditional cool stone-milled whole wheat harvested from our organic fields. Preserves natural bran fiber and sweet roasted aroma for soft chapatis all day.",
    details: [
      "Slow chakki-milled in small weekly batches",
      "Unbleached whole grain with natural wheat germ",
      "Zero preservatives or anti-caking additives",
      "Direct harvest from Bannar family farms"
    ],
    inStock: true,
    isFeatured: true
  },
  {
    id: "mixed-vegetables-box",
    name: "Fresh Seasonal Vegetables Basket",
    category: "vegetables",
    price: 200,
    originalPrice: 260,
    rating: 4.8,
    reviewsCount: 92,
    badge: "Trending",
    stockQuantity: 18,
    images: [
      "/farm/mixed-veg.webp",
      "/farm/harvest-crate.jpg"
    ],
    metals: [],
    sizes: ["1kg Basket", "2.5kg Family Box"],
    description: "Chef-curated daily farm harvest featuring crisp seasonal peppers, tender carrots, cauliflower florets, and field-fresh greens picked every morning.",
    details: [
      "Curated mix of 6 to 8 peak-season farm vegetables",
      "Washed in clean filtered borewell water before packing",
      "Naturally sweet flavor without cold-storage wax",
      "Ideal weekly basket for home kitchens"
    ],
    inStock: true,
    isFeatured: true
  },
  {
    id: "organic-green-spinach",
    name: "Organic Green Spinach",
    category: "greens",
    price: 59,
    originalPrice: 79,
    rating: 4.9,
    reviewsCount: 74,
    badge: "Sold Out",
    stockQuantity: 0,
    images: [
      "/farm/spinach.jpg",
      "/farm/fresh-herbs.jpg"
    ],
    metals: [],
    sizes: ["250g Bunch", "500g Family Pack"],
    description: "Tender, iron-rich baby palak leaves bursting with morning dew crunch. Reserve your bunch for our next dawn harvest with a 50% advance booking deposit.",
    details: [
      "Cut at sunrise for crisp stems and sweet leaves",
      "Grown in mineral-rich natural compost beds",
      "Triple-sorted to remove wilted outer leaves",
      "Reserve next batch via 50% Request Item deposit"
    ],
    inStock: false,
    isFeatured: false
  },
  {
    id: "kachi-ghani-mustard-oil",
    name: "Kachi Ghani Cold-Pressed Mustard Oil",
    category: "pantry",
    price: 240,
    originalPrice: 295,
    rating: 5.0,
    reviewsCount: 118,
    badge: "Bestseller",
    stockQuantity: 24,
    images: [
      "/farm/mustard-oil.jpg"
    ],
    metals: [],
    sizes: ["500ml Glass Bottle", "1 Litre Bottle"],
    description: "Wood-pressed from heirloom yellow mustard seeds harvested on our fields. Bold pungent aroma and natural antioxidants preserved through single-press extraction.",
    details: [
      "Cold wood-pressed below 40C to keep natural nutrition",
      "Single-origin non-blended pure yellow sarson",
      "Unrefined and free from chemical solvents",
      "High smoke point for Indian tempering and tadka"
    ],
    inStock: true,
    isFeatured: true
  },
  {
    id: "raw-wildflower-honey",
    name: "Raw Wildflower Farm Honey",
    category: "pantry",
    price: 349,
    originalPrice: 440,
    rating: 4.9,
    reviewsCount: 68,
    badge: "New Arrival",
    stockQuantity: 28,
    images: [
      "/farm/wild-honey.jpg"
    ],
    metals: [],
    sizes: ["250g Glass Jar", "500g Glass Jar"],
    description: "Unheated golden multiflora honey collected ethically from mustard and wild chamomile meadows framing our organic vegetable plots.",
    details: [
      "100% pure unpasteurized raw honey with natural pollen",
      "Zero added sugar, corn syrup, or thermal filtration",
      "Rich golden viscosity packed in reusable glass jars",
      "Small-batch seasonal apiary harvest"
    ],
    inStock: true,
    isFeatured: true
  },
  {
    id: "aged-basmati-rice",
    name: "Aged Organic Basmati Rice",
    category: "grains",
    price: 160,
    originalPrice: 210,
    rating: 4.8,
    reviewsCount: 89,
    badge: "Essential",
    stockQuantity: 45,
    images: [
      "/farm/basmati-rice.jpg"
    ],
    metals: [],
    sizes: ["1kg", "5kg"],
    description: "Naturally aged extra-long slender grains cultivated in Himalayan-fed soil. Cooks fluffy, non-sticky, and aromatic for everyday pulao and biryanis.",
    details: [
      "Aged 18 months naturally for extra length on cooking",
      "Grown without chemical ripening agents or polish",
      "Naturally low glycemic heritage grain",
      "Moisture-sealed food-grade cotton pouch"
    ],
    inStock: true,
    isFeatured: false
  },
  {
    id: "fresh-coriander-mint-trio",
    name: "Fresh Coriander & Mint Bundle",
    category: "greens",
    price: 49,
    originalPrice: 65,
    rating: 4.8,
    reviewsCount: 51,
    badge: "Sold Out",
    stockQuantity: 0,
    images: [
      "/farm/fresh-herbs.jpg",
      "/farm/spinach.jpg"
    ],
    metals: [],
    sizes: ["250g Bundle", "500g Bundle"],
    description: "Fragrant native desi dhaniya and cooling garden pudina harvested on demand. Book ahead for tomorrow morning's cutting via 50% Request Item.",
    details: [
      "Intense essential oil aroma from native seeds",
      "Hand-tied with natural jute twine with roots intact",
      "Zero pesticide spray or chemical dips",
      "Pre-book tomorrow's fresh cutting at 50% deposit"
    ],
    inStock: false,
    isFeatured: false
  }
];

export const CATEGORIES = [
  {
    id: "all",
    label: "All Produce",
    count: 8,
    image: "/farm/harvest-crate.jpg"
  },
  {
    id: "vegetables",
    label: "Fresh Vegetables",
    count: 2,
    image: "/farm/tomatoes.jpg"
  },
  {
    id: "greens",
    label: "Leafy Greens",
    count: 2,
    image: "/farm/spinach.jpg"
  },
  {
    id: "grains",
    label: "Grains & Atta",
    count: 2,
    image: "/farm/wheat.jpg"
  },
  {
    id: "pantry",
    label: "Oils & Honey",
    count: 2,
    image: "/farm/mustard-oil.jpg"
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    handle: "@bannarfarmers",
    image: "/farm/harvest-crate.jpg",
    caption: "Morning fields to kitchen tables. Today's fresh vegetable crates ready for dispatch.",
    productId: "mixed-vegetables-box",
    productName: "Fresh Seasonal Vegetables Basket",
    price: 200
  },
  {
    id: "ig-2",
    handle: "@ananya.kitchen",
    image: "/farm/mustard-oil.jpg",
    caption: "Nothing beats authentic cold-pressed mustard oil straight from yellow sarson fields.",
    productId: "kachi-ghani-mustard-oil",
    productName: "Kachi Ghani Cold-Pressed Mustard Oil",
    price: 240
  },
  {
    id: "ig-3",
    handle: "@rohan_wellness",
    image: "/farm/wild-honey.jpg",
    caption: "Golden raw farm honey in morning warm water. Pure farm goodness without additives.",
    productId: "raw-wildflower-honey",
    productName: "Raw Wildflower Farm Honey",
    price: 349
  },
  {
    id: "ig-4",
    handle: "@meera.homecook",
    image: "/farm/wheat.jpg",
    caption: "Softest rotis all evening thanks to fresh stone-ground organic whole wheat.",
    productId: "whole-wheat-atta",
    productName: "Stone-Ground Whole Wheat",
    price: 60
  }
];

export const REVIEWS = [
  {
    id: "rev-1",
    author: "Ritu Verma",
    city: "Jaipur",
    rating: 5,
    date: "2 days ago",
    title: "Tastes like real home-grown tomatoes again!",
    comment: "The vine tomatoes and spinach smelled like morning rain the moment we opened the box. No plastic wax taste and delivered super fresh right on time.",
    verified: true,
    product: "Organic Vine Tomatoes"
  },
  {
    id: "rev-2",
    author: "Sandeep Kulkarni",
    city: "Pune",
    rating: 5,
    date: "5 days ago",
    title: "Best cold-pressed mustard oil and whole wheat atta",
    comment: "Ordered both the Kachi Ghani mustard oil and 5kg Whole Wheat. The aroma during tadka is unmatched and the rotis stay soft until night.",
    verified: true,
    product: "Kachi Ghani Cold-Pressed Mustard Oil"
  },
  {
    id: "rev-3",
    author: "Kavita Nair",
    city: "Bengaluru",
    rating: 5,
    date: "1 week ago",
    title: "Love the 50% Request Item option for fresh spinach",
    comment: "When fresh palak went out of stock, we reserved the next morning harvest with 50% advance booking. Clean WhatsApp updates and super easy checkout.",
    verified: true,
    product: "Organic Green Spinach"
  }
];

export const FAQS = [
  {
    q: "How fresh is BannarFarmers produce and what is your delivery timeline?",
    a: "We are a family-run organic farm harvesting produce daily without synthetic chemicals or pesticides. Orders above ₹499 qualify for free doorstep delivery, and in-stock baskets ship within 24 hours."
  },
  {
    q: "How does Request Item (50% Deposit) work for sold-out greens?",
    a: "Seasonal leafy greens like Organic Spinach are harvested in limited morning batches. Paying a 50% advance booking deposit reserves your share from the very next farm harvest, with the remaining 50% payable upon harvest readiness before dispatch."
  }
];
