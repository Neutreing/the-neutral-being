import { ArrowDownRight, ArrowLeft, ArrowUpRight, Check, Play } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  BRAND_FOLDERS,
  CRAFTS,
  MOTION_FOLDERS,
  MOTION_VIDEO_IDS,
  craftBySlug,
  type CraftSlug,
  type FolderItem,
} from "@/content/crafts";
import { ANIMATION, CONTACT, VIDEOS } from "@/content/studio";
import { cn } from "@/lib/utils";

import { AudioShelf } from "./AudioShelf";
import { BookShelf, SampleList } from "./BookShelf";
import { COVERS, driveThumb } from "@/content/books";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { VideoModalProvider } from "./VideoModal";
import { VideoTile } from "./Work";

function FolderThumb({ id, title }: { id: string; title: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={driveThumb(id, 600)}
      alt={`${title} preview`}
      loading="lazy"
      onError={() => setFailed(true)}
      className="mb-5 aspect-[4/3] w-full rounded-2xl border border-border bg-muted object-cover"
    />
  );
}

function FolderGrid({ items }: { items: FolderItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={(i % 4) * 70} className="h-full">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lift"
            >
              {item.thumb ? <FolderThumb id={item.thumb} title={item.title} /> : null}
              <span className="eyebrow text-muted-foreground">{item.label}</span>
              <span className={cn("flex items-end justify-between gap-3", item.thumb ? "mt-4" : "mt-10")}>
                <span className="font-display text-2xl font-extrabold leading-tight">
                  {item.title}
                </span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function AnimationCard() {
  const href = `https://www.youtube.com/watch?v=${ANIMATION.youtubeId}`;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <div>
        <p className="eyebrow text-muted-foreground">Animation</p>
        <h3 className="font-display mt-3 text-3xl font-extrabold leading-tight">I animate too.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{ANIMATION.intro}</p>
        <Button asChild variant="hero" size="xl" className="mt-8">
          <a href={href} target="_blank" rel="noopener noreferrer">
            Watch on YouTube
            <ArrowUpRight />
          </a>
        </Button>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Watch the cartoon on YouTube"
        className="group relative block aspect-video overflow-hidden rounded-3xl bg-video-gradient shadow-lift focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
      >
        <img
          src={`https://i.ytimg.com/vi/${ANIMATION.youtubeId}/maxresdefault.jpg`}
          alt="Cartoon close-up of an angry bald man on a blue background"
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-4 left-4 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift md:bottom-6 md:left-6 md:size-16">
          <Play className="size-5 translate-x-0.5 fill-current" />
        </span>
      </a>
    </div>
  );
}

function CoverStrip() {
  const picks = ["Synthetic Heart", "Blood Oath", "The Last Hunt", "Stories of Lost Souls", "The Saber of Delgon", "Taming Her Wild Side"];
  const items = picks.map((t) => COVERS.find((c) => c.title === t)).filter((c): c is (typeof COVERS)[number] => Boolean(c));
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="eyebrow text-muted-foreground">Book covers</p>
        <a
          href="/writing#work"
          className="eyebrow inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        >
          See all {COVERS.length} covers
          <ArrowUpRight className="size-4" />
        </a>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((cover, i) => (
          <li key={cover.title}>
            <Reveal delay={(i % 6) * 60}>
              <a href="/writing#work" className="group block">
                <img
                  src={driveThumb(cover.ids[0] ?? "", 500)}
                  alt={`${cover.title} book cover`}
                  loading="lazy"
                  className="aspect-[2/3] w-full rounded-2xl border border-border object-cover shadow-card transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lift"
                />
                <span className="mt-3 block text-sm font-semibold leading-tight">{cover.title}</span>
                <span className="eyebrow text-muted-foreground">{cover.kind}</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

function VideoGrid({ ids, exclude }: { ids?: string[]; exclude?: string[] }) {
  const list = VIDEOS.filter((v) =>
    ids ? ids.includes(v.id) : !(exclude ?? []).includes(v.id),
  ).map((v) => ({ ...v, featured: false }));
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {list.map((video, i) => (
        <Reveal key={video.id} delay={(i % 3) * 80}>
          <VideoTile video={video} />
        </Reveal>
      ))}
    </div>
  );
}

export function CraftPage({ slug }: { slug: CraftSlug }) {
  const craft = craftBySlug(slug);
  const others = CRAFTS.filter((c) => c.page && c.slug !== slug);

  return (
    <VideoModalProvider>
      <Nav />
      <main>
        <section className="theme-navy grain relative overflow-hidden">
          <div className="bg-navy-glow pointer-events-none absolute inset-0" />
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20">
            <a
              href="/#crafts"
              className="eyebrow inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              All crafts
            </a>
            <p className="eyebrow animate-fade-up mt-10 text-muted-foreground">
              {craft.index} · {craft.name}
            </p>
            <h1 className="display-xl animate-fade-up mt-5 max-w-4xl text-balance">
              {craft.headline}
            </h1>
            <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {craft.intro}
            </p>
            <ul className="animate-fade-up mt-8 flex flex-wrap gap-2">
              {craft.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-border px-3 py-1 text-xs font-semibold"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <div className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <a href="#work">
                  See the Work
                  <ArrowDownRight />
                </a>
              </Button>
              <Button asChild variant="heroOutline" size="xl">
                <a href="/#contact">Start a Project</a>
              </Button>
            </div>
          </div>
        </section>

        <section id="work" className="bg-background py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionHeading
              index={craft.index}
              eyebrow="Selected Work"
              title={
                slug === "brand"
                  ? "Marks and systems."
                  : slug === "writing"
                    ? "On the shelf."
                    : slug === "audio"
                      ? "Press play."
                      : "Press play."
              }
              intro={
                slug === "brand"
                  ? "Each card opens the project folder with the full files."
                  : slug === "writing"
                    ? "Covers designed for these books. Click a cover to see it large, with alternate versions where there are any."
                    : slug === "audio"
                      ? "Listen here. Chapters load when you press them."
                      : slug === "motion"
                    ? "Motion pieces play here. The folders hold the rest of the archive."
                    : "Commercial, sports, social and music. Click any piece to watch."
              }
            />
            <div className="mt-12">
              {slug === "video" ? (
                <VideoGrid exclude={MOTION_VIDEO_IDS} />
              ) : slug === "motion" ? (
                <div className="space-y-14">
                  <VideoGrid ids={MOTION_VIDEO_IDS} />
                  <AnimationCard />
                  <div>
                    <p className="eyebrow mb-6 text-muted-foreground">More motion, by project</p>
                    <FolderGrid items={MOTION_FOLDERS} />
                  </div>
                </div>
              ) : slug === "writing" ? (
                <div className="space-y-24">
                  <BookShelf />
                  <div>
                    <SectionHeading
                      index={`${craft.index}.1`}
                      eyebrow="Writing"
                      title="Read the pages."
                      intro="Chapters, short fiction and outlines. Each one opens as a PDF or document."
                    />
                    <div className="mt-12">
                      <SampleList />
                    </div>
                  </div>
                </div>
              ) : slug === "audio" ? (
                <AudioShelf />
              ) : (
                <div className="space-y-14">
                  <CoverStrip />
                  <div>
                    <p className="eyebrow mb-6 text-muted-foreground">Brand, logo and print projects</p>
                    <FolderGrid items={BRAND_FOLDERS} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="theme-navy grain relative overflow-hidden py-20 md:py-28">
          <div className="bg-navy-glow pointer-events-none absolute inset-0 opacity-70" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-muted-foreground">What you get</p>
              <ul className="mt-6 space-y-4">
                {craft.gets.map((line) => (
                  <li key={line} className="flex items-start gap-3 text-lg">
                    <Check className="mt-1 size-5 shrink-0" />
                    {line}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <p className="eyebrow text-muted-foreground">Start here</p>
              <h2 className="display-lg mt-5 text-balance">Send a brief.</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                Every job starts with a written brief and a fixed quote.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="hero" size="xl">
                  <a href="/#contact">Start a Project</a>
                </Button>
                <Button asChild variant="heroOutline" size="xl">
                  <a href={`mailto:${CONTACT.primaryEmail}`}>Email directly</a>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        {others.length > 0 ? (
          <section className="bg-background py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-5 md:px-8">
              <p className="eyebrow text-muted-foreground">More crafts</p>
              <ul className="mt-6 grid border-t border-border sm:grid-cols-2">
                {others.map((c) => (
                  <li key={c.slug} className={cn("border-b border-border")}>
                    <a
                      href={`/${c.slug}`}
                      className="group flex items-center justify-between px-1 py-6 sm:px-4"
                    >
                      <span className="font-display text-2xl font-extrabold">{c.name}</span>
                      <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </VideoModalProvider>
  );
}
