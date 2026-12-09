import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 text-sm sm:flex-row sm:justify-between">
        <div>
          <p className="font-semibold text-ink">FishMart</p>
          <p className="mt-1 max-w-xs text-muted">Fresh, raw fish by the kilo. Cleaned and cut the way you like it.</p>
        </div>
        <div className="flex gap-12 text-muted">
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-ink">Shop</Link></li>
            <li><Link href="/categories" className="hover:text-ink">Categories</Link></li>
            <li><Link href="/cart" className="hover:text-ink">Cart</Link></li>
          </ul>
          <ul className="space-y-2">
            <li><Link href="/login" className="hover:text-ink">Log in</Link></li>
            <li><Link href="/register" className="hover:text-ink">Create account</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs text-muted">© 2026 FishMart, Butwal</div>
    </footer>
  );
}
