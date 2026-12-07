import Link from "next/link";
import Art from "@/components/Art";
import ProductCard from "@/components/ProductCard";
import Videos from "@/components/Videos";
import { products } from "@/lib/products";
import { latestVideos, CHANNEL } from "@/lib/youtube";
export default async function Home() {
  const videos = (await latestVideos()).slice(0, 3);
  const [a, b] = products;
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1><span className="kn">ಬಣ್ಣದ ಚಿತ್ತಾರ</span>Colourful art, painted by hand</h1>
          <p>Acrylic paintings of birds, flowers and hills, plus prints, gifts and painting kits. Every piece starts with a brush and ends at your door.</p>
          <div className="acts"><Link href="/shop" className="btn">Shop the originals</Link><Link href="/videos" className="btn alt">Watch me paint</Link></div>
        </div>
        <div className="hero-art"><div className="frame"><Art motif={a.motif} pal={a.pal} /></div><div className="frame"><Art motif={b.motif} pal={b.pal} /></div></div>
      </section>
      <section className="wrap sec">
        <h2>Fresh off the easel</h2><p className="lead muted">Originals are one of a kind. When one is gone, it is gone.</p>
        <div className="grid">{products.slice(0, 4).map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>
      <section className="band sec"><div className="wrap trust">
        <div><h3>Painted by hand</h3><p className="muted">Acrylics on canvas, wood and handmade paper. No factory copies.</p></div>
        <div><h3>Packed with care</h3><p className="muted">Wrapped in layers and shipped insured across India.</p></div>
        <div><h3>Learn the strokes</h3><p className="muted">Every kit links to a step-by-step video on the channel.</p></div>
      </div></section>
      <section className="wrap sec">
        <h2>Watch a painting happen</h2><p className="lead muted">Slow, satisfying, start-to-finish videos from the channel.</p>
        {videos.length ? <Videos videos={videos} /> : <a className="btn" href={CHANNEL}>Open the YouTube channel</a>}
      </section>
    </>
  );
}
