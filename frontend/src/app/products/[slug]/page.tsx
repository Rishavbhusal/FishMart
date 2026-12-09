import Link from "next/link";
import { notFound } from "next/navigation";
import FishPlate from "@/components/FishPlate";
import ProductCard from "@/components/ProductCard";
import ProductOptions from "@/components/ProductOptions";
import { getProduct, products } from "@/data/products";
import { formatNPR } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug).slice(0, 4);

  return (
    <main className="mx-auto max-w-6xl px-4">
      <div className="pt-6 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Shop</Link>
        {" / "}
        <Link href={`/categories/${product.categorySlug}`} className="hover:text-ink">{product.category}</Link>
        {" / "}
        <span className="text-ink">{product.name}</span>
      </div>

      <div className="mt-8 grid gap-12 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-md">
          <FishPlate nepaliName={product.nepaliName} size="lg" />
        </div>

        <div className="md:pt-4">
          {product.tag && <p className="text-xs font-medium uppercase tracking-wide text-sea">{product.tag}</p>}
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink">{product.name}</h1>
          <p className="mt-1 text-muted">{product.nepaliName}</p>

          <p className="mt-6 font-mono text-lg text-ink">
            {formatNPR(product.pricePerKg)} <span className="text-muted">/ kg</span>
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-muted">{product.description}</p>
          <p className="mt-4 text-sm text-muted">
            {product.inStockKg <= 10 ? `Only ${product.inStockKg} kg left today.` : "In stock."} Same-day delivery.
          </p>

          <ProductOptions product={product} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">More {product.category.toLowerCase()}</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
