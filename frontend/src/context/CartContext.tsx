"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { cutOptions, DELIVERY_CHARGE, FREE_DELIVERY_ABOVE, type CutId, type Product } from "@/data/products";

export type CartItem = {
  key: string; // slug + cut, so the same fish with a different cut is a separate line
  slug: string;
  name: string;
  cut: CutId;
  weightKg: number;
  pricePerKg: number; // fish price + cut extra
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  delivery: number;
  total: number;
  addItem: (product: Product, weightKg: number, cut: CutId) => void;
  updateWeight: (key: string, weightKg: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "fishmart-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load the saved cart once, after the page appears in the browser.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  // Save whenever the cart changes.
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  function addItem(product: Product, weightKg: number, cut: CutId) {
    const extra = cutOptions.find((c) => c.id === cut)?.extraPerKg ?? 0;
    const key = `${product.slug}-${cut}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, weightKg: i.weightKg + weightKg } : i));
      }
      return [
        ...prev,
        { key, slug: product.slug, name: product.name, cut, weightKg, pricePerKg: product.pricePerKg + extra },
      ];
    });
  }

  function updateWeight(key: string, weightKg: number) {
    if (weightKg <= 0) return removeItem(key);
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, weightKg } : i)));
  }

  function removeItem(key: string) {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }

  function clear() {
    setItems([]);
  }

  const subtotal = items.reduce((sum, i) => sum + i.pricePerKg * i.weightKg, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_CHARGE;

  return (
    <CartContext.Provider
      value={{ items, count: items.length, subtotal, delivery, total: subtotal + delivery, addItem, updateWeight, removeItem, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
