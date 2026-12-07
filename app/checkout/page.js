"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/Cart";
import { inr } from "@/lib/products";
export default function Checkout() {
  const { items, total, clear } = useCart();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [err, setErr] = useState("");
  const ship = total >= 2000 ? 0 : 80;
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr("");
    const customer = Object.fromEntries(new FormData(e.target));
    try {
      const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer, items: items.map(({ slug, qty }) => ({ slug, qty })) }) });
      if (!r.ok) throw new Error();
      const o = await r.json(); clear(); setDone(o);
    } catch { setErr("We could not place your order. Check your details and try again."); }
    setBusy(false);
  }
  if (done) return <div className="wrap sec"><h1>Thank you, your order is in</h1><p className="lead">Order <b>{done.id}</b> is confirmed. We will email you when it ships.</p><Link href="/shop" className="btn">Keep browsing</Link></div>;
  if (!items.length) return <div className="wrap sec"><h1>Nothing to check out</h1><Link href="/shop" className="btn">Go to the shop</Link></div>;
  return (
    <div className="wrap sec two">
      <form onSubmit={submit}>
        <h1 style={{ fontSize: "2.4rem", marginBottom: 20 }}>Checkout</h1>
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Phone<input name="phone" type="tel" required pattern="[0-9]{10}" title="10-digit mobile number" autoComplete="tel" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Address<textarea name="address" rows="3" required autoComplete="street-address" /></label>
        <label>Pincode<input name="pincode" required pattern="[0-9]{6}" title="6-digit pincode" inputMode="numeric" autoComplete="postal-code" /></label>
        <div className="pay" role="radiogroup" aria-label="Payment method">
          <label><input type="radio" name="payment" value="upi" defaultChecked /> UPI, cards and netbanking (Razorpay)</label>
          <label><input type="radio" name="payment" value="cod" /> Cash on delivery</label>
        </div>
        {err && <p role="alert" style={{ color: "#b00020", marginBottom: 12 }}>{err}</p>}
        <button className="btn" disabled={busy}>{busy ? "Placing order…" : `Pay ${inr(total + ship)}`}</button>
      </form>
      <div className="sum"><h2 style={{ fontSize: "1.6rem" }}>Your order</h2>
        {items.map((i) => <p key={i.slug}><span>{i.name} × {i.qty}</span><span>{inr(i.price * i.qty)}</span></p>)}
        <p><span>Shipping</span><span>{ship ? inr(ship) : "Free"}</span></p>
        <p style={{ fontWeight: 800 }}><span>Total</span><span>{inr(total + ship)}</span></p></div>
    </div>
  );
}
