// Craft pages. One entry per discipline. `page: true` means /<slug> exists.
// To add a page: set page to true, add its items below, and add a route file in src/routes.

export type CraftSlug = "video" | "motion" | "brand" | "web" | "writing" | "audio";

export type Craft = {
  slug: CraftSlug;
  index: string;
  name: string;
  /** Short line shown on the homepage card */
  short: string;
  /** Page headline */
  headline: string;
  intro: string;
  tools: string[];
  gets: string[];
  page: boolean;
};

export const CRAFTS: Craft[] = [
  {
    slug: "video",
    index: "01",
    name: "Video Editing",
    short: "Commercials, sports, social ads, music videos and long-form YouTube.",
    headline: "Cut to hold attention.",
    intro:
      "Commercials, sports campaigns, social ads and music videos. Cut, graded and delivered in the formats each platform needs.",
    tools: ["Premiere Pro", "After Effects", "CapCut Pro", "Photoshop"],
    gets: [
      "An edit built from your footage and a written brief",
      "Color grading and audio cleanup",
      "Kinetic captions and lower thirds",
      "Final master plus editable source files",
    ],
    page: true,
  },
  {
    slug: "motion",
    index: "02",
    name: "Motion Design",
    short: "Logo reveals, kinetic type, explainers and animated promos.",
    headline: "Brands that move.",
    intro:
      "Logo reveals, glitch titles, morphing transitions and animated ads.",
    tools: ["After Effects", "Premiere Pro", "Photoshop"],
    gets: [
      "Logo reveals and brand identifiers",
      "Glitch titles and broadcast lower thirds",
      "2D explainers and animated promos",
      "Editable source files",
    ],
    page: true,
  },
  {
    slug: "brand",
    index: "03",
    name: "Brand and Graphic Design",
    short: "Logos, identity systems, print, album art and book covers.",
    headline: "Identity with a point of view.",
    intro:
      "Logos, brand identities, business cards, fliers, album art and book covers.",
    tools: ["Illustrator", "Photoshop", "Canva"],
    gets: [
      "Logos and identity systems with a fixed quote",
      "Vector files that scale",
      "Marketing collateral, print and apparel graphics",
      "Editable source files",
    ],
    page: true,
  },
  {
    slug: "web",
    index: "04",
    name: "Web Builds",
    short: "WordPress, Elementor, Squarespace and Wix sites, plus AI automation.",
    headline: "Sites that ship.",
    intro: "WordPress, Elementor, Wix Studio and Squarespace builds, plus n8n automation.",
    tools: ["WordPress", "Elementor", "Wix Studio", "Squarespace", "n8n"],
    gets: [],
    page: false,
  },
  {
    slug: "writing",
    index: "05",
    name: "Books and Ghostwriting",
    short: "Book covers, ghostwritten samples, outlines, editing and KDP formatting.",
    headline: "Words in your voice.",
    intro:
      "Ghostwriting, structural outlines, manuscript editing, KDP formatting and the book covers to go with them.",
    tools: ["Ghostwriting", "KDP", "Photoshop"],
    gets: [
      "A structural outline, quoted as its own fixed-price step",
      "Chapters drafted from your notes and in your voice",
      "Manuscript editing and KDP formatting",
      "A book cover that matches the story",
    ],
    page: true,
  },
  {
    slug: "audio",
    index: "06",
    name: "Audiobooks",
    short: "AI-narrated audiobooks and voiceover, chapter by chapter.",
    headline: "Books you can hear.",
    intro: "Audiobook production and voiceover with AI narration, delivered chapter by chapter.",
    tools: ["ElevenLabs"],
    gets: [
      "AI narration produced with ElevenLabs",
      "Delivery as MP3, chapter by chapter",
      "Voice tests before a full run, including multi-voice casts",
      "Pronunciation guides for names and foreign words",
    ],
    page: true,
  },
];

export const craftBySlug = (slug: CraftSlug) => CRAFTS.find((c) => c.slug === slug)!;

