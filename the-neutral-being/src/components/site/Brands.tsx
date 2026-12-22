import { ArrowUpRight } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export const BRANDS = [
  {
    name: "The Intercontinental Atelier",
    role: "Publishing agency",
    blurb:
      "A full-service publishing agency for authors: writing, editing, cover design, typesetting, distribution and book promotion, from first draft to launch.",
    href: "https://theintercontinentalatelier.org/",
    host: "theintercontinentalatelier.org",
    short: "IA",
  },
  {
    name: "The Intercontinental Flow",
    role: "Web, automation and marketing agency",
    blurb:
      "Website design, GoHighLevel and CRM automation, and marketing for small businesses. Build. Automate. Grow.",
    href: "https://theintercontinentalflow.org/",
    host: "theintercontinentalflow.org",
    short: "IF",
  },
] as const;

export function Brands() {
  return (
    <section id="brands" className="bg-secondary py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="06"
          eyebrow="Agencies"
          title="Two agencies I am part of."
          intro="Bigger book projects and business web systems run through these two. Same operator, different front door."
        />

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2">
          {BRANDS.map((brand, i) => (
            <Reveal key={brand.href} delay={i * 90} className="min-w-0">
              <a
                href={brand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col items-start gap-5 sm:flex-row rounded-3xl border border-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-foreground hover:bg-primary hover:text-primary-foreground md:p-8"
              >
                <span className="font-display inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-extrabold text-primary-foreground transition-colors group-hover:bg-primary-foreground group-hover:text-primary">
                  {brand.short}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="eyebrow block opacity-60">{brand.role}</span>
                  <span className="font-display mt-2 block text-2xl [overflow-wrap:anywhere] font-extrabold">
                    {brand.name}
                  </span>
                  <span className="mt-3 block text-sm leading-relaxed opacity-70 md:text-base">
                    {brand.blurb}
                  </span>
                  <span className="mt-4 block text-sm font-semibold underline underline-offset-4">
                    {brand.host}
                  </span>
                </span>
                <ArrowUpRight className="absolute right-6 top-6 size-5 shrink-0 sm:static transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
