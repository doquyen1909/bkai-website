import { createFileRoute } from "@tanstack/react-router";
import { pageHead, servicesLd } from "@/lib/seo";
import { SolutionsPage } from "@/pages/SolutionsPage";

export const Route = createFileRoute("/giai-phap")({
  head: () => pageHead("solutions", "vi", servicesLd("vi")),
  component: SolutionsPage,
});
