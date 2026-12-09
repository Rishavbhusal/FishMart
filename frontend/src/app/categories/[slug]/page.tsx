import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { categories, getCategory, products } from "@/data/products";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const items = products.filter((p) => p.categorySlug === slug);

  return (
    <main>
      <div className="mx-auto max-w-6xl px-4 pt-6 text-sm text-muted">
        <Link href="/categories" className="hover:text-ink">Categories</Link> / {category.name}
      </div>
      <PageHeader title={category.name} subtitle={category.description} />
      <div className="mx-auto mt-8 grid max-w-6xl grid-cols-2 gap-x-5 gap-y-10 px-4 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </main>
  );
}
