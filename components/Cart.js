"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("bc-cart")) || []); } catch {} }, []);
  const save = (n) => { setItems(n); try { localStorage.setItem("bc-cart", JSON.stringify(n)); } catch {} };
  const add = (p, qty = 1) => save(items.some((i) => i.slug === p.slug) ? items.map((i) => (i.slug === p.slug ? { ...i, qty: Math.min(i.qty + qty, p.stock) } : i)) : [...items, { slug: p.slug, name: p.name, price: p.price, motif: p.motif, pal: p.pal, stock: p.stock, qty }]);
  const setQty = (slug, q) => save(items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.min(q, i.stock)) } : i)));
  const remove = (slug) => save(items.filter((i) => i.slug !== slug));
  const clear = () => save([]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  return <Ctx.Provider value={{ items, add, setQty, remove, clear, count, total }}>{children}</Ctx.Provider>;
}
