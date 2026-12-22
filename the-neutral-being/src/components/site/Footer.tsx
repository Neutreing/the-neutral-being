import { Monogram, Wordmark } from "@/components/brand/Logos";
import { CONTACT, NAV_LINKS } from "@/content/studio";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="theme-navy border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid items-end gap-12 md:grid-cols-[auto_1fr]">
          <Monogram className="h-24 w-auto md:h-36" />
          <Wordmark className="h-auto w-full max-w-3xl md:justify-self-end" />
        </div>
        <div className="mt-14 flex flex-col gap-8 border-t border-border pt-10 md:flex-row md:items-start md:justify-between">
          <p className="font-display max-w-md text-2xl font-extrabold leading-tight">
            Video. Design. Web. Automation. Publishing. One operator, every discipline.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-block py-2 transition-colors hover:text-foreground md:py-0">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex flex-col gap-2 text-sm text-muted-foreground md:flex-row md:justify-between">
          <p>
            © {year} The Neutral Being. All rights reserved. Also:{" "}
            <a
              href="https://theintercontinentalatelier.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 hover:text-foreground md:py-0"
            >
              The Intercontinental Atelier
            </a>
            {" · "}
            <a
              href="https://theintercontinentalflow.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 hover:text-foreground md:py-0"
            >
              The Intercontinental Flow
            </a>
          </p>
          <p>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 hover:text-foreground md:py-0"
            >
              {CONTACT.instagramHandle}
            </a>
            {" · "}
            <a
              href={CONTACT.studioInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 hover:text-foreground md:py-0"
            >
              {CONTACT.studioInstagramHandle}
            </a>
            {" · "}
            <a
              href={CONTACT.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1.5 hover:text-foreground md:py-0"
            >
              {CONTACT.youtubeLabel}
            </a>
            , Ibadan, Nigeria, Working worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
