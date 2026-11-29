"use client";

import { useEffect } from "react";
import "lite-youtube-embed/src/lite-yt-embed.css";

/**
 * Click-to-load YouTube facade (lite-youtube-embed): ~100× lighter than the iframe until played.
 * The web component's script is imported on the client only.
 */
export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  useEffect(() => {
    import("lite-youtube-embed/src/lite-yt-embed.js");
  }, []);

  return (
    <lite-youtube videoid={id} playlabel={`Play: ${title}`} nocookie style={{ width: "100%", aspectRatio: "16 / 9" }}>
      <a className="lty-playbtn" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
        <span className="lyt-visually-hidden">{`Play video: ${title}`}</span>
      </a>
    </lite-youtube>
  );
}
