import Link from "next/link";
import { ShoppingCart, User, Fish } from "lucide-react";


export default function Navbar(){
    return(
     <nav className="bg-blue-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <Fish size={28} />
          FishMart
        </Link>
           <div className="hidden gap-6 md:flex">
          <Link href="/" className="hover:text-blue-200">Home</Link>
          <Link href="/shop" className="hover:text-blue-200">Shop</Link>
          <Link href="/categories" className="hover:text-blue-200">Categories</Link>
        </div>
         <div className="flex items-center gap-4">
          <Link href="/login" aria-label="Account"><User size={22} /></Link>
          <Link href="/cart" aria-label="Cart"><ShoppingCart size={22} /></Link>
        </div>
      </div>
    </nav>
    )
}