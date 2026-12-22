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

const CSS = `
@keyframes xm-twinkle{0%,100%{opacity:1}50%{opacity:.3}}
@keyframes xm-sway{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
.xm-bulb{animation:xm-twinkle 2.6s ease-in-out infinite}
.xm-sway{transform-origin:50% 0;animation:xm-sway 6s ease-in-out infinite}
@media (prefers-reduced-motion: reduce){.xm-bulb,.xm-sway{animation:none}}
`;

/** Slow falling snow on a fixed canvas. Speed is in pixels per second so it is frame-rate independent. */
function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const count = window.innerWidth < 768 ? 32 : 60;
    let w = 0;
    let h = 0;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.2,
      v: 10 + Math.random() * 18, // px per second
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
    let last = 0;
    let t = 0;
    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      t += dt;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (const f of flakes) {
        f.y += (f.v * dt) / h;
        f.x += (Math.sin(t * 0.6 + f.d) * 6 * dt) / w;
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
      last = 0;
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

const NAV_HEIGHT = 72; // matches the 4.5rem sticky nav

const BULB_COLORS = ["#ff4d4d", "#ffd23f", "#4dd2ff", "#7dff7d", "#ff8ad8"];
const SWAGS = 5;
const PER_SWAG = 6;

/** A string of twinkling lights draped along the bottom edge of the nav. */
function Lights() {
  const wire = Array.from({ length: SWAGS }, (_, k) => {
    const x0 = (100 / SWAGS) * k;
    const x1 = (100 / SWAGS) * (k + 1);
    return `${k === 0 ? `M${x0} 1` : ""} Q${(x0 + x1) / 2} 13 ${x1} 1`;
  }).join(" ");

  const bulbs = Array.from({ length: SWAGS * PER_SWAG }, (_, i) => {
    const k = Math.floor(i / PER_SWAG);
    const t = ((i % PER_SWAG) + 0.5) / PER_SWAG;
    const x = (100 / SWAGS) * (k + t);
    const y = 1 + 6 * (4 * t * (1 - t));
    return { i, x, y };
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 z-[62] h-8"
      style={{ top: NAV_HEIGHT - 1 }}
    >
      <svg
        className="absolute inset-x-0 top-0 h-[10px] w-full"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <path d={wire} fill="none" stroke="#1d3d2b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b) => {
        const color = BULB_COLORS[b.i % BULB_COLORS.length];
        return (
          <span
            key={b.i}
            className="xm-bulb absolute block h-3 w-2 -translate-x-1/2 rounded-b-full rounded-t-[2px]"
            style={{
              left: `${b.x}%`,
              top: b.y + 1,
              background: color,
              boxShadow: `0 0 8px 2px ${color}`,
              animationDelay: `${(b.i % 5) * 0.5}s`,
            }}
          />
        );
      })}
    </div>
  );
}

const ICICLES = [14, 22, 10, 28, 16, 34, 12, 24, 18, 30, 11, 26, 15, 21, 32, 13, 27, 17, 23, 9];

/** Icicles hanging from the nav's bottom edge. */
function Icicles() {
  const w = 100 / ICICLES.length;
  const points = ICICLES.map((len, i) => {
    const x = i * w;
    return `${x},0 ${x + w},0 ${x + w / 2},${len}`;
  });
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-x-0 z-[61] h-9 w-full"
      style={{ top: NAV_HEIGHT - 1 }}
      viewBox="0 0 100 36"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="xm-ice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#a9d8ff" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {points.map((p, i) => (
        <polygon key={i} points={p} fill="url(#xm-ice)" />
      ))}
    </svg>
  );
}

/** Mistletoe hanging from the lights. */
function Mistletoe() {
  return (
    <div
      aria-hidden
      className="xm-sway pointer-events-none fixed z-[63] left-[58%]"
      style={{ top: NAV_HEIGHT + 4 }}
    >
      <svg width="64" height="86" viewBox="0 0 64 86" className="h-10 w-auto sm:h-[86px]">
        <line x1="32" y1="0" x2="32" y2="20" stroke="#c8c8c8" strokeWidth="1.5" />
        <g fill="#2f8f4e">
          <ellipse cx="20" cy="32" rx="14" ry="6" transform="rotate(-35 20 32)" />
          <ellipse cx="44" cy="32" rx="14" ry="6" transform="rotate(35 44 32)" />
          <ellipse cx="18" cy="46" rx="13" ry="5.5" transform="rotate(-60 18 46)" />
          <ellipse cx="46" cy="46" rx="13" ry="5.5" transform="rotate(60 46 46)" />
          <ellipse cx="32" cy="50" rx="12" ry="5" transform="rotate(90 32 50)" />
        </g>
        <g fill="#f4f1e8" stroke="#d9d4c3" strokeWidth="0.6">
          <circle cx="28" cy="38" r="4" />
          <circle cx="37" cy="40" r="4" />
          <circle cx="32" cy="46" r="4" />
        </g>
        <path d="M32 20 L22 14 L24 26 Z M32 20 L42 14 L40 26 Z" fill="#d6284a" />
        <circle cx="32" cy="20" r="3.5" fill="#b01c3a" />
      </svg>
    </div>
  );
}

