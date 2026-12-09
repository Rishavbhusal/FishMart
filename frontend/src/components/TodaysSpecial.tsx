import Link from "next/link";
import FishArt from "@/components/FishArt";
import QuickAdd from "@/components/QuickAdd";
import StockBar from "@/components/StockBar";
import { getArt } from "@/data/fishArt";
import { getProduct, type Product } from "@/data/products";
import { formatNPR } from "@/lib/format";

// Change these slugs to choose what the homepage spotlights.
const SPECIAL = "trout";
const SIDE = ["rohu", "asala"];

export default function TodaysSpecial() {
  const special = getProduct(SPECIAL);
  const side = SIDE.map(getProduct).filter((p): p is Product => Boolean(p));
  if (!special) return null;

  return (
    <section className="mx-auto mt-10 grid max-w-6xl gap-4 px-4 lg:grid-cols-[2fr_1fr]">
      <div className="grid animate-fade-up overflow-hidden rounded-lg md:grid-cols-2 [animation-delay:200ms]" style={{ background: getArt(special.slug).bg }}>
        <div className="flex flex-col justify-between gap-8 p-7 md:p-9">
          <div>
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-sea">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sea" />
              </span>
              Today&apos;s special
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-ink">{special.name}</h2>
            <p className="mt-1 text-muted">{special.nepaliName}</p>
            <p className="mt-4 max-w-sm text-ink/80">{special.description}</p>
          </div>

          <div className="space-y-5">
            <p className="font-mono text-3xl text-ink">
              {formatNPR(special.pricePerKg)}
              <span className="text-base text-muted"> /kg</span>
            </p>
            <StockBar inStockKg={special.inStockKg} />
            <div className="flex flex-wrap items-center gap-4">
              <QuickAdd product={special} variant="primary" />
              <Link href={`/products/${special.slug}`} className="text-sm text-ink underline underline-offset-4 hover:text-sea">
                Choose weight &amp; cut
              </Link>
            </div>
          </div>
        </div>

        <Link href={`/products/${special.slug}`} className="min-h-64" aria-label={special.name}>
          <FishArt slug={special.slug} motion="always" bubbles />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {side.map((p, i) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="group grid animate-fade-up grid-cols-[1fr_1.2fr] overflow-hidden rounded-lg border border-line bg-white"
            style={{ animationDelay: `${320 + i * 100}ms` }}
          >
            <div className="flex flex-col justify-between p-5">
              <div>
                {p.tag && (
                  <span
                    className={`rounded-sm px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${
                      p.inStockKg <= 10 ? "bg-amber-soft text-amber" : "bg-sea text-white"
                    }`}
                  >
                    {p.inStockKg <= 10 ? `Only ${p.inStockKg} kg left` : p.tag}
                  </span>
                )}
                <h3 className="mt-3 text-lg font-medium text-ink group-hover:underline">{p.name}</h3>
                <p className="text-sm text-muted">{p.nepaliName}</p>
              </div>
              <p className="mt-4 font-mono text-ink">{formatNPR(p.pricePerKg)}<span className="text-sm text-muted">/kg</span></p>
            </div>
            <FishArt slug={p.slug} motion="hover" />
          </Link>
        ))}
      </div>
    </section>
  );
}
