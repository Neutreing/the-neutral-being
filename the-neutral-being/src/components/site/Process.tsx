import { STUDIO_STEPS } from "@/content/studio";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section id="process" className="theme-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading index="03" eyebrow="Process" title="Four steps. No surprises." />
        <ol className="relative mt-14 grid gap-10 md:mt-20 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden
            className="absolute bottom-0 left-7 top-0 w-px bg-border md:inset-x-0 md:bottom-auto md:top-7 md:h-px md:w-auto"
          />
          {STUDIO_STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="relative flex gap-5 md:block">
              <span className="font-display relative inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-primary-foreground ring-8 ring-background">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="md:mt-6">
                <h3 className="font-display text-2xl font-extrabold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
