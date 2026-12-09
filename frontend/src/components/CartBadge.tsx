"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartBadge() {
  const { count } = useCart();

  return (
    <Link href="/cart" className="text-ink transition-colors hover:text-sea">
      Cart{" "}
      {/* key={count} re-mounts the number when it changes, which replays the bump. */}
      <span key={count} className={`inline-block font-mono text-muted ${count > 0 ? "animate-bump" : ""}`}>
        ({count})
      </span>
    </Link>
  );
}
