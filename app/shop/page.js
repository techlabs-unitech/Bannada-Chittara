"use client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/products";
export default function Shop() {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("new");
  const list = products.filter((p) => cat === "All" || p.cat === cat).sort((x, y) => (sort === "lo" ? x.price - y.price : sort === "hi" ? y.price - x.price : 0));
  return (
    <div className="wrap sec">
      <h1 style={{ fontSize: "clamp(2.2rem,7vw,3.6rem)" }}>The shop</h1>
      <div className="chips">
        {["All", ...categories].map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} style={{ width: "auto", marginTop: 0 }}>
          <option value="new">Newest</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option>
        </select>
      </div>
      <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      {!list.length && <p>Nothing here yet. Try another category.</p>}
    </div>
  );
}
