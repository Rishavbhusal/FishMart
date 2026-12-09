"use client";

import Link from "next/link";
import FishPlate from "@/components/FishPlate";
import OrderSummary from "@/components/OrderSummary";
import PageHeader from "@/components/PageHeader";
import { useCart } from "@/context/CartContext";
import { cutOptions, getProduct } from "@/data/products";
import { formatKg, formatNPR } from "@/lib/format";

export default function CartPage() {
  const { items, updateWeight, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <main>
        <PageHeader title="Cart" />
        <div className="mx-auto max-w-6xl px-4">
          <p className="mt-6 text-muted">Your cart is empty.</p>
          <Link href="/" className="mt-6 inline-block rounded-md bg-sea px-5 py-3 text-sm font-medium text-white hover:bg-sea-dark">
            Go to the shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <PageHeader title="Cart" />
      <div className="mx-auto mt-8 grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_320px]">
        <ul className="border-t border-line">
          {items.map((item) => (
            <li key={item.key} className="flex gap-4 border-b border-line py-5">
              <Link href={`/products/${item.slug}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-md">
                <FishPlate nepaliName={getProduct(item.slug)?.nepaliName ?? ""} size="sm" />
              </Link>

              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <Link href={`/products/${item.slug}`} className="font-medium text-ink hover:underline">{item.name}</Link>
                  <p className="text-sm text-muted">
                    {cutOptions.find((c) => c.id === item.cut)?.label} · <span className="font-mono">{formatNPR(item.pricePerKg)}/kg</span>
                  </p>
                  <button onClick={() => removeItem(item.key)} className="mt-2 text-sm text-muted underline underline-offset-4 hover:text-ink">
                    Remove
                  </button>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center rounded-md border border-line bg-white font-mono text-sm">
                    <button aria-label="Less" onClick={() => updateWeight(item.key, item.weightKg - 0.5)} className="px-3 py-1.5 text-muted hover:text-ink">−</button>
                    <span className="w-14 text-center text-ink">{formatKg(item.weightKg)}</span>
                    <button aria-label="More" onClick={() => updateWeight(item.key, item.weightKg + 0.5)} className="px-3 py-1.5 text-muted hover:text-ink">+</button>
                  </div>
                  <p className="w-24 text-right font-mono text-ink">{formatNPR(item.pricePerKg * item.weightKg)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="lg:sticky lg:top-20 lg:self-start">
          <OrderSummary>
            <Link href="/checkout" className="mt-5 block rounded-md bg-sea px-5 py-3 text-center text-sm font-medium text-white hover:bg-sea-dark">
              Checkout
            </Link>
          </OrderSummary>
        </div>
      </div>
    </main>
  );
}
