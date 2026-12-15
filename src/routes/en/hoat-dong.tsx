import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ActivitiesPage } from "@/pages/ActivitiesPage";

export const Route = createFileRoute("/en/hoat-dong")({
  head: () => pageHead("activities", "en"),
  component: ActivitiesPage,
});
