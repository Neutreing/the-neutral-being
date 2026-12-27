import { ArrowUpRight } from "lucide-react";

import { COVERS, COVER_STRIP, driveThumb } from "@/content/books";
import { LANGUAGES } from "@/content/studio";

import { Portrait } from "./Portrait";

import { Reveal } from "./Reveal";

const STRIP = COVER_STRIP.map((t) => COVERS.find((c) => c.title === t)!).filter(Boolean);

export function About() {
  return (
    <section id="about" className="overflow-x-clip bg-background py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:self-start">
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" aria-hidden />
            <Portrait className="relative -rotate-2 border-primary shadow-lift" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-muted-foreground">
              <span className="text-foreground">04</span>
              <span className="h-px w-10 bg-foreground/30" />
              About
            </p>
            <h2 className="display-lg mt-5 text-balance">
              Planner&apos;s brain. Maker&apos;s hands.
            </h2>
          </Reveal>

          <Reveal
            delay={100}
            className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground"
          >
            <p>
              <strong className="text-foreground">Precious John Oloye</strong> trained in Urban and
              Regional Planning at the University of Lagos. That discipline still runs the studio:
              scope it, map it, then build it right the first time.
            </p>
            <p>
              Ten years of freelancing turned one editor into a full operation. Video, motion,
              brand, web, automation and publishing, all from Ibadan, for clients in the US, UK,
              Canada, Australia and beyond.
            </p>
          </Reveal>

          <Reveal delay={150} className="mt-10">
            <p className="eyebrow text-muted-foreground">Languages</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <li
                  key={lang.name}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold"
                >
                  {lang.name}
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[0.7rem] font-bold text-primary-foreground">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Reveal delay={100}>
              <div className="h-full rounded-3xl border border-border bg-card p-7">
                <p className="eyebrow text-muted-foreground">Sub-brand</p>
                <h3 className="font-display mt-3 text-2xl font-extrabold">
                  The Intercontinental Flow
                </h3>
                <p className="mt-2 font-semibold">Build. Automate. Grow.</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  The web and automation arm. Sites, workflows and AI agents for growing teams.
                </p>
                <a
                  href="https://theintercontinentalflow.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
                >
                  theintercontinentalflow.org
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="h-full rounded-3xl border border-border bg-card p-7">
                <p className="eyebrow text-muted-foreground">Sub-brand</p>
                <h3 className="font-display mt-3 text-2xl font-extrabold">Author&apos;s Hotline</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  The publishing arm. Ghostwriting, editing, covers and audiobooks.
                </p>
                <ul className="mt-5 flex -space-x-3">
                  {STRIP.map((c) => (
                    <li key={c.title}>
                      <img
                        src={driveThumb(c.ids[0]!, 200)}
                        alt={c.title}
                        loading="lazy"
                        className="h-24 w-16 rounded-md border-2 border-card object-cover shadow-card"
                      />
                    </li>
                  ))}
                </ul>
                <a
                  href="/writing"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline"
                >
                  See the covers and samples
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}
