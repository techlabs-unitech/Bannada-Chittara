export const CHANNEL = "https://www.youtube.com/@bannadachittara";
export const UPLOADS = "UUPohETXLWRqZvybi35pbUcA";
export async function latestVideos() {
  try {
    const r = await fetch("https://www.youtube.com/feeds/videos.xml?channel_id=UCPohETXLWRqZvybi35pbUcA", { next: { revalidate: 3600 } });
    const x = await r.text();
    return [...x.matchAll(/<entry>[\s\S]*?<yt:videoId>(.*?)<\/yt:videoId>[\s\S]*?<title>(.*?)<\/title>/g)]
      .slice(0, 6).map((m) => ({ id: m[1], title: m[2].replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"') }));
  } catch { return []; }
}
