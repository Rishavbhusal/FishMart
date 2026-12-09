import Link from "next/link";
import FishArt from "@/components/FishArt";
import QuickAdd from "@/components/QuickAdd";
import type { Product } from "@/data/products";
import { formatNPR } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const low = product.inStockKg <= 10;

  return (
    <div className="group relative">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <FishArt slug={product.slug} motion="hover" />
          </div>
          {product.tag && (
            <span className="absolute left-3 top-3 rounded-sm bg-sea px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-white">
              {product.tag}
            </span>
          )}
          {low && (
            <span className="absolute bottom-3 left-3 rounded-sm bg-amber-soft px-2 py-0.5 text-xs font-medium text-amber">
              Only {product.inStockKg} kg left
            </span>
          )}
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-3">
          <h3 className="font-medium text-ink underline-offset-4 group-hover:underline">{product.name}</h3>
          <p className="shrink-0 font-mono text-sm text-ink">
            {formatNPR(product.pricePerKg)}
            <span className="text-muted">/kg</span>
          </p>
        </div>
        <p className="mt-0.5 text-sm text-muted">{product.nepaliName}</p>
      </Link>

      {/* Sits over the image's bottom-right corner, outside the link so it can be clicked on its own. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 aspect-[4/3]">
        <div className="pointer-events-auto absolute bottom-3 right-3 transition md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <QuickAdd product={product} />
        </div>
      </div>
    </div>
  );
}
