import Link from "next/link";
import CartBadge from "@/components/CartBadge";

const links = [
  { href: "/", label: "Shop" },
  { href: "/categories", label: "Categories" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-10">
          <Link href="/" className="text-[17px] font-semibold tracking-tight text-ink">
            FishMart
          </Link>
          <div className="hidden items-center gap-6 sm:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link href="/login" className="text-muted transition-colors hover:text-ink">
            Log in
          </Link>
          <CartBadge />
        </div>
      </nav>
    </header>
  );
}
