"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import { formatKg } from "@/lib/format";

// One-click add: 1 kg (or 500 g if stock is low), cleaned.
export default function QuickAdd({ product, variant = "overlay" }: { product: Product; variant?: "overlay" | "primary" }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const weight = product.inStockKg >= 1 ? 1 : 0.5;

  function handleClick() {
    addItem(product, weight, "cleaned");
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  const styles =
    variant === "primary"
      ? "bg-sea px-5 py-3 text-white hover:bg-sea-dark"
      : "bg-white/95 px-3 py-1.5 text-ink shadow-sm hover:bg-ink hover:text-white";

  return (
    <button
      onClick={handleClick}
      className={`rounded-md text-sm font-medium transition-colors ${styles} ${added ? "!bg-ink !text-white" : ""}`}
    >
      {added ? "Added ✓" : variant === "primary" ? `Add ${formatKg(weight)}, cleaned` : `+ ${formatKg(weight)}`}
    </button>
  );
}
