import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { driveThumbUrl } from "@/content/studio";
import { cn } from "@/lib/utils";

import { useVideoModal } from "./VideoModal";

/** Click-to-load facade: no iframe until the user clicks. */
export function VideoThumb({
  id,
  title,
  className,
  large,
}: {
  id: string;
  title: string;
  className?: string;
  large?: boolean;
}) {
  const open = useVideoModal();
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // Catch errors that fired before hydration.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <button
      type="button"
      onClick={() => open({ id, title })}
      aria-label={`Play ${title}`}
      className={cn(
        "theme-navy group/thumb relative block aspect-video w-full overflow-hidden rounded-2xl bg-video-gradient text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      {!failed ? (
        <img
          ref={imgRef}
          src={driveThumbUrl(id)}
          alt={`Still from ${title}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover/thumb:scale-105"
        />
      ) : (
        <span className="font-display absolute inset-x-5 bottom-5 text-xl font-extrabold md:text-2xl">
          {title}
        </span>
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
      <span
        className={cn(
          "absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform duration-500 group-hover:scale-110 group-hover/thumb:scale-110",
          large ? "size-20 md:size-24" : "size-14",
        )}
      >
        <Play className={cn("fill-current", large ? "size-8 translate-x-0.5" : "size-5 translate-x-0.5")} />
      </span>
    </button>
  );
}
