import { ArrowUpRight, ChevronLeft, ChevronRight, Layers, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

import {
  COVERS,
  COVERS_FOLDER,
  SAMPLE_GROUPS,
  WRITING_FOLDER,
  driveFile,
  driveThumb,
  type Cover,
} from "@/content/books";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

function CoverLightbox({ cover, onClose }: { cover: Cover; onClose: () => void }) {
  const [i, setI] = useState(0);
  const many = cover.ids.length > 1;
  const step = useCallback(
    (d: number) => setI((n) => (n + d + cover.ids.length) % cover.ids.length),
    [cover.ids.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") step(1);
      if (many && e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [many, onClose, step]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cover.title}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
      >
        <X className="size-5" />
      </button>
      <div className="relative flex max-h-[78vh] items-center" onClick={(e) => e.stopPropagation()}>
        {many ? (
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous version"
            className="absolute -left-2 z-10 rounded-full bg-white/15 p-2 text-white hover:bg-white/30 sm:-left-14"
          >
            <ChevronLeft className="size-5" />
          </button>
        ) : null}
        <img
          src={driveThumb(cover.ids[i]!, 1600)}
          alt={`${cover.title}${cover.labels ? `, ${cover.labels[i]}` : ""}`}
          className="max-h-[78vh] w-auto max-w-full rounded-lg shadow-lift"
        />
        {many ? (
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next version"
            className="absolute -right-2 z-10 rounded-full bg-white/15 p-2 text-white hover:bg-white/30 sm:-right-14"
          >
            <ChevronRight className="size-5" />
          </button>
        ) : null}
      </div>
      <div className="mt-4 text-center text-white" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-xl font-extrabold">{cover.title}</p>
        <p className="mt-1 text-sm opacity-70">
          {cover.kind}
          {cover.labels ? ` · ${cover.labels[i]}` : ""}
        </p>
      </div>
    </div>
  );
}

export function BookShelf() {
  const [open, setOpen] = useState<Cover | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {COVERS.map((cover, i) => (
          <li key={cover.title}>
            <Reveal delay={(i % 5) * 60}>
              <button
                type="button"
                onClick={() => setOpen(cover)}
                aria-label={`View ${cover.title}`}
                className="group block w-full text-left focus-visible:outline-none"
              >
                <span className="relative block aspect-[2/3] overflow-hidden rounded-md bg-secondary shadow-card transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-lift group-focus-visible:ring-2 group-focus-visible:ring-ring">
                  <img
                    src={driveThumb(cover.ids[0]!, 600)}
                    alt={cover.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                  {cover.ids.length > 1 ? (
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-[11px] font-bold text-white">
                      <Layers className="size-3" />
                      {cover.ids.length}
                    </span>
                  ) : null}
                </span>
                <span className="mt-3 block text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                  {cover.kind}
                </span>
                <span className="font-display mt-1 block text-base font-extrabold leading-tight">
                  {cover.title}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
      <a
        href={COVERS_FOLDER}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-1 py-2.5 text-sm font-semibold underline-offset-4 hover:underline"
      >
        Open the full covers folder
        <ArrowUpRight className="size-4" />
      </a>
      {open ? createPortal(<CoverLightbox cover={open} onClose={close} />, document.body) : null}
    </>
  );
}

export function SampleList() {
  return (
    <div className="space-y-12">
      {SAMPLE_GROUPS.map((group) => (
        <div key={group.heading}>
          <p className="eyebrow mb-4 text-muted-foreground">{group.heading}</p>
          <ul className="border-t border-border">
            {group.items.map((s) => (
              <li key={s.id} className="border-b border-border">
                <a
                  href={driveFile(s.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid items-center gap-1 px-1 py-5 sm:grid-cols-[1.2fr_1fr_auto] sm:gap-6 sm:px-3"
                >
                  <span>
                    <span className="font-display text-xl font-extrabold leading-tight">{s.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{s.note}</span>
                  </span>
                  <span className="eyebrow text-muted-foreground">{s.kind}</span>
                  <ArrowUpRight
                    className={cn(
                      "hidden size-5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block",
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <a
        href={WRITING_FOLDER}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 py-2.5 text-sm font-semibold underline-offset-4 hover:underline"
      >
        Open the writing samples folder
        <ArrowUpRight className="size-4" />
      </a>
    </div>
  );
}
