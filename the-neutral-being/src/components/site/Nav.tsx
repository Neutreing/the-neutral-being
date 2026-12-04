import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Monogram } from "@/components/brand/Logos";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/content/studio";
import { cn } from "@/lib/utils";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "theme-navy sticky top-0 z-50 border-b transition-all duration-500",
        scrolled || open
          ? "border-border bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-background",
      )}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Monogram className="h-8 w-auto transition-transform duration-500 group-hover:rotate-[8deg]" />
          <span className="font-display text-sm font-extrabold tracking-[0.14em]">
            THE NEUTRAL BEING
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild variant="hero" size="pill" className="hidden sm:inline-flex">
            <a href="#contact">Start a Project</a>
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "grid overflow-hidden transition-all duration-500 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <ul className="flex flex-col gap-1 px-5 pb-6 pt-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display block border-b border-border py-4 text-3xl font-extrabold"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-5">
              <Button asChild variant="hero" size="xl" className="w-full">
                <a href="#contact" onClick={() => setOpen(false)}>
                  Start a Project
                </a>
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
