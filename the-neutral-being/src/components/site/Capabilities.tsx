import { AudioLines, Clapperboard, Languages, PenTool, Workflow } from "lucide-react";

import { CAPABILITIES } from "@/content/studio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS = [Clapperboard, PenTool, Workflow, AudioLines, Languages];

export function Capabilities() {
  return (
    <section id="services" className="theme-navy grain relative overflow-hidden py-24 md:py-36">
      <div className="bg-navy-glow pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="Five disciplines. One operator."
          intro="No hand-offs between agencies. The same person cuts the video, builds the site and writes the book."
        />

        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-6">
          {CAPABILITIES.map((cap, i) => {
            const Icon = ICONS[i] ?? Clapperboard;
            return (
              <Reveal
                key={cap.title}
                delay={(i % 3) * 100}
                className={cn(
                  i < 3 ? "lg:col-span-2" : "lg:col-span-3",
                  i === 4 && "md:col-span-2",
                )}
              >
                <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 md:p-9">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform duration-500 group-hover:-rotate-6">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-sm font-bold text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display mt-8 text-2xl font-extrabold md:text-3xl">
                    {cap.title}
                  </h3>
                  <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">
                    {cap.description}
                  </p>
                  <ul className="mt-8 flex flex-wrap gap-2 border-t border-border pt-6">
                    {cap.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground/90"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
