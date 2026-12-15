import { createFileRoute } from "@tanstack/react-router";
import { pageHead, servicesLd } from "@/lib/seo";
import { SolutionsPage } from "@/pages/SolutionsPage";

export const Route = createFileRoute("/en/giai-phap")({
  head: () => pageHead("solutions", "en", servicesLd("en")),
  component: SolutionsPage,
});
