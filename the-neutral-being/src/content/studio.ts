// Studio content. Copy rule: short, confident, no em-dashes.

export const CONTACT = {
  phoneDisplay: "+234 814 226 7319",
  phoneE164: "+2348142267319",
  whatsappNumber: "2348142267319",
  primaryEmail: "hello@theneutralbeing.com",
  emails: ["hello@theneutralbeing.com"],
  instagramHandle: "@johnn_is_a_videoeditor",
  instagramUrl: "https://www.instagram.com/johnn_is_a_videoeditor/",
  studioInstagramHandle: "@neutreing",
  studioInstagramUrl: "https://www.instagram.com/neutreing/",
  youtubeUrl: "https://www.youtube.com/@theneutralbeingneutreingno8135",
  youtubeLabel: "YouTube",
  archiveUrl: "https://drive.google.com/drive/folders/1V7UYSVoHJrygdEvzIdA_4QSb_ph2FJSG",
} as const;

// Showreel under the homepage hero. Files live in public/media; /watch/ streams them so they play
// on iPhones too (see src/lib/media.ts). To swap the reel, replace the files and keep the names.
export const REEL = {
  title: "The Neutral Being studio showreel",
  intro: "One minute of video, motion, brand, web and books.",
  src: "/watch/studio-reel.mp4",
  preview: "/watch/reel-preview.mp4",
  poster: "/media/reel-cover.jpg",
} as const;

// Animation section on the homepage. The cover image links to this YouTube video.
export const ANIMATION = {
  youtubeId: "PvgmVWS5Cto",
  intro: "2D cartoon work, alongside the motion design. Click to watch this one on YouTube.",
} as const;

// Christmas mode: shows from the start date through the end date (visitor local time), then switches itself off.
export const CHRISTMAS = {
  start: { year: 2026, month: 12, day: 18 },
  end: { year: 2026, month: 12, day: 28 },
} as const;

