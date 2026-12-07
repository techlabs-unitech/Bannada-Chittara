"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./Cart";
export default function AddToCart({ p }) {
  const { add } = useCart();
  const [q, setQ] = useState(1);
  const [done, setDone] = useState(false);
  if (p.stock === 0) return <button className="btn" disabled>Sold out</button>;
  return (
    <div>
      {p.stock > 1 && <div className="qty"><button onClick={() => setQ(Math.max(1, q - 1))} aria-label="Less">−</button><span>{q}</span><button onClick={() => setQ(Math.min(p.stock, q + 1))} aria-label="More">+</button></div>}
      <button className="btn" onClick={() => { add(p, q); setDone(true); }}>Add to cart</button>
      <p role="status" className="muted">{done ? <>Added to your cart. <Link href="/cart"><u>View cart</u></Link></> : p.stock < 4 ? `Only ${p.stock} left` : "Ships in 3–5 days"}</p>
    </div>
  );
}
