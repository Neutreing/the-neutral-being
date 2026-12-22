import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { REEL } from "@/content/studio";

import { Reveal } from "./Reveal";

/**
 * Studio showreel. A short silent preview loops while the section is on screen (never for
 * reduced motion or data saver). Clicking plays the full reel with sound in the same frame.
 */
export function Reel() {
  const [playing, setPlaying] = useState(false);
  const [preview, setPreview] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLVideoElement>(null);
  const reelRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = frameRef.current;
    if (!node || playing) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPreview(true);
          previewRef.current?.play().catch(() => {});
        } else {
          previewRef.current?.pause();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [playing]);

  useEffect(() => {
    if (playing) reelRef.current?.focus();
  }, [playing]);

  return (
    <section id="reel" className="theme-navy relative pb-20 pt-12 md:pb-32 md:pt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="display-lg">The reel.</h2>
          <p className="max-w-sm text-lg leading-relaxed text-muted-foreground">{REEL.intro}</p>
        </Reveal>

        {/* Width is capped by screen height so the whole frame fits on a laptop. */}
        <Reveal
          delay={100}
          className="mx-auto mt-8 w-full max-w-[max(20rem,calc((100svh-17rem)*16/9))] md:mt-10"
        >
          <div
            ref={frameRef}
            className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lift md:rounded-3xl"
          >
            {playing ? (
              <video
                ref={reelRef}
                src={REEL.src}
                poster={REEL.poster}
                controls
                autoPlay
                playsInline
                aria-label={REEL.title}
                className="absolute inset-0 size-full bg-black"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play the showreel with sound"
                className="group absolute inset-0 size-full text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-ring"
              >
                <img
                  src={REEL.poster}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
                {preview ? (
                  <video
                    ref={previewRef}
                    src={REEL.preview}
                    muted
                    loop
                    autoPlay
                    playsInline
                    tabIndex={-1}
                    aria-hidden
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : null}
                <span className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 flex items-center gap-3 md:bottom-8 md:left-8 md:gap-5">
                  <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform duration-500 group-hover:scale-110 md:size-20">
                    <Play className="size-5 translate-x-0.5 fill-current md:size-7" />
                  </span>
                  <span className="font-display text-lg font-extrabold md:text-2xl">
                    Play with sound
                  </span>
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
