import { createFileRoute } from "@tanstack/react-router";

import { CraftPage } from "@/components/site/CraftPage";
import { craftHead } from "@/content/crafts";

export const Route = createFileRoute("/motion")({
  head: () => craftHead("motion"),
  component: () => <CraftPage slug="motion" />,
});