export const NAV_LINKS = [
  { label: "Crafts", href: "/#crafts" },
  { label: "Work", href: "/#work" },
  { label: "Hire", href: "/#hire" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const STATS = [
  { value: "10+", label: "Years Freelancing" },
  { value: "100+", label: "Jobs Completed" },
  { value: "30+", label: "Websites Shipped" },
  { value: "24-48h", label: "Typical Turnaround" },
] as const;

export const MARQUEE = [
  "Video Editing",
  "Motion Design",
  "Brand Identity",
  "WordPress",
  "AI Automation",
  "Ghostwriting",
  "Audiobooks",
  "Localization",
] as const;

export type Project = {
  title: string;
  role: string;
  dates?: string;
  description: string;
  tags: string[];
  href: string;
  linkLabel?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "22BET",
    role: "Video Editor and Graphic Designer",
    dates: "Apr 2023 to Nov 2024",
    description:
      "Sports highlight montages, campaign ads and viral social memes for a global betting brand.",
    tags: ["Sports", "Campaign Ads", "Social"],
    href: "https://drive.google.com/drive/folders/1-Q86ysr_PBuKWwEEP3ySHSF8PGEeypl8",
  },
  {
    title: "GuessWhot Studios",
    role: "Video Editor and Content Creator",
    dates: "Nov 2022 to Apr 2023",
    description: "Commercial campaigns, corporate presentations, event video and social reels.",
    tags: ["Commercial", "Corporate", "Reels"],
    href: "https://drive.google.com/drive/folders/1TMva4IBD5POI3jhh3FFg9eTqDagrjSAC",
  },
  {
    title: "Land, Property and More",
    role: "Video Editor and Content Designer",
    dates: "Jun 2024 to Nov 2024",
    description:
      "Luxury property walkthrough reels, carousels and social fliers for a real estate brand.",
    tags: ["Real Estate", "Reels", "Carousels"],
    href: "https://drive.google.com/drive/folders/1V7UYSVoHJrygdEvzIdA_4QSb_ph2FJSG",
  },
  {
    title: "Upwork “Top Ten” Series",
    role: "Lead Video Editor",
    dates: "2023 to 2024",
    description: "Faceless YouTube and TikTok historical and cultural documentary listicles.",
    tags: ["YouTube", "TikTok", "Documentary"],
    href: "https://drive.google.com/drive/folders/1Zc3myGwk6tn6UrZZV9_9CrkLh75epzAq",
  },
  {
    title: "4VAGE Film Company",
    role: "Motion Designer",
    description:
      "2D lion head logo reveal, brand identifiers, glitch titles and broadcast lower thirds.",
    tags: ["Logo Reveal", "2D Motion", "Broadcast"],
    href: "https://drive.google.com/drive/folders/1tHZYcV_141JQ1o60JPqH7_7QZ32vbMxi",
  },
  {
    title: "Music Videos and UGC Promos",
    role: "Video Editor and Colorist",
    description: "Beat-synced anime visualizers for Henjoe and lyric animations for Junes24th.",
    tags: ["Music Video", "Color Grade", "Lyric Motion"],
    href: "https://drive.google.com/drive/folders/1V7UYSVoHJrygdEvzIdA_4QSb_ph2FJSG",
  },
  {
    title: "After Dark Ministries",
    role: "Web App Developer",
    dates: "Nov 2022 to Feb 2023",
    description: "A live NGO web application built in Bubble.io.",
    tags: ["Web App", "Bubble.io", "NGO"],
    href: "https://www.afterdarkministries.com/",
    linkLabel: "Visit live site",
  },
];

export type Capability = {
  title: string;
  description: string;
  tools: string[];
};

export const CAPABILITIES: Capability[] = [
  {
    title: "Video and Motion",
    description:
      "YouTube editing, Reels and Shorts, kinetic captions, color grading, audio cleanup, lower thirds, 2D explainers and logo reveals.",
    tools: ["Premiere Pro", "After Effects", "CapCut Pro", "Photoshop"],
  },
  {
    title: "Brand and Graphic Design",
    description:
      "Identity systems, pitch decks, vector tracing, print-on-demand and apparel graphics, marketing collateral.",
    tools: ["Illustrator", "Photoshop", "Canva"],
  },
  {
    title: "Web and AI Automation",
    description:
      "WordPress and Elementor builds with custom CSS, n8n workflows, AI agents, Zoho CRM and Books automation, API integrations.",
    tools: ["WordPress", "Elementor", "Wix Studio", "Squarespace", "Bubble.io", "n8n", "Zoho"],
  },
  {
    title: "Publishing and Audio",
    description:
      "Ghostwriting, structural outlines, manuscript editing, book covers, KDP formatting, audiobook production with AI narration.",
    tools: ["Ghostwriting", "KDP", "ElevenLabs"],
  },
  {
    title: "Languages and Localization",
    description:
      "Native English with French C1, German B2, Japanese B2. Subtitling, video game localization, DTP.",
    tools: ["English", "French", "German", "Japanese"],
  },
];

export type Desk = {
  platform: string;
  title: string;
  blurb: string;
  href: string;
  short: string;
};

export const DESKS: Desk[] = [
  {
    platform: "Upwork",
    title: "Full studio desk",
    blurb: "Every service. Fixed price per project.",
    href: "https://www.upwork.com/freelancers/~01d47a2e6cc02017c5?mp_source=share",
    short: "Up",
  },
  {
    platform: "Fiverr",
    title: "Ghostwriting and Audiobooks",
    blurb: "Manuscripts, outlines and narrated audio.",
    href: "https://www.fiverr.com/s/RVrWPq8",
    short: "Fv",
  },
  {
    platform: "Fiverr",
    title: "Video Editing",
    blurb: "YouTube, Reels, Shorts and ads.",
    href: "https://www.fiverr.com/s/ae74Xgg",
    short: "Fv",
  },
  {
    platform: "LinkedIn",
    title: "Precious Oloye",
    blurb: "Career history and recommendations.",
    href: "https://www.linkedin.com/in/precious-oloye-76643b19a",
    short: "In",
  },
  {
    platform: "Instagram",
    title: "@johnn_is_a_videoeditor",
    blurb: "Fresh cuts and behind the scenes.",
    href: "https://www.instagram.com/johnn_is_a_videoeditor/",
    short: "Ig",
  },
  {
    platform: "Instagram",
    title: "@neutreing",
    blurb: "The studio feed.",
    href: "https://www.instagram.com/neutreing/",
    short: "Ig",
  },
];

export const LANGUAGES = [
  { name: "English", level: "Native" },
  { name: "French", level: "C1" },
  { name: "German", level: "B2" },
  { name: "Japanese", level: "B2" },
] as const;

export const STUDIO_STEPS = [
  { title: "Brief first", text: "Every job starts with a written brief and a fixed quote." },
  { title: "Milestones", text: "Work ships in stages with a preview to approve at each one." },
  { title: "Source files", text: "You own the final masters and the editable source files." },
  { title: "Direct line", text: "You talk to the person doing the work. No account managers." },
] as const;

export const SERVICE_OPTIONS = [
  "Video Editing",
  "Motion Design",
  "Brand Identity",
  "Web Build",
  "AI Automation",
  "Ghostwriting",
  "Audiobook Production",
  "Localization",
  "Something else",
] as const;

export const BUDGET_OPTIONS = [
  "Under $250",
  "$250 to $750",
  "$750 to $2,000",
  "$2,000 to $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

export type VideoFilter = "Commercial" | "Sports" | "Social" | "Motion" | "Music" | "Gaming";

export const VIDEO_FILTERS = ["All", "Commercial", "Sports", "Social", "Motion", "Music", "Gaming"] as const;

export type Video = {
  id: string;
  title: string;
  role: string;
  filter: VideoFilter;
  tags: string[];
  /** Drive folder with the full files for this project */
  filesHref: string;
  /** Own preview image in public/media/thumbs. Without one, the Drive thumbnail is used. */
  thumb?: string;
  featured?: boolean;
};

const F = (id: string) => `https://drive.google.com/drive/folders/${id}`;

// Edit labels here. Order is display order; the featured video leads.
// Each "filesHref" is the real Drive folder the video lives in.
export const VIDEOS: Video[] = [
  {
    id: "1DmTYlaN-sTJF_8DwULkd9cf7o56m0kJO",
    title: "BMA",
    role: "Video Editor",
    filter: "Commercial",
    tags: ["Commercial", "Social Ad"],
    filesHref: F("1pKULGR3xvn7xbS4hqqSdPLTMffmKZtVN"),
    featured: true,
  },
  {
    id: "15amYB_Nwik32oRUKUNU3hQmjFrNRVpE2",
    title: "22BET Full Unveiling",
    role: "Video Editor and Graphic Designer",
    filter: "Sports",
    tags: ["Sports", "Campaign"],
    filesHref: F("1-Q86ysr_PBuKWwEEP3ySHSF8PGEeypl8"),
  },
  { id: "1do9_1GQACOwWEJCuFr4aTnIdCwX4EY43", title: "Drift Cold Brew", role: "AI Video Creator and Editor", filter: "Commercial", tags: ["AI Ad", "Higgsfield", "ElevenLabs"], filesHref: F("1jpk3_UZsdKDNnyA64qKNbX7U1FbCriEX"), thumb: "/media/thumbs/drift-cold-brew.jpg" },
  { id: "10dr040-Dungq6REUfDaJ3iQtYF7G-lsX", title: "Commercial Spot", role: "Video Editor", filter: "Commercial", tags: ["Commercial", "Social Ad"], filesHref: F("1pKULGR3xvn7xbS4hqqSdPLTMffmKZtVN"), thumb: "/media/thumbs/commercial-spot.jpg" },
  { id: "1d5QDW1bQ0yCQo-brVrSWqKoSyyoUGzXj", title: "30s Commercial", role: "Video Editor", filter: "Commercial", tags: ["Commercial", "30s", "Social Ad"], filesHref: F("1pKULGR3xvn7xbS4hqqSdPLTMffmKZtVN") },
  { id: "1A4jwBisCO6-TV48pHeTf_EU9uqru068D", title: "Stella", role: "Video Editor", filter: "Social", tags: ["Social", "Ad"], filesHref: F("1pKULGR3xvn7xbS4hqqSdPLTMffmKZtVN"), thumb: "/media/thumbs/stella.jpg" },
  { id: "1HXz4Ie2P9vGQsALB22Wh4nIHig0SlRwK", title: "Nestment", role: "Motion Designer", filter: "Motion", tags: ["Motion", "Graphics"], filesHref: F("1v7fPqNlR7vCqmqH1aO1tIXNuZ0VMFjiI"), thumb: "/media/thumbs/nestment.jpg" },
  { id: "1jgPMp_ULH_znIdmm0ZgEpUM_AodjA0yE", title: "AllThings", role: "Motion Designer", filter: "Motion", tags: ["Motion", "Graphics"], filesHref: F("1vHJadwelnRb4Hq0hiBVfZp3rCMlM3V-5"), thumb: "/media/thumbs/allthings.jpg" },
  { id: "1O-IVviroudhdXR5C0ZHJK6GEO04LWP1B", title: "Fear Visuals", role: "Video Editor and Motion Designer", filter: "Music", tags: ["Lyric Video", "Motion"], filesHref: F("1XSy0HYH94LYfb19XMgmracBfWW8O7T91"), thumb: "/media/thumbs/fear-visuals.jpg" },
  { id: "1RYyj9R7qlOyF6FUS-djEEzKAcaC3SFkS", title: "Time Is Money", role: "Video Editor", filter: "Music", tags: ["Music Video"], filesHref: F("1c3uHsetOeVx508JpYR38xOJXxgYiwIM-") },
  { id: "1utnSPJrIzdZlaxoZvyKcq4EWd8XLp7IT", title: "Video Game Edit", role: "Video Editor", filter: "Gaming", tags: ["Gaming", "Final Cut"], filesHref: F("1yqdlrghOTFFcXZmUCQZDZkDG3tGgj0g-") },
  { id: "1GxIsx6zceTONxWYNc5Vy0wwkkM5_PCal", title: "UGC Promo", role: "Video Editor", filter: "Social", tags: ["UGC", "Social"], filesHref: F("1S4VEzsHJwG7TLS5krlR45aaO4Pnnsx9g"), thumb: "/media/thumbs/ugc-promo.jpg" },
];

export const drivePreviewUrl = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
export const driveThumbUrl = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
/** Preview image for a video: its own thumb if it has one, otherwise the Drive thumbnail. */
export const videoThumbUrl = (id: string) =>
  VIDEOS.find((v) => v.id === id)?.thumb ?? driveThumbUrl(id);
