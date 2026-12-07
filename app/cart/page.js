"use client";
import Link from "next/link";
import Art from "@/components/Art";
import { useCart } from "@/components/Cart";
import { inr } from "@/lib/products";
export default function Cart() {
  const { items, setQty, remove, total } = useCart();
  if (!items.length) return <div className="wrap sec"><h1>Your cart is empty</h1><p className="lead">Find a painting that makes you smile.</p><Link href="/shop" className="btn">Browse the shop</Link></div>;
  const ship = total >= 2000 ? 0 : 80;
  return (
    <div className="wrap sec two">
      <div>
        <h1 style={{ fontSize: "2.4rem" }}>Your cart</h1>
        {items.map((i) => (
          <div className="row" key={i.slug}>
            <div className="frame"><Art motif={i.motif} pal={i.pal} /></div>
            <div><Link href={`/product/${i.slug}`}><b>{i.name}</b></Link><p className="muted">{inr(i.price)}</p>
              <div className="qty" style={{ margin: "6px 0" }}><button onClick={() => setQty(i.slug, i.qty - 1)} aria-label="Less">−</button><span>{i.qty}</span><button onClick={() => setQty(i.slug, i.qty + 1)} aria-label="More">+</button></div>
              <br /><button className="link" onClick={() => remove(i.slug)}>Remove</button></div>
            <b>{inr(i.price * i.qty)}</b>
          </div>
        ))}
      </div>
      <div className="sum">
        <h2 style={{ fontSize: "1.6rem" }}>Order summary</h2>
        <p><span>Subtotal</span><span>{inr(total)}</span></p><p><span>Shipping</span><span>{ship ? inr(ship) : "Free"}</span></p>
        <p style={{ fontWeight: 800, fontSize: "1.2rem" }}><span>Total</span><span>{inr(total + ship)}</span></p>
        <Link href="/checkout" className="btn" style={{ width: "100%", textAlign: "center", marginTop: 16 }}>Checkout</Link>
      </div>
    </div>
  );
}
