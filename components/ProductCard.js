import Link from "next/link";
import Art from "./Art";
import { inr } from "@/lib/products";
export default function ProductCard({ p }) {
  return (
    <Link href={`/product/${p.slug}`} className="card">
      <div className="frame"><Art motif={p.motif} pal={p.pal} />{p.stock === 0 && <span className="tag">Sold out</span>}</div>
      <h3>{p.name}</h3>
      <p className="muted">{p.cat} · {inr(p.price)}</p>
    </Link>
  );
}
