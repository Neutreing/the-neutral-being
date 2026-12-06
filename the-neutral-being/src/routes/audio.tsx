import { createFileRoute } from "@tanstack/react-router";

import { CraftPage } from "@/components/site/CraftPage";
import { craftHead } from "@/content/crafts";

export const Route = createFileRoute("/audio")({
  head: () => craftHead("audio"),
  component: () => <CraftPage slug="audio" />,
});
