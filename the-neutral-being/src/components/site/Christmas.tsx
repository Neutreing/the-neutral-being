import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { CHRISTMAS } from "@/content/studio";

/** True from the start date through the end of the end date, in the visitor's local time. */
export function isChristmasMode(now: Date = new Date()): boolean {
  const start = new Date(CHRISTMAS.start.year, CHRISTMAS.start.month - 1, CHRISTMAS.start.day);
  const end = new Date(CHRISTMAS.end.year, CHRISTMAS.end.month - 1, CHRISTMAS.end.day + 1);
  return now >= start && now < end;
}

/** Evaluated after mount so server and client markup match, then the festive bits appear. */
function useChristmas() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isChristmasMode()), []);
  return on;
}

function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const small = window.innerWidth < 768;
    const count = small ? 35 : 70;
    let w = 0;
    let h = 0;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.4,
      s: 0.25 + Math.random() * 0.7,
      d: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let t = 0;
    const frame = () => {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (const f of flakes) {
        f.y += (f.s * 1.1) / h * 60;
        f.x += Math.sin(t + f.d) * 0.0004;
        if (f.y > 1.02) {
          f.y = -0.02;
          f.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(f.x * w, f.y * h, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
}

/** Snow plus a slim greeting bar. Renders nothing outside the Christmas window. */
export function ChristmasMode() {
  const on = useChristmas();
  const [dismissed, setDismissed] = useState(false);
  if (!on) return null;
  return (
    <>
      <Snow />
      {!dismissed && (
        <div className="theme-navy relative z-[70] border-b border-border bg-background text-foreground">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-10 py-2 text-center text-xs font-semibold md:text-sm">
            <span aria-hidden>🎄</span>
            <p>
              Merry Christmas from The Neutral Being. Booking January projects now.{" "}
              <a href="/#contact" className="underline underline-offset-4 hover:no-underline">
                Start a project
              </a>
            </p>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss greeting"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
