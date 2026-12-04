import type { ReactNode } from "react";

import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  action,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <Reveal className="max-w-3xl">
        <p className="eyebrow flex items-center gap-3 text-muted-foreground">
          <span className="text-foreground">{index}</span>
          <span className="h-px w-10 bg-foreground/30" />
          {eyebrow}
        </p>
        <h2 className="display-lg mt-5 text-balance">{title}</h2>
        {intro ? (
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        ) : null}
      </Reveal>
      {action ? <Reveal delay={120}>{action}</Reveal> : null}
    </div>
  );
}
