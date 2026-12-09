import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { categories, products } from "@/data/products";

export const metadata = { title: "Categories — FishMart" };

export default function CategoriesPage() {
  return (
    <main>
      <PageHeader title="Categories" />
      <ul className="mx-auto mt-8 max-w-6xl border-t border-line px-4">
        {categories.map((cat) => {
          const items = products.filter((p) => p.categorySlug === cat.slug);
          return (
            <li key={cat.slug} className="border-b border-line">
              <Link href={`/categories/${cat.slug}`} className="group grid gap-2 py-8 md:grid-cols-[1fr_2fr]">
                <span className="text-2xl font-medium tracking-tight text-ink group-hover:text-sea">{cat.name}</span>
                <span>
                  <span className="block text-muted">{cat.description}</span>
                  <span className="mt-2 block text-sm text-ink">{items.map((p) => p.name).join(", ")}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
