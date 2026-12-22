// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readdirSync, statSync } from "node:fs";

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Sizes of the videos in public/media, used by src/lib/media.ts to stream them.
const mediaDir = new URL("./public/media/", import.meta.url);
const mediaSizes = Object.fromEntries(
  readdirSync(mediaDir)
    .filter((name) => name.endsWith(".mp4"))
    .map((name) => [name, statSync(new URL(name, mediaDir)).size]),
);

export default defineConfig({
  vite: { define: { __MEDIA_SIZES__: JSON.stringify(mediaSizes) } },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
