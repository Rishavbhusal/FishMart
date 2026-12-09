import PriceTicker from "@/components/PriceTicker";
import ShopGrid from "@/components/ShopGrid";
import TodaysSpecial from "@/components/TodaysSpecial";

// The homepage is the shop: a spotlight on today's best fish, then everything else.
export default function Home() {
  return (
    <main>
      <section className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-10 md:flex-row md:items-end md:justify-between md:pt-14">
        <div>
          <h1 className="animate-fade-up text-4xl font-semibold tracking-tight text-ink md:text-5xl">
            Fresh fish, by the kilo.
          </h1>
          <p className="mt-3 max-w-md animate-fade-up text-muted [animation-delay:120ms]">
            Pick your fish, choose the weight and cut. Delivered the same day.
          </p>
        </div>
        <p className="flex animate-fade-up items-center gap-2 text-sm text-muted [animation-delay:240ms]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sea" />
          </span>
          Delivering now from Bhairahawa to Butwal
        </p>
      </section>

      <TodaysSpecial />

      <div className="mt-14">
        <PriceTicker />
      </div>

      <h2 className="mx-auto mt-14 max-w-6xl px-4 text-2xl font-semibold tracking-tight text-ink">All fish</h2>
      <ShopGrid />
    </main>
  );
}
