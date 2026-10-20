export type Category = {
  slug: string;
  name: string;
  description: string;
  emoji: string;
};

export type Product = {
  id: string;
  category: string;
  name: string;
  price: number;
  emoji: string;
  rating: number;
  summary: string;
  details: string[];
};

export const categories: Category[] = [
  { slug: "electronics", name: "Electronics", description: "Gadgets and gear", emoji: "💻" },
  { slug: "clothing", name: "Clothing", description: "Everyday apparel", emoji: "👕" },
  { slug: "home", name: "Home & Kitchen", description: "Make your place nicer", emoji: "🏠" },
  { slug: "books", name: "Books", description: "Stories and know-how", emoji: "📚" },
];

export const products: Product[] = [
  // Electronics
  {
    id: "e1", category: "electronics", name: "Noise-Cancelling Headphones", price: 199.99, emoji: "🎧", rating: 4.6,
    summary: "Over-ear wireless headphones with 30-hour battery life.",
    details: ["Active noise cancellation", "Bluetooth 5.3", "USB-C fast charging", "Foldable design"],
  },
  {
    id: "e2", category: "electronics", name: "Mechanical Keyboard", price: 89.0, emoji: "⌨️", rating: 4.4,
    summary: "Compact 75% keyboard with hot-swappable switches.",
    details: ["RGB backlight", "Hot-swap sockets", "Aluminium frame", "Wired + wireless"],
  },
  {
    id: "e3", category: "electronics", name: "Smart Watch", price: 149.5, emoji: "⌚", rating: 4.2,
    summary: "Fitness tracking, notifications and a week of battery.",
    details: ["Heart-rate monitor", "GPS", "Water resistant 5 ATM", "7-day battery"],
  },
  {
    id: "e4", category: "electronics", name: "Portable Speaker", price: 59.99, emoji: "🔊", rating: 4.5,
    summary: "Rugged Bluetooth speaker with deep bass.",
    details: ["IP67 waterproof", "12-hour playtime", "Stereo pairing", "Built-in mic"],
  },
  // Clothing
  {
    id: "c1", category: "clothing", name: "Classic Cotton T-Shirt", price: 19.99, emoji: "👕", rating: 4.3,
    summary: "Soft, breathable organic cotton tee.",
    details: ["100% organic cotton", "Regular fit", "Machine washable", "Sizes XS–XXL"],
  },
  {
    id: "c2", category: "clothing", name: "Denim Jacket", price: 79.0, emoji: "🧥", rating: 4.7,
    summary: "Timeless denim jacket that goes with everything.",
    details: ["Medium wash", "Button front", "Two chest pockets", "Relaxed fit"],
  },
  {
    id: "c3", category: "clothing", name: "Running Sneakers", price: 120.0, emoji: "👟", rating: 4.5,
    summary: "Lightweight cushioned shoes for daily runs.",
    details: ["Breathable mesh upper", "Foam midsole", "Rubber outsole", "Reflective details"],
  },
  // Home
  {
    id: "h1", category: "home", name: "Pour-Over Coffee Set", price: 45.0, emoji: "☕", rating: 4.8,
    summary: "Glass dripper, carafe and reusable filter.",
    details: ["Borosilicate glass", "600 ml carafe", "Stainless steel filter", "Dishwasher safe"],
  },
  {
    id: "h2", category: "home", name: "Indoor Plant Pot", price: 24.99, emoji: "🪴", rating: 4.1,
    summary: "Ceramic pot with drainage tray.",
    details: ["Matte ceramic", "15 cm diameter", "Drainage hole", "Bamboo tray included"],
  },
  {
    id: "h3", category: "home", name: "Scented Candle", price: 16.5, emoji: "🕯️", rating: 4.4,
    summary: "Hand-poured soy candle, cedar & vanilla.",
    details: ["Soy wax", "45-hour burn time", "Cotton wick", "Reusable jar"],
  },
  {
    id: "h4", category: "home", name: "Chef's Knife", price: 69.0, emoji: "🔪", rating: 4.6,
    summary: "8-inch high-carbon stainless steel knife.",
    details: ["Full tang", "Ergonomic handle", "Hand sharpened", "Gift box"],
  },
  // Books
  {
    id: "b1", category: "books", name: "The Pragmatic Coder", price: 34.99, emoji: "📘", rating: 4.7,
    summary: "Practical advice for building software that lasts.",
    details: ["Paperback, 352 pages", "Published 2024", "English", "Includes exercises"],
  },
  {
    id: "b2", category: "books", name: "Mountain Tales", price: 14.99, emoji: "📗", rating: 4.2,
    summary: "A collection of short adventure stories.",
    details: ["Hardcover, 220 pages", "Illustrated", "English", "Ages 12+"],
  },
  {
    id: "b3", category: "books", name: "Cooking Simply", price: 27.5, emoji: "📙", rating: 4.5,
    summary: "100 weeknight recipes with five ingredients or less.",
    details: ["Hardcover, 288 pages", "Full-colour photos", "English", "Metric & imperial"],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(slug: string) {
  return products.filter((p) => p.category === slug);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}
