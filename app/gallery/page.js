import Link from "next/link";
import Art from "@/components/Art";
import { products } from "@/lib/products";
export const metadata = { title: "Gallery | Bannada Chittara" };
export default function Gallery() {
  return (
    <div className="wrap sec">
      <h1 style={{ fontSize: "clamp(2.2rem,7vw,3.6rem)" }}>Gallery</h1><p className="lead muted">A wall of work from the studio. Tap any piece to see it in the shop.</p>
      <div className="masonry">
        {[...products, ...products.slice(0, 4)].map((p, i) => (
          <Link href={`/product/${p.slug}`} key={i}><figure className="frame" style={{ transform: `rotate(${(i % 3) - 1}deg)` }}><Art motif={p.motif} pal={i > 9 ? [...p.pal].reverse() : p.pal} /><figcaption>{p.name}</figcaption></figure></Link>
        ))}
      </div>
    </div>
  );
}
