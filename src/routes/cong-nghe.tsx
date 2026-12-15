import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { TechPage } from "@/pages/TechPage";

export const Route = createFileRoute("/cong-nghe")({
  head: () => pageHead("tech", "vi"),
  component: TechPage,
});
