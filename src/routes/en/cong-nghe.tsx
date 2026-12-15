import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { TechPage } from "@/pages/TechPage";

export const Route = createFileRoute("/en/cong-nghe")({
  head: () => pageHead("tech", "en"),
  component: TechPage,
});