function Tree({ className = "", scale = 1 }: { className?: string; scale?: number }) {
  const lights = [
    [30, 50, "#ff4d4d"],
    [46, 44, "#ffd23f"],
    [22, 72, "#4dd2ff"],
    [58, 68, "#ff8ad8"],
    [40, 78, "#ffd23f"],
    [14, 96, "#ff4d4d"],
    [66, 94, "#4dd2ff"],
    [38, 98, "#7dff7d"],
  ] as const;
  return (
    <svg
      aria-hidden
      className={className}
      width={80 * scale}
      height={120 * scale}
      viewBox="0 0 80 120"
    >
      <rect x="35" y="104" width="10" height="14" fill="#6b4226" />
      <polygon points="40,40 8,108 72,108" fill="#1b6b43" />
      <polygon points="40,22 14,76 66,76" fill="#238553" />
      <polygon points="40,4 22,46 58,46" fill="#2a9a62" />
      <path d="M22 46 Q40 54 58 46 L52 38 Q40 44 28 38Z" fill="#fff" opacity="0.9" />
      <path d="M14 76 Q40 86 66 76 L58 66 Q40 74 22 66Z" fill="#fff" opacity="0.9" />
      <path d="M8 108 Q40 118 72 108 L64 98 Q40 106 16 98Z" fill="#fff" opacity="0.9" />
      <polygon points="40,0 43,8 51,8 45,13 47,21 40,16 33,21 35,13 29,8 37,8" fill="#ffd23f" />
      {lights.map(([x, y, c], i) => (
        <circle
          key={i}
          className="xm-bulb"
          cx={x}
          cy={y}
          r="2.6"
          fill={c}
          style={{ animationDelay: `${i * 0.35}s`, filter: `drop-shadow(0 0 3px ${c})` }}
        />
      ))}
    </svg>
  );
}

function Snowman({ className = "", scarf = "#d6284a" }: { className?: string; scarf?: string }) {
  return (
    <svg aria-hidden className={className} width="84" height="128" viewBox="0 0 84 128">
      <g stroke="#6b4226" strokeWidth="3" strokeLinecap="round">
        <line x1="22" y1="70" x2="4" y2="58" />
        <line x1="62" y1="70" x2="80" y2="56" />
      </g>
      <circle cx="42" cy="102" r="26" fill="#fff" />
      <circle cx="42" cy="68" r="19" fill="#fff" />
      <circle cx="42" cy="40" r="14" fill="#fff" />
      <rect x="28" y="28" width="28" height="4" rx="1" fill="#222" />
      <rect x="33" y="12" width="18" height="18" rx="2" fill="#222" />
      <rect x="33" y="24" width="18" height="4" fill={scarf} />
      <circle cx="37" cy="40" r="1.8" fill="#222" />
      <circle cx="47" cy="40" r="1.8" fill="#222" />
      <polygon points="42,43 56,46 42,48" fill="#f08a24" />
      <path d="M28 52 Q42 62 56 52 L56 58 Q42 68 28 58Z" fill={scarf} />
      <rect x="52" y="56" width="6" height="18" rx="2" fill={scarf} />
      <circle cx="42" cy="76" r="2" fill="#222" />
      <circle cx="42" cy="88" r="2" fill="#222" />
      <circle cx="42" cy="100" r="2" fill="#222" />
    </svg>
  );
}

/** Snow piles along the bottom of the screen with trees and snowmen standing in them. */
function Scene() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-[40] h-40">
      {/* Trees and snowmen, behind the drifts. Kept to the screen edges so they stay off the content. */}
      <Tree className="absolute bottom-3 left-[2%] h-14 w-auto sm:hidden" scale={0.8} />
      <Snowman className="absolute bottom-5 left-[0.5%] hidden sm:block" />
      <Tree className="absolute bottom-6 right-[16%] hidden md:block" scale={0.65} />
      <Snowman className="absolute bottom-3 right-[13%] h-14 w-auto sm:bottom-5 sm:right-[7%] sm:h-32" scarf="#2f8f4e" />
      <Tree className="absolute bottom-3 right-[1%] h-14 w-auto sm:bottom-6 sm:h-24 md:right-[2%]" scale={0.8} />

      {/* Snow piles */}
      <svg
        className="absolute inset-x-0 bottom-0 h-7 w-full sm:h-14"
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
      >
        <path
          d="M0 64 L0 34 Q60 6 130 30 Q200 52 280 26 Q360 2 440 30 Q520 54 610 28 Q700 4 790 30 Q870 52 950 24 Q1040 0 1110 28 Q1160 44 1200 30 L1200 64Z"
          fill="#e6eefb"
        />
        <path
          d="M0 64 L0 46 Q90 28 190 46 Q300 62 420 44 Q540 26 650 46 Q770 64 890 44 Q1010 26 1110 46 Q1160 54 1200 46 L1200 64Z"
          fill="#ffffff"
        />
      </svg>
    </div>
  );
}

/** Snow, lights, icicles, mistletoe, trees, snowmen and a greeting. Renders nothing outside the Christmas window. */
export function ChristmasMode() {
  const on = useChristmas();
  const [dismissed, setDismissed] = useState(false);
  if (!on) return null;
  return (
    <>
      <style>{CSS}</style>
      <Scene />
      <Snow />
      <Icicles />
      <Lights />
      <Mistletoe />
      {!dismissed && (
        <div className="theme-navy pointer-events-auto fixed bottom-2 left-1/2 z-[70] flex max-w-[92vw] -translate-x-1/2 items-center gap-2 whitespace-nowrap sm:bottom-12 sm:gap-3 rounded-full border border-border bg-background py-0.5 pl-3 pr-0.5 text-xs sm:py-2 sm:pl-4 sm:pr-2 font-semibold text-foreground shadow-lift md:text-sm">
          <span aria-hidden>🎄</span>
          <p>
            Merry Christmas<span className="hidden sm:inline"> from The Neutral Being</span>.{" "}
            <a href="/#contact" className="inline-block py-2 underline underline-offset-4 hover:no-underline sm:py-0">
              Start a project
            </a>
          </p>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss greeting"
            className="rounded-full p-2.5 sm:p-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      )}
    </>
  );
}
