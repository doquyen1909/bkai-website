import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/pages/ContactPage";

export const Route = createFileRoute("/lien-he")({
  head: () => pageHead("contact", "vi"),
  component: ContactPage,
});
