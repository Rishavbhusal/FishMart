import { products } from "@/data/products";
import { formatNPR } from "@/lib/format";

// A slow, endless strip of today's prices, like a market board.
export default function PriceTicker() {
  const row = products.map((p) => (
    <span key={p.slug} className="flex shrink-0 items-baseline gap-2 px-6">
      <span className="text-ink">{p.name}</span>
      <span className="font-mono text-muted">{formatNPR(p.pricePerKg)}/kg</span>
    </span>
  ));

  return (
    <div className="overflow-hidden border-y border-line bg-white py-3 text-sm" aria-hidden>
      {/* The list is rendered twice so the loop has no gap. */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  );
}
