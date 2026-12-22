import { ArrowUpRight, Headphones } from "lucide-react";
import { useState } from "react";

import { AUDIOBOOKS, AUDIO_FOLDER, type Audiobook } from "@/content/books";
import { drivePreviewUrl } from "@/content/studio";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

function Player({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      key={id}
      src={drivePreviewUrl(id)}
      title={title}
      allow="autoplay"
      loading="lazy"
      className="mt-5 h-44 w-full rounded-2xl border border-border bg-black"
    />
  );
}

function BookCard({ book }: { book: Audiobook }) {
  // Nothing loads until the visitor asks for it.
  const [active, setActive] = useState<string | null>(null);
  const single = book.id;
  return (
    <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-card md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-muted-foreground">Audiobook</p>
          <h3 className="font-display mt-3 text-3xl font-extrabold leading-tight">{book.title}</h3>
          <p className="mt-2 text-muted-foreground">{book.note}</p>
        </div>
        <Headphones className="mt-1 size-6 shrink-0" />
      </div>

      {single ? (
        active ? (
          <Player id={single} title={book.title} />
        ) : (
          <button
            type="button"
            onClick={() => setActive(single)}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            <Headphones className="size-4" />
            Listen
          </button>
        )
      ) : (
        <>
          <ul className="mt-6 flex flex-wrap gap-2">
            {book.chapters?.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setActive(c.id)}
                  aria-pressed={active === c.id}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                    active === c.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-foreground/40",
                  )}
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
          {active ? <Player id={active} title={book.title} /> : null}
        </>
      )}

      <div className="mt-auto pt-6">
        <a
          href={
            book.folder ??
            `https://drive.google.com/file/d/${book.id}/view`
          }
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 py-2.5 text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          {book.folder ? "View all files" : "Open in Drive"}
          <ArrowUpRight className="size-4" />
        </a>
      </div>
    </article>
  );
}

export function AudioShelf() {
  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        {AUDIOBOOKS.map((book, i) => (
          <Reveal key={book.title} delay={(i % 2) * 80} className="h-full">
            <BookCard book={book} />
          </Reveal>
        ))}
      </div>
      <a
        href={AUDIO_FOLDER}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-1 py-2.5 text-sm font-semibold underline-offset-4 hover:underline"
      >
        Open the audiobooks folder
        <ArrowUpRight className="size-4" />
      </a>
    </>
  );
}
