import { useEffect, useRef, useState } from "react";

import { Monogram } from "@/components/brand/Logos";
import { cn } from "@/lib/utils";

export function Portrait({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // Catch errors that fired before hydration.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-foreground bg-card", className)}>
      {failed ? (
        <div className="flex size-full items-center justify-center p-10">
          <Monogram className="h-2/3 w-auto" />
        </div>
      ) : (
        <img
          ref={imgRef}
          src="/portrait.jpg"
          alt="Precious John Oloye in a light blue Nigerian outfit and tan cap, standing in front of a grey car"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}
    </div>
  );
}
