import { redirect } from "next/navigation";

// The shop now lives on the homepage. Keep /shop working for old links.
export default function ShopPage() {
  redirect("/");
}
