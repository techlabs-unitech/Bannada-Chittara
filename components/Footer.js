import Link from "next/link";
import { CHANNEL } from "@/lib/youtube";
export default function Footer() {
  return (
    <footer className="foot"><div className="wrap">
      <div><p className="kn" style={{ fontSize: "1.6rem" }}>ಬಣ್ಣದ ಚಿತ್ತಾರ</p><p className="muted">Colours in feeling, creativity in every brushstroke. Handmade in Karnataka, shipped across India.</p></div>
      <div><Link href="/shop">Shop</Link><Link href="/gallery">Gallery</Link><Link href="/about">About</Link></div>
      <div><a href={CHANNEL} target="_blank" rel="noopener">YouTube channel</a><Link href="/cart">Your cart</Link></div>
    </div><div className="wrap"><p className="muted">© {new Date().getFullYear()} Bannada Chittara</p></div></footer>
  );
}
