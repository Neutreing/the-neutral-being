import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

import { drivePreviewUrl } from "@/content/studio";

type Open = (video: { id: string; title: string }) => void;
const Ctx = createContext<Open>(() => {});
export const useVideoModal = () => useContext(Ctx);

export function VideoModalProvider({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<{ id: string; title: string } | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const open = useCallback<Open>((v) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setVideo(v);
  }, []);
  const close = useCallback(() => setVideo(null), []);

  useEffect(() => {
    if (!video) return;
    const node = dialogRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    node?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !node) return;
      const items = Array.from(
        node.querySelectorAll<HTMLElement>('button, a[href], iframe, [tabindex]:not([tabindex="-1"])'),
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus();
    };
  }, [video, close]);

  return (
    <Ctx.Provider value={open}>
      {children}
      {video ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          className="theme-navy fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-3 backdrop-blur-md sm:p-8"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="w-full max-w-6xl">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-display truncate text-lg font-extrabold">{video.title}</p>
              <button
                type="button"
                data-autofocus
                onClick={close}
                aria-label="Close video"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
              <iframe
                src={drivePreviewUrl(video.id)}
                title={video.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            </div>
          </div>
        </div>
      ) : null}
    </Ctx.Provider>
  );
}
