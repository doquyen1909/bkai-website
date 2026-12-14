import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Scrolly";
import { SectionTitle } from "@/components/site/Blocks";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { POSTS, getPost, localizePost } from "@/data/posts";
import { PostCard } from "@/components/site/PostCard";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/hoat-dong_/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} – BKAI` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [],
  }),
  component: Article,
});

function Article() {
  const { lang, t } = useI18n();
  const raw = Route.useLoaderData();
  const p = localizePost(raw, lang);
  const related = POSTS.filter((x) => x.slug !== p.slug)
    .slice(0, 3)
    .map((x) => localizePost(x, lang));

  return (
    <>
      <article className="bg-background py-[72px] pb-24">
        <div className="mx-auto flex max-w-[840px] flex-col gap-6 px-5">
          <nav aria-label="Breadcrumb" className="text-[15px] text-muted-foreground">
            <Link to="/" className="hover:text-foreground">
              {t.common.home}
            </Link>
            <span className="mx-2.5">/</span>
            <Link to="/hoat-dong" className="text-primary hover:underline">
              {t.nav.activities}
            </Link>
            <span className="mx-2.5">/</span>
            <span className="text-foreground">{p.title}</span>
          </nav>
          <p className="text-[13px] text-muted-foreground">
            {t.activities.publishedDate} {p.date}
          </p>
          <h1 className="text-[34px] font-medium leading-[1.14] tracking-[-0.03em] text-balance md:text-[44px]">
            {p.title}
          </h1>
          <Reveal variant="curtain">
            <img src={p.cover} alt={p.title} className="aspect-[16/10] w-full object-cover" />
          </Reveal>
          <p className="text-[19px] font-medium leading-[1.5]">{p.intro}</p>
          {p.body.map((text) => (
            <p key={text} className="text-[16px] leading-[1.7]">
              {text}
            </p>
          ))}
          {p.list && (
            <ul className="flex list-disc flex-col gap-2 pl-6 text-[16px] leading-[1.7]">
              {p.list.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
          <div className={`grid gap-6 ${p.images.length === 2 ? "grid-cols-2" : "grid-cols-2 md:grid-cols-3"}`}>
            {p.images.map((src, i) => (
              <Reveal key={src} variant="curtain" delay={i * 120}>
                <img
                  src={src}
                  alt={`${p.title} – ${t.activities.photoLabel} ${i + 2}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </Reveal>
            ))}
          </div>
          <p className="text-[16px] leading-[1.7]">{p.outro}</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4 text-[15px]">
            <a
              href={p.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary hover:underline"
            >
              {t.activities.viewOnFacebook} <ArrowUpRight size={16} />
            </a>
            <Link to="/hoat-dong" className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <ArrowLeft size={16} /> {t.activities.backToActivities}
            </Link>
          </div>
        </div>
      </article>
      <section className="border-t border-border bg-background py-24">
        <div className="container-bk">
          <SectionTitle text={t.activities.relatedTitle} className="mb-10" />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <PostCard key={r.slug} p={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
