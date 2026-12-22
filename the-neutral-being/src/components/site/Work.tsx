import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { CONTACT, PROJECTS, VIDEOS, VIDEO_FILTERS, type Video } from "@/content/studio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { useVideoModal } from "./VideoModal";
import { VideoThumb } from "./VideoThumb";

export function VideoTile({ video, featured }: { video: Video; featured?: boolean }) {
  const open = useVideoModal();
  return (
    <article
      className={cn(
        "group flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-3 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
        featured && "lg:grid lg:grid-cols-[1.6fr_1fr] lg:items-center lg:gap-8",
      )}
    >
      <VideoThumb id={video.id} title={video.title} large={!!featured} />
      <div className={cn("flex flex-1 flex-col px-3 pb-3", featured && "lg:py-6 lg:pr-6")}>
        <p className="eyebrow text-muted-foreground">{video.role}</p>
        <h3
          className={cn(
            "font-display mt-2 text-2xl font-extrabold leading-tight",
            featured && "md:text-5xl",
          )}
        >
          {video.title}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {video.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={() => open(video)}
            aria-label={`Watch ${video.title}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            <Play className="size-4 fill-current" />
            Watch
          </button>
          <a
            href={video.filesHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-2.5 text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            View all files
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const [filter, setFilter] = useState<(typeof VIDEO_FILTERS)[number]>("All");
  const list = VIDEOS.filter((v) => filter === "All" || v.filter === filter);

  return (
    <section id="work" className="bg-background py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="01"
          eyebrow="Selected Work"
          title="Press play."
          intro="Sport, commercial, social and motion. Cut, graded and shipped."
        />

        <div role="group" aria-label="Filter videos" className="mt-10 flex flex-wrap gap-2">
          {VIDEO_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-semibold transition-colors",
                filter === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((video, i) => {
            const featured = !!video.featured && filter === "All";
            return (
              <Reveal
                key={video.id}
                delay={(i % 3) * 80}
                className={cn(featured && "md:col-span-2 lg:col-span-3")}
              >
                <VideoTile video={video} featured={featured} />
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-20">
          <p className="eyebrow text-muted-foreground">Clients and brands</p>
          <ul className="mt-6 grid grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((p) => (
              <li key={p.title} className="border-b border-border">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block px-1 py-6 sm:px-4"
                >
                  <span className="font-display block text-xl font-extrabold uppercase tracking-tight opacity-70 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:text-2xl">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                    {p.role}
                    {p.dates ? ` · ${p.dates}` : ""}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14 flex justify-center">
          <Button asChild variant="hero" size="xl">
            <a href={CONTACT.archiveUrl} target="_blank" rel="noopener noreferrer">
              Open the Full Portfolio Archive
              <ArrowUpRight />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
