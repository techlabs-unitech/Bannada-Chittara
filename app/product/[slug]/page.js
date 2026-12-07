import { notFound } from "next/navigation";
import Art from "@/components/Art";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import { products, bySlug, inr } from "@/lib/products";
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export default function Product({ params }) {
  const p = bySlug(params.slug);
  if (!p) notFound();
  const more = products.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 4);
  return (
    <div className="wrap sec">
      <div className="two">
        <div className="frame"><Art motif={p.motif} pal={p.pal} /></div>
        <div>
          <p className="muted">{p.cat}</p><h1 style={{ fontSize: "clamp(2rem,6vw,3rem)" }}>{p.name}</h1>
          <p className="price">{inr(p.price)}</p><p>{p.desc}</p>
          <dl><dt>Size</dt><dd>{p.size}</dd><dt>Medium</dt><dd>{p.cat === "Paintings" ? "Acrylic on canvas" : "Handmade"}</dd><dt>Delivery</dt><dd>3–5 days dispatch, free above ₹2,000</dd></dl>
          <AddToCart p={p} />
        </div>
      </div>
      {more.length > 0 && <><h2 style={{ marginTop: 64 }}>More like this</h2><div className="grid">{more.map((m) => <ProductCard key={m.slug} p={m} />)}</div></>}
    </div>
  );
}
