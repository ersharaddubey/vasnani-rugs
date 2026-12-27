// Public domain carpet photos from The Met (via Wikimedia Commons)
const files = [
  "The 'Simonetti' Carpet MET TP342E.jpg",
  "Vase Carpet MET TP344.jpg",
  "Carpet with Palm Trees, Ibexes, and Birds MET TP283B.jpg",
  "Prayer Rug - Iran - 16th century - MET - Inventory number 17.120.124.jpg",
  "'Lotto' Carpet MET wb-08.167.1.jpeg",
  "Wagner Garden Carpet, Burrell Gollection.jpg",
  "Carpet MET 118560.jpg",
  "Carpet MET 127692.jpg",
  "Carpet MET 127693.jpg",
  "Carpet MET 130797.jpg",
  "Carpet MET 151771.jpg",
  "Carpet MET 204610.jpg",
];

const url = (name, width = 600) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=${width}`;

export const photos = files.map((f) => url(f, 600));
export const banners = [
  url("Carpet - Iran - 16th century - MET - Inventory number 17.120.127.jpg", 1600),
  url("Carpet MET DT5454.jpg", 1600),
  url("The 'Simonetti' Carpet MET TP342E.jpg", 1600),
  url("Vase Carpet MET TP344.jpg", 1600),
  url("Carpet with Palm Trees, Ibexes, and Birds MET TP283B.jpg", 1600),
];

export const products = [
  {
    id: 1,
    name: "Neel Bagh",
    price: 48000,
    originalPrice: 56000,
    category: "Living Room",
    weave: "Hand Knotted",
    size: "5×8 ft",
    color: "Deep Blue",
    badge: "Bestseller",
    image: photos[0],
    description: "A rich indigo hand-knotted masterpiece inspired by Mughal gardens.",
    artisan: { name: "Meena Devi", village: "Jaipur region", days: 45 },
    sampleAvailable: true,
  },
  {
    id: 2,
    name: "Laal Qila",
    price: 56000,
    originalPrice: 62000,
    category: "Dining Room",
    weave: "Hand Knotted",
    size: "6×9 ft",
    color: "Crimson",
    badge: "New",
    image: photos[1],
    description: "Bold red tones with intricate geometric borders.",
    artisan: { name: "Ramesh Kumar", village: "Bhadohi", days: 52 },
    sampleAvailable: true,
  },
  {
    id: 3,
    name: "Haldi",
    price: 18500,
    originalPrice: 22000,
    category: "Bedroom",
    weave: "Hand Tufted",
    size: "5×7 ft",
    color: "Mustard",
    badge: null,
    image: photos[2],
    description: "Warm turmeric hues perfect for cozy bedrooms.",
    artisan: { name: "Sunita Bai", village: "Mirzapur", days: 18 },
    sampleAvailable: true,
  },
  {
    id: 4,
    name: "Sagar",
    price: 22000,
    originalPrice: 25000,
    category: "Living Room",
    weave: "Hand Loom",
    size: "5×8 ft",
    color: "Ocean Blue",
    badge: null,
    image: photos[3],
    description: "Soft hand-loom weave with calming blue palette.",
    artisan: { name: "Anil Sharma", village: "Agra", days: 22 },
    sampleAvailable: false,
  },
  {
    id: 5,
    name: "Gulabi Nagar",
    price: 9800,
    originalPrice: 12000,
    category: "Bedroom",
    weave: "Flat Weave",
    size: "4×6 ft",
    color: "Blush Pink",
    badge: "Sale",
    image: photos[4],
    description: "Light and reversible flat weave in soft pink.",
    artisan: { name: "Kavita", village: "Panipat", days: 12 },
    sampleAvailable: true,
  },
  {
    id: 6,
    name: "Aravalli",
    price: 12500,
    originalPrice: 15000,
    category: "Dining Room",
    weave: "Flat Weave",
    size: "5×7 ft",
    color: "Forest Green",
    badge: null,
    image: photos[5],
    description: "Earthy green tones inspired by the Aravalli hills.",
    artisan: { name: "Pooja Meena", village: "Rajasthan", days: 14 },
    sampleAvailable: true,
  },
  {
    id: 7,
    name: "Jharokha",
    price: 32000,
    originalPrice: 38000,
    category: "Hallway",
    weave: "Hand Knotted",
    size: "2.5×8 ft",
    color: "Rose",
    badge: "Bestseller",
    image: photos[6],
    description: "Elegant runner with traditional jharokha motifs.",
    artisan: { name: "Laxmi", village: "Jaipur region", days: 38 },
    sampleAvailable: true,
  },
  {
    id: 8,
    name: "Titli",
    price: 14500,
    originalPrice: 17000,
    category: "Kids Room",
    weave: "Hand Tufted",
    size: "4×6 ft",
    color: "Sky Blue",
    badge: "New",
    image: photos[7],
    description: "Playful butterfly-inspired design for children's spaces.",
    artisan: { name: "Rekha", village: "Bhadohi", days: 16 },
    sampleAvailable: true,
  },
  {
    id: 9,
    name: "Registan",
    price: 26000,
    originalPrice: 30000,
    category: "Living Room",
    weave: "Hand Tufted",
    size: "6×9 ft",
    color: "Sand",
    badge: "Bestseller",
    image: photos[8],
    description: "Desert-inspired tones with intricate medallion.",
    artisan: { name: "Suresh", village: "Mirzapur", days: 28 },
    sampleAvailable: false,
  },
  {
    id: 10,
    name: "Baarish",
    price: 19800,
    originalPrice: 24000,
    category: "Bedroom",
    weave: "Hand Loom",
    size: "5×8 ft",
    color: "Grey",
    badge: "Sale",
    image: photos[9],
    description: "Monsoon greys with subtle water-inspired patterns.",
    artisan: { name: "Geeta", village: "Agra", days: 20 },
    sampleAvailable: true,
  },
  {
    id: 11,
    name: "Phulkari",
    price: 8600,
    originalPrice: 11000,
    category: "Hallway",
    weave: "Flat Weave",
    size: "2.5×7 ft",
    color: "Red",
    badge: "Sale",
    image: photos[10],
    description: "Vibrant Punjabi phulkari motifs on a durable flat weave.",
    artisan: { name: "Simran", village: "Panipat", days: 10 },
    sampleAvailable: true,
  },
  {
    id: 12,
    name: "Chandni",
    price: 64000,
    originalPrice: 72000,
    category: "Living Room",
    weave: "Hand Knotted",
    size: "8×10 ft",
    color: "Silver Grey",
    badge: "Premium",
    image: photos[11],
    description: "Moonlit silver-grey masterpiece for grand living rooms.",
    artisan: { name: "Asha Devi", village: "Jaipur region", days: 68 },
    sampleAvailable: true,
    unique: true,
  },
];

export const rooms = [
  { name: "Living Room", image: photos[0] },
  { name: "Dining Room", image: photos[5] },
  { name: "Bedroom", image: photos[3] },
  { name: "Kids Room", image: photos[7] },
  { name: "Hallway", image: photos[6] },
];

rooms.forEach((r) => { r.count = products.filter((p) => p.category === r.name).length; });

export const weaves = [
  { name: "Hand Knotted", desc: "Each knot tied by hand — the highest form of craftsmanship." },
  { name: "Hand Tufted", desc: "Soft underfoot and quicker to produce without compromising quality." },
  { name: "Hand Loom", desc: "Tight, refined weave with exceptional durability." },
  { name: "Flat Weave", desc: "No pile, lightweight and fully reversible." },
];

export const categories = [
  { name: "Modern", href: "/rug-styles", hint: "Clean lines & soft neutrals" },
  { name: "Traditional", href: "/shop?q=traditional", hint: "Heritage motifs" },
  { name: "Flatweave", href: "/shop?weave=Flat%20Weave", hint: "Light & reversible" },
  { name: "Silk", href: "/rug-materials", hint: "Luminous finish" },
  { name: "Custom", href: "/custom-rugs", hint: "Made to your measure" },
];

export const artisans = [
  { name: "Meena Devi", village: "Jaipur region", craft: "Hand Knotted", years: 22, quote: "Every knot carries a prayer for the home it will live in." },
  { name: "Ramesh Kumar", village: "Bhadohi", craft: "Hand Knotted", years: 18, quote: "The loom is where patience becomes beauty." },
  { name: "Sunita Bai", village: "Mirzapur", craft: "Hand Tufted", years: 14, quote: "Colour tells the story before the pattern does." },
  { name: "Asha Devi", village: "Jaipur region", craft: "Hand Knotted", years: 28, quote: "A rug should feel like it has always belonged." },
];

// Filter details: [material, colour family, style, pattern]. Set ready: true for rugs in stock.
const details = {
  1: ["Wool", "Blue", "Traditional", "Garden"], 2: ["Wool and silk", "Red", "Traditional", "Geometric"],
  3: ["Wool", "Yellow", "Modern", "Solid tones"], 4: ["Viscose", "Blue", "Modern", "Solid tones"],
  5: ["Cotton", "Pink", "Modern", "Solid tones"], 6: ["Jute", "Green", "Modern", "Solid tones"],
  7: ["Wool", "Pink", "Traditional", "Jharokha motif"], 8: ["Wool", "Blue", "Modern", "Butterfly"],
  9: ["Wool", "Beige", "Traditional", "Medallion"], 10: ["Viscose", "Grey", "Modern", "Water inspired"],
  11: ["Cotton", "Red", "Traditional", "Phulkari motif"], 12: ["Silk", "Grey", "Modern", "Solid tones"],
};
products.forEach((p) => {
  const [material, family, style, pattern] = details[p.id];
  Object.assign(p, { material, family, style, pattern, designer: "Vasanani", collection: p.badge || "Classic", ready: false,
    shape: p.size.startsWith("2.5×") ? "Runner" : "Rectangle" });
});

const STORAGE_KEY = "vasnani-products-v1";

function cloneProducts(list) {
  return JSON.parse(JSON.stringify(list));
}

/** Load any admin overrides from localStorage (browser only). */
export function loadProductOverrides() {
  if (typeof localStorage === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved) || !saved.length) return;
    products.length = 0;
    products.push(...saved);
    rooms.forEach((r) => { r.count = products.filter((p) => p.category === r.name).length; });
  } catch { /* ignore corrupt storage */ }
}

/** Persist the current catalogue and notify the app. */
export function saveProducts(list) {
  const next = cloneProducts(list);
  products.length = 0;
  products.push(...next);
  rooms.forEach((r) => { r.count = products.filter((p) => p.category === r.name).length; });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch { /* storage blocked */ }
  if (typeof window !== "undefined") window.dispatchEvent(new Event("products-change"));
}

/** Reset catalogue to the built-in defaults (clears admin edits). */
export function resetProducts() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* */ }
  if (typeof window !== "undefined") window.location.reload();
}

// Apply saved catalogue as soon as this module loads in the browser
loadProductOverrides();
