"use client";
import Link from "next/link";
import { useCart } from "./Cart";
export default function Header() {
  const { count } = useCart();
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href="/" className="logo"><span className="kn">ಬಣ್ಣದ ಚಿತ್ತಾರ</span><small>Bannada Chittara</small></Link>
        <nav className="nav" aria-label="Main">
          <Link href="/shop">Shop</Link><Link href="/gallery">Gallery</Link><Link href="/videos">Videos</Link><Link href="/about">About</Link>
        </nav>
        <Link href="/cart" className="bag" aria-label={`Cart, ${count} items`}>Cart <b>{count}</b></Link>
      </div>
    </header>
  );
}
