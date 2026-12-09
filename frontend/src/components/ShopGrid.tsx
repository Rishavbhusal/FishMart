"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/data/products";

type Sort = "popular" | "price-asc" | "price-desc";

export default function ShopGrid() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<Sort>("popular");

  const q = query.trim().toLowerCase();
  const shown = products
    .filter((p) => category === "all" || p.categorySlug === category)
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.nepaliName.includes(q))
    .sort((a, b) => {
      if (sort === "price-asc") return a.pricePerKg - b.pricePerKg;
      if (sort === "price-desc") return b.pricePerKg - a.pricePerKg;
      return 0;
    });

  const tabs = [{ slug: "all", name: "All" }, ...categories];

  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="mt-8 flex flex-col gap-4 border-b border-line md:flex-row md:items-end md:justify-between">
        <div className="-mb-px flex gap-6 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.slug}
              onClick={() => setCategory(t.slug)}
              className={`shrink-0 border-b-2 pb-3 text-sm transition-colors ${
                category === t.slug ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="flex gap-3 pb-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search fish"
            className="w-full rounded-md border border-line bg-white px-3 py-1.5 text-sm outline-none placeholder:text-muted focus:border-ink md:w-48"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            aria-label="Sort"
            className="rounded-md border border-line bg-white px-2 py-1.5 text-sm text-ink outline-none focus:border-ink"
          >
            <option value="popular">Popular</option>
            <option value="price-asc">Price ↑</option>
            <option value="price-desc">Price ↓</option>
          </select>
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {shown.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-muted">Nothing matches “{query}”.</p>
      )}
    </div>
  );
}
