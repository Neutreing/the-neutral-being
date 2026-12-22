import { createFileRoute } from "@tanstack/react-router";

import { Animation } from "@/components/site/Animation";
import { About } from "@/components/site/About";
import { Brands } from "@/components/site/Brands";
import { Capabilities } from "@/components/site/Capabilities";
import { Contact } from "@/components/site/Contact";
import { CraftsGrid } from "@/components/site/CraftsGrid";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Hire } from "@/components/site/Hire";
import { Marquee } from "@/components/site/Marquee";
import { Nav } from "@/components/site/Nav";
import { Process } from "@/components/site/Process";
import { Reel } from "@/components/site/Reel";
import { VideoModalProvider } from "@/components/site/VideoModal";
import { Work } from "@/components/site/Work";

const TITLE = "The Neutral Being | Studio of Precious John Oloye";
const DESCRIPTION =
  "One creative. Every discipline. Video editing, motion design, brand identity, web builds, AI automation, ghostwriting and audiobooks from Ibadan, Nigeria for clients worldwide.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://theneutralbeing.com/portrait.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:image", content: "https://theneutralbeing.com/portrait.jpg" },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <VideoModalProvider>
      <Nav />
      <main>
        <Hero />
        <Reel />
        <Marquee />
        <CraftsGrid />
        <Work />
        <Animation />
        <Capabilities />
        <Process />
        <Hire />
        <Brands />
        <About />
        <Contact />
      </main>
      <Footer />
    </VideoModalProvider>
  );
}
