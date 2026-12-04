import { Monogram } from "@/components/brand/Logos";
import { MARQUEE } from "@/content/studio";

export function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section
      aria-label="Services"
      className="theme-white overflow-hidden border-y border-border py-6 md:py-8"
    >
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center" aria-hidden={i >= MARQUEE.length}>
            <span className="font-display whitespace-nowrap px-6 text-3xl font-extrabold uppercase md:px-10 md:text-5xl">
              {item}
            </span>
            <Monogram title="" aria-hidden className="h-6 w-auto opacity-80 md:h-8" />
          </div>
        ))}
      </div>
    </section>
  );
}
