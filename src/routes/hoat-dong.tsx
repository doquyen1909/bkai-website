import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ActivitiesPage } from "@/pages/ActivitiesPage";

export const Route = createFileRoute("/hoat-dong")({
  head: () => pageHead("activities", "vi"),
  component: ActivitiesPage,
});
