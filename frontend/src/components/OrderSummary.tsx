"use client";

import { useCart } from "@/context/CartContext";
import { FREE_DELIVERY_ABOVE } from "@/data/products";
import { formatNPR } from "@/lib/format";

export default function OrderSummary({ children }: { children?: React.ReactNode }) {
  const { subtotal, delivery, total } = useCart();
  const toFree = FREE_DELIVERY_ABOVE - subtotal;

  return (
    <div className="rounded-md border border-line bg-white p-5">
      <h2 className="font-medium text-ink">Summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-mono text-ink">{formatNPR(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Delivery</dt>
          <dd className="font-mono text-ink">{delivery === 0 ? "Free" : formatNPR(delivery)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base">
          <dt className="font-medium text-ink">Total</dt>
          <dd className="font-mono font-medium text-ink">{formatNPR(total)}</dd>
        </div>
      </dl>
      {subtotal > 0 && toFree > 0 && (
        <p className="mt-4 text-xs text-muted">Add {formatNPR(toFree)} more for free delivery.</p>
      )}
      {children}
    </div>
  );
}
