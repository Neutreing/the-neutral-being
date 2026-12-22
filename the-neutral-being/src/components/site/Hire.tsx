import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Fragment } from "react";

import { DESKS } from "@/content/studio";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Hire() {
  return (
    <section id="hire" className="bg-background py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="05"
          eyebrow="Hire Through a Desk"
          title="Pick the desk you trust."
          intro="Prefer a marketplace? Every desk below leads to the same studio."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {DESKS.map((desk, i) => (
            <Reveal key={desk.href} delay={(i % 3) * 90} className="min-w-0">
              <a
                href={desk.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start gap-5 rounded-3xl border border-border bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-foreground hover:bg-primary hover:text-primary-foreground md:p-7"
              >
                <span className="font-display inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-extrabold text-primary-foreground transition-colors group-hover:bg-primary-foreground group-hover:text-primary">
                  {desk.short}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="eyebrow block opacity-60">{desk.platform}</span>
                  <span className="font-display mt-2 block text-xl [overflow-wrap:anywhere] font-extrabold">
                    {desk.title.split("_").map((part, n) => (
                      <Fragment key={n}>
                        {n > 0 ? (
                          <>
                            _<wbr />
                          </>
                        ) : null}
                        {part}
                      </Fragment>
                    ))}
                  </span>
                  <span className="mt-2 block text-sm opacity-70">{desk.blurb}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="flex items-start gap-3 rounded-2xl bg-secondary px-6 py-5 text-sm leading-relaxed md:text-base">
            <ShieldCheck className="mt-0.5 size-5 shrink-0" />
            <span>
              Buying through a marketplace keeps escrow protection. Buying direct keeps the price
              lower and the timeline shorter. <strong>Both work.</strong>
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
