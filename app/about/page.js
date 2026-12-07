import Art from "@/components/Art";
import Link from "next/link";
export const metadata = { title: "About | Bannada Chittara" };
export default function About() {
  return (
    <div className="wrap sec two">
      <div className="frame" style={{ transform: "rotate(-2deg)" }}><Art motif="mandala" pal={["#5F0F40", "#FB8B24", "#E36414", "#0F4C5C"]} /></div>
      <div>
        <h1 style={{ fontSize: "clamp(2.2rem,7vw,3.4rem)" }}>Colours that tell stories</h1>
        <p className="kn" style={{ fontSize: "1.3rem", margin: "12px 0" }}>ಬಣ್ಣದ ಚಿತ್ತಾರ means “colourful art”</p>
        <p>Bannada Chittara is a small studio where nature, imagination and paint meet. Birds, flowers and landscapes come to life in acrylics, one brushstroke at a time.</p>
        <p style={{ margin: "14px 0" }}>What began as painting videos on YouTube grew into a shop for the people who watched: originals for your walls, prints and gifts for your friends, and kits so you can pick up a brush yourself.</p>
        <p>You do not need to be an artist. You just need to slow down and make something with colour.</p>
        <p style={{ marginTop: 24 }}><Link href="/shop" className="btn">Shop the collection</Link></p>
      </div>
    </div>
  );
}
