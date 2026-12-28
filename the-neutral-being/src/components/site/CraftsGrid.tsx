import { ArrowUpRight, AudioLines, Globe } from "lucide-react";

import { COVERS, driveThumb } from "@/content/books";
import { CRAFTS, type Craft } from "@/content/crafts";
import { VIDEOS, driveThumbUrl, videoThumbUrl } from "@/content/studio";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./SectionHeading";

const MOTION_PREVIEW = "1O-IVviroudhdXR5C0ZHJK6GEO04LWP1B"; // Fear Visuals
const BRAND_PREVIEW = "1BoFeQQVchBeyEGiwZwJspvk-bHUtGlK-";
const COVER_PICKS = ["Synthetic Heart", "Blood Oath", "Stories of Lost Souls"];

function Photo({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

/** The picture on the right-hand side of each card. */
function Preview({ craft }: { craft: Craft }) {
  const frame =
    "relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted md:aspect-auto md:h-full md:min-h-[16rem]";

  if (craft.slug === "video") {
    const first = VIDEOS[0];
    return <div className={frame}>{first ? <Photo src={videoThumbUrl(first.id)} /> : null}</div>;
  }
  if (craft.slug === "motion") {
    return (
      <div className={frame}>
        <Photo src={videoThumbUrl(MOTION_PREVIEW)} />
      </div>
    );
  }
  if (craft.slug === "brand") {
    return (
      <div className={frame}>
        <Photo src={driveThumbUrl(BRAND_PREVIEW)} />
      </div>
    );
  }
  if (craft.slug === "writing") {
    const covers = COVER_PICKS.map((t) => COVERS.find((c) => c.title === t)).filter(
      (c): c is (typeof COVERS)[number] => Boolean(c),
    );
    return (
      <div className={cn(frame, "flex items-center justify-center gap-3 p-5 md:gap-4 md:p-6")}>
        {covers.map((c, i) => (
          <img
            key={c.title}
            src={driveThumb(c.ids[0] ?? "", 400)}
            alt=""
            loading="lazy"
            className={cn(
              "h-full max-h-60 w-auto rounded-lg border border-border object-cover shadow-lift transition-transform duration-500 group-hover:-translate-y-1",
              i === 0 && "-rotate-3",
              i === 2 && "rotate-3",
            )}
          />
        ))}
      </div>
    );
  }
  // Audiobooks and Web Builds have no single picture, so they get a tool panel.
  const Icon = craft.slug === "audio" ? AudioLines : Globe;
  return (
    <div className={cn(frame, "flex flex-col items-start justify-between p-6 md:p-8")}>
      <Icon className="size-14 opacity-90 md:size-20" strokeWidth={1.25} />
      <ul className="flex flex-wrap gap-2">
        {craft.tools.map((t) => (
          <li
            key={t}
            className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold"
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Stacked deck: each craft is one big card. Cards pin under the nav and the next one
 * slides over the last as you scroll. Every card opens its craft page.
 */
export function CraftsGrid() {
  return (
    <section id="crafts" className="bg-background py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="00"
          eyebrow="The Crafts"
          title="One studio. Every craft."
          intro="Pick a card to see the work behind it."
        />
        <ol className="mt-14 md:mt-20">
          {CRAFTS.map((craft, i) => {
            const href = craft.page ? `/${craft.slug}` : "#contact";
            const dark = i % 2 === 0;
            return (
              <li
                key={craft.slug}
                className="sticky mb-6 md:mb-10"
                style={{ top: `calc(5.5rem + ${i} * 0.9rem)` }}
              >
                <a
                  href={href}
                  className={cn(
                    "group grid gap-6 rounded-[2rem] border border-border p-5 shadow-lift transition-colors md:min-h-[24rem] md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:p-9",
                    dark
                      ? "theme-navy"
                      : "bg-card text-card-foreground hover:border-foreground/30",
                  )}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-muted-foreground">
                        {craft.index} / {String(CRAFTS.length).padStart(2, "0")}
                      </span>
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="size-5" />
                      </span>
                    </div>
                    <h3 className="font-display mt-8 text-4xl font-extrabold leading-[1.02] md:mt-10 md:text-5xl">
                      {craft.name}
                    </h3>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground">
                      {craft.short}
                    </p>
                    <p className="mt-auto pt-8 text-sm font-semibold underline-offset-4 group-hover:underline">
                      {craft.page ? "See the work" : "Start a web project"}
                    </p>
                  </div>
                  <Preview craft={craft} />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
