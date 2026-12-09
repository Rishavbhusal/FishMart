// Sample data until the Express API is ready.

export type Product = {
  slug: string;
  name: string;
  nepaliName: string;
  categorySlug: string;
  category: string;
  pricePerKg: number; // NPR
  description: string;
  inStockKg: number;
  tag?: string;
  featured?: boolean;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export const categories: Category[] = [
  { slug: "river", name: "River Fish", description: "Cold, clear-water fish from Nepal's rivers." },
  { slug: "pond", name: "Pond Fish", description: "Farm-raised favourites for everyday curries." },
  { slug: "sea", name: "Sea Fish", description: "Ocean fish, brought in fresh on ice." },
  { slug: "prawns", name: "Prawns & Shellfish", description: "Prawns and shellfish for special meals." },
];

export const products: Product[] = [
  { slug: "rohu", name: "Rohu", nepaliName: "रहु माछा", categorySlug: "pond", category: "Pond Fish", pricePerKg: 550, description: "A soft, mild freshwater fish. The classic choice for macha ko jhol.", inStockKg: 40, tag: "Best seller", featured: true },
  { slug: "trout", name: "Rainbow Trout", nepaliName: "ट्राउट माछा", categorySlug: "river", category: "River Fish", pricePerKg: 1400, description: "Raised in cold mountain water. Delicate, flaky and great for frying or grilling.", inStockKg: 15, tag: "Fresh today", featured: true },
  { slug: "catla", name: "Catla", nepaliName: "भाकुर माछा", categorySlug: "pond", category: "Pond Fish", pricePerKg: 520, description: "A large, meaty fish with a rich taste. Holds together well in curries.", inStockKg: 35, featured: true },
  { slug: "tilapia", name: "Tilapia", nepaliName: "तिलापिया", categorySlug: "pond", category: "Pond Fish", pricePerKg: 480, description: "Mild, firm white fish with few bones. Easy for beginners to cook.", inStockKg: 30, featured: true },
  { slug: "asala", name: "Asala (Snow Trout)", nepaliName: "असला माछा", categorySlug: "river", category: "River Fish", pricePerKg: 1600, description: "A prized Himalayan river fish with sweet, tender flesh.", inStockKg: 6, tag: "Limited" },
  { slug: "buhari", name: "Buhari", nepaliName: "बुहारी माछा", categorySlug: "river", category: "River Fish", pricePerKg: 1200, description: "A boneless-style river catfish. Perfect for spicy fry.", inStockKg: 10 },
  { slug: "pomfret", name: "Silver Pomfret", nepaliName: "पम्फ्रेट", categorySlug: "sea", category: "Sea Fish", pricePerKg: 1800, description: "A flat sea fish with buttery flesh. Best fried whole.", inStockKg: 12 },
  { slug: "mackerel", name: "Mackerel", nepaliName: "म्याकरेल", categorySlug: "sea", category: "Sea Fish", pricePerKg: 900, description: "An oily, full-flavoured fish rich in omega-3.", inStockKg: 20 },
  { slug: "tiger-prawn", name: "Tiger Prawns", nepaliName: "झिँगे माछा", categorySlug: "prawns", category: "Prawns & Shellfish", pricePerKg: 2200, description: "Large, sweet prawns. Shell-on, ready to clean or cook.", inStockKg: 8, tag: "Premium" },
  { slug: "small-prawn", name: "Small Prawns", nepaliName: "सानो झिँगे", categorySlug: "prawns", category: "Prawns & Shellfish", pricePerKg: 1300, description: "Small prawns for curries, fried rice and pakoras.", inStockKg: 14 },
];

export const featuredProducts = products.filter((p) => p.featured);

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

// Choices shown on the product page.
export const weightOptions = [0.5, 1, 1.5, 2, 3];

export const cutOptions = [
  { id: "whole", label: "Whole", extraPerKg: 0, note: "As it comes" },
  { id: "cleaned", label: "Cleaned", extraPerKg: 50, note: "Scaled & gutted" },
  { id: "pieces", label: "Cut into pieces", extraPerKg: 80, note: "Cleaned & curry-cut" },
] as const;

export type CutId = (typeof cutOptions)[number]["id"];

export const DELIVERY_CHARGE = 100;
export const FREE_DELIVERY_ABOVE = 2000;