export const craftHead = (slug: CraftSlug) => {
  const c = craftBySlug(slug);
  const title = `${c.name} | The Neutral Being`;
  const description = `${c.intro} By Precious John Oloye, The Neutral Being, Ibadan, Nigeria. Clients worldwide.`;
  const url = `https://theneutralbeing.com/${slug}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      {
        property: "og:image",
        content: "https://theneutralbeing.com/portrait.jpg",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
};

export type FolderItem = {
  title: string;
  label: string;
  href: string;
  /** Optional Drive image id shown as a preview on the card */
  thumb?: string;
};

const F = (id: string) => `https://drive.google.com/drive/folders/${id}`;

export const MOTION_FOLDERS: FolderItem[] = [
  { title: "Betty's Haven", label: "Logo animation", href: F("1i1rU_SpvDlm2FT8B3OnjsCxP2itaG9Rm") },
  { title: "Nexa Root", label: "Ad motion graphic", href: F("1accQwnRtVdLNL0SLk28s8JBCD2d_PeaM") },
  { title: "Glitch Text", label: "Title animation", href: F("1LlND6fdaD3AEEn-RIgKj0Mhoj3ISn-Ks") },
  { title: "Morphing", label: "Shape and logo morphs", href: F("1StuLG9SyDbkNQajmFsn8xXdtyvHOKR5D") },
  { title: "Blur Out", label: "Transition animation", href: F("1_eSdXati8IF2AToLd4Spj75jc7OSfHvb") },
  { title: "Website Animation", label: "Web motion", href: F("1FzhA5L5WzrEEfwUp-L3Iy5jj7izo7IiG") },
  { title: "Animated Fliers", label: "Moving print", href: F("1JVIGW4pWoUo0QHpDdYBZVrbrlR6oA6_X") },
  { title: "All Things Motion", label: "Motion graphics archive", href: F("1vHJadwelnRb4Hq0hiBVfZp3rCMlM3V-5") },
];

export const BRAND_FOLDERS: FolderItem[] = [
  { title: "Anantha", label: "Brand identity", href: F("1ZHJYJy73StRgspL5XXY_gPNUVeEKydVZ"), thumb: "1BoFeQQVchBeyEGiwZwJspvk-bHUtGlK-" },
  { title: "Amini", label: "Brand identity", href: F("1Zq3Ez2efXKZYnfdKB6cX3AhC6vBddQyK"), thumb: "1oJ2_i5FOGeNBi6r-MBjB6lyC9-oT1wps" },
  { title: "Zentribe", label: "Brand identity", href: F("1wDQyO71UrYo_HBXA9bgCZnKRQCYbKtUA"), thumb: "1d9xt_ByQQrxKpFUazFyquu1lmhdKnw4M" },
  { title: "Soff", label: "Brand identity", href: F("1vQJ_jiIsDbUnA49rFHvsFyT5ZqBciATF"), thumb: "1E-X677Rmi-E9pyex2EG7x-LXy1HZATH-" },
  { title: "Chrisdan", label: "Brand identity", href: F("118Nabr51sqWcbQEQj0uEgRsrU2CVtn2W"), thumb: "1x_8w-6-MoLLhWR7EhCMnMIOeI_z5IWTE" },
  { title: "LPM Autos", label: "Brand identity", href: F("1vsY1dsIx8X7JM9kQjWtKii9bwLcdQcQQ"), thumb: "1JQK_DdOdD8HgmzXu2w81tLDom8v73azC" },
  { title: "Team Vanguard", label: "Logo design", href: F("1kz2hqAHGXvVwhvAfD4Od5iLRL0LhVscL"), thumb: "1Xqb-C9E_9qbP0-OZdRmyhwOIH9ZXhv2-" },
  { title: "Raining Roses", label: "Logo design", href: F("17WXSja-0zXdG3FUeGNGgKMV7yCcIDCMF"), thumb: "19wYy0P4PcBv9nuS6EfYaVje6TSrA-4sl" },
  { title: "Arena Scents", label: "Logo design", href: F("16sLYpMozk6pwSYLhsYpaSTAohuJy3xlX"), thumb: "1oGH2CGqa2uYSl8s6MqEG_tt4_dgkcB93" },
  { title: "Arise", label: "Logo design", href: F("1twG4OZ2nMcGsDbpW1oA5kbt2KrGqoDfr"), thumb: "1zMgGszFUVfTBjsPojlGCpOCMuYSBoztH" },
  { title: "Album Art", label: "Cover design", href: F("1i-rwP2SOH1emXfav649N5Lmar4ZgtO_e") },
  { title: "Book Covers and Print", label: "Covers and printables", href: F("1e5ZIOdqNLkyZvoUx7xHBsUQwb7PnFtVB"), thumb: "1SGolZ0Or5qoJHPr7ixVwudPVbxvekJWH" },
  { title: "Business Cards", label: "Print", href: F("13F8bTcMQ0dTnxtYLjBN4mRluOPIWcRo1"), thumb: "1bFtjCROkQq6ArP88N7c9hBhAPC7W6G5a" },
  { title: "Fliers", label: "Print", href: F("1LmK2qJBVitd4sRkGgTsEH_0s9vRalqTX"), thumb: "1FXsDH1kVC9uvlydOHel9aB6zttPPxgZA" },
  { title: "Stickers", label: "Illustration", href: F("1vjp05zgOmYCtl7S6s0O72Amnev0X0Ae3"), thumb: "19_Oc7oDb_AHSyBELgHB5xSW3xcGpBLE7" },
  { title: "Mockups", label: "Presentation", href: F("1EtQcDCibugVHxb8Mrqd3QNSQA-8RfL0U"), thumb: "1hzHjDMbVe7LC60Y4jtSoo0s2x-zrkxmS" },
];

/** Video ids (from VIDEOS in studio.ts) shown on the motion page */
export const MOTION_VIDEO_IDS = [
  "1HXz4Ie2P9vGQsALB22Wh4nIHig0SlRwK",
  "1jgPMp_ULH_znIdmm0ZgEpUM_AodjA0yE",
  "1O-IVviroudhdXR5C0ZHJK6GEO04LWP1B",
];
