import Videos from "@/components/Videos";
import { latestVideos, CHANNEL, UPLOADS } from "@/lib/youtube";
export const metadata = { title: "Videos | Bannada Chittara" };
export default async function Page() {
  const videos = await latestVideos();
  return (
    <div className="wrap sec">
      <h1 style={{ fontSize: "clamp(2.2rem,7vw,3.6rem)" }}>Watch me paint</h1>
      <p className="lead">Step-by-step acrylic paintings, nature ideas and calm, satisfying brushwork.</p>
      {videos.length ? <Videos videos={videos} /> : <div className="vid"><iframe src={`https://www.youtube-nocookie.com/embed/videoseries?list=${UPLOADS}`} title="Bannada Chittara uploads" allowFullScreen /></div>}
      <p style={{ marginTop: 32 }}><a className="btn alt" href={CHANNEL + "?sub_confirmation=1"} target="_blank" rel="noopener">Subscribe on YouTube</a></p>
    </div>
  );
}
