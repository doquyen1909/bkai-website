import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPost } from "@/data/posts";
import { articleHead } from "@/lib/seo-article";
import { ArticlePage } from "@/pages/ArticlePage";

export const Route = createFileRoute("/hoat-dong_/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => (loaderData ? articleHead(loaderData, "vi") : {}),
  component: Page,
});

function Page() {
  return <ArticlePage raw={Route.useLoaderData()} />;
}
