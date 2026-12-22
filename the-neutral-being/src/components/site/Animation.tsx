import { ArrowUpRight, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ANIMATION } from "@/content/studio";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** Points to the animation work. The cover links out to YouTube; nothing plays on the site. */
export function Animation() {
  const href = `https://www.youtube.com/watch?v=${ANIMATION.youtubeId}`;
  return (
    <section id="animation" className="theme-white py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            index="02"
            eyebrow="Animation"
            title="I animate too."
            intro={ANIMATION.intro}
          />
          <Reveal delay={120} className="mt-8">
            <Button asChild variant="hero" size="xl">
              <a href={href} target="_blank" rel="noopener noreferrer">
                Watch on YouTube
                <ArrowUpRight />
              </a>
            </Button>
          </Reveal>
        </div>

        <Reveal delay={100}>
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
            <span className="absolute bottom-4 left-4 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform duration-500 group-hover:scale-110 md:bottom-6 md:left-6 md:size-16">
              <Play className="size-5 translate-x-0.5 fill-current" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
