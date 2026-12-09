"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { cutOptions, weightOptions, type CutId, type Product } from "@/data/products";
import { formatKg, formatNPR } from "@/lib/format";

export default function ProductOptions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [weight, setWeight] = useState(1);
  const [cut, setCut] = useState<CutId>("cleaned");
  const [added, setAdded] = useState(false);

  const extra = cutOptions.find((c) => c.id === cut)?.extraPerKg ?? 0;
  const price = (product.pricePerKg + extra) * weight;
  const available = weightOptions.filter((w) => w <= product.inStockKg);

  return (
    <div className="mt-10 space-y-8">
      <fieldset>
        <legend className="text-sm font-medium text-ink">Weight</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {available.map((w) => (
            <button
              key={w}
              onClick={() => { setWeight(w); setAdded(false); }}
              className={`min-w-16 rounded-md border px-3 py-2 font-mono text-sm transition-colors ${
                weight === w ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
              }`}
            >
              {formatKg(w)}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-medium text-ink">Preparation</legend>
        <div className="mt-3 divide-y divide-line rounded-md border border-line bg-white">
          {cutOptions.map((c) => (
            <label key={c.id} className="flex cursor-pointer items-center gap-3 px-4 py-3">
              <input
                type="radio"
                name="cut"
                checked={cut === c.id}
                onChange={() => { setCut(c.id); setAdded(false); }}
                className="accent-sea"
              />
              <span className="flex-1">
                <span className="text-sm text-ink">{c.label}</span>
                <span className="ml-2 text-sm text-muted">{c.note}</span>
              </span>
              <span className="font-mono text-sm text-muted">
                {c.extraPerKg ? `+${formatNPR(c.extraPerKg)}/kg` : "free"}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center justify-between gap-4 border-t border-line pt-6">
        <p>
          <span className="block text-sm text-muted">{formatKg(weight)}, {cutOptions.find((c) => c.id === cut)?.label.toLowerCase()}</span>
          <span className="font-mono text-2xl text-ink">{formatNPR(price)}</span>
        </p>
        {added ? (
          <Link href="/cart" className="rounded-md border border-ink px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white">
            Added · View cart
          </Link>
        ) : (
          <button
            onClick={() => { addItem(product, weight, cut); setAdded(true); }}
            className="rounded-md bg-sea px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-sea-dark"
          >
            Add to cart
          </button>
        )}
      </div>
    </div>
  );
}
