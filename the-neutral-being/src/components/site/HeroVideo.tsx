import { useEffect, useState } from "react";

import { HERO_VIDEO_ID } from "@/content/studio";

/**
 * Muted, looping YouTube video behind the hero. The poster image shows first (and stays for
 * visitors who prefer reduced motion or have data saver on); the iframe mounts after load and
 * fades in once it has had a moment to start playing.
 */
export function HeroVideo() {
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduce || conn?.saveData) return;
    const id = window.setTimeout(() => setMounted(true), 400);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const id = window.setTimeout(() => setPlaying(true), 2200);
    return () => window.clearTimeout(id);
  }, [mounted]);

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    loop: "1",
    playlist: HERO_VIDEO_ID,
    playsinline: "1",
    modestbranding: "1",
    rel: "0",
    disablekb: "1",
    fs: "0",
    iv_load_policy: "3",
  });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(https://i.ytimg.com/vi/${HERO_VIDEO_ID}/hqdefault.jpg)` }}
      />
      {mounted && (
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ containerType: "size", opacity: playing ? 1 : 0 }}
        >
          <iframe
            title="Background video"
            src={`https://www.youtube-nocookie.com/embed/${HERO_VIDEO_ID}?${params.toString()}`}
            allow="autoplay; encrypted-media"
            tabIndex={-1}
            loading="lazy"
            className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 border-0"
            style={{
              width: "max(100cqw, calc(100cqh * 16 / 9))",
              height: "max(100cqh, calc(100cqw * 9 / 16))",
            }}
          />
        </div>
      )}
      {/* Navy wash keeps the headline readable over any frame. */}
      <div className="absolute inset-0 bg-background/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
    </div>
  );
}
