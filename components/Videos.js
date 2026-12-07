"use client";
import { useState } from "react";
export default function Videos({ videos }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="vgrid">
      {videos.map((v) => (
        <div key={v.id} className="vid">
          {open === v.id ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> :
            <button onClick={() => setOpen(v.id)} aria-label={`Play ${v.title}`}><img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" /><i>▶</i></button>}
          <p>{v.title}</p>
        </div>
      ))}
    </div>
  );
}
