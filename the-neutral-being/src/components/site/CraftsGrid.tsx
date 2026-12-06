import { ArrowUpRight } from "lucide-react";

import { CRAFTS } from "@/content/crafts";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function CraftsGrid() {
  return (
    <section id="crafts" className="bg-background py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="00"
          eyebrow="The Crafts"
          title="One studio. Every craft."
          intro="Pick a craft to see the work behind it."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CRAFTS.map((craft, i) => {
            const href = craft.page ? `/${craft.slug}` : "#services";
            return (
              <li key={craft.slug}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <a
                    href={href}
                    className={cn(
                      "group flex h-full min-h-[15rem] flex-col rounded-3xl border border-border bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-lift md:p-8",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-muted-foreground">
                        {craft.index}
                      </span>
                      <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="font-display mt-10 text-3xl font-extrabold leading-tight">
                      {craft.name}
                    </h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                      {craft.short}
                    </p>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
