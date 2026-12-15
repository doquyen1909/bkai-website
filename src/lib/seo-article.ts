import { localizePost, type Post } from "@/data/posts";
import type { Locale } from "@/lib/translations";
import { TRANSLATIONS } from "@/lib/translations";
import { articleLd, breadcrumbLd, buildHead } from "@/lib/seo";

export function articleHead(post: Post, lang: Locale) {
  const p = localizePost(post, lang);
  // Meta dùng chữ gốc (không có khoảng trắng không ngắt do keepViPhrases)
  const raw = lang === "en" ? post.en : post;
  const path = `/hoat-dong/${post.slug}`;
  return buildHead({
    lang,
    path,
    title: `${raw.title} – BKAI`,
    description: raw.excerpt,
    image: p.cover,
    type: "article",
    jsonLd: [
      breadcrumbLd(lang, [
        { name: TRANSLATIONS[lang].nav.activities, path: "/hoat-dong" },
        { name: raw.title, path },
      ]),
      articleLd(lang, { slug: post.slug, title: raw.title, excerpt: raw.excerpt, date: post.date, cover: p.cover }),
    ],
  });
}
