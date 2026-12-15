import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { HomePage } from "@/pages/HomePage";

export const Route = createFileRoute("/")({
  head: () => pageHead("home", "vi"),
  component: HomePage,
});
