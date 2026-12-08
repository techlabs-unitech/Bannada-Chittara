"use client";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "./Cart";
export default function Header() {
  const { count } = useCart();
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href="/" className="logo" aria-label="Bannada Chittara home">
          <Image src="/logo.png" alt="Bannada Chittara" width={180} height={56} priority style={{ height: 46, width: "auto" }} />
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/shop">Shop</Link><Link href="/gallery">Gallery</Link><Link href="/videos">Videos</Link><Link href="/about">About</Link>
        </nav>
        <Link href="/cart" className="bag" aria-label={`Cart, ${count} items`}>Cart <b>{count}</b></Link>
      </div>
    </header>
  );
}
