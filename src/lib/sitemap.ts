import { POSTS } from "@/data/posts";
import { PAGE_PATHS, absUrl, isoDate, localePath } from "@/lib/seo";

/** Sitemap gồm 5 trang chính và các bài viết, mỗi URL khai báo cả bản VI và EN (hreflang). */
export function buildSitemap(): string {
  const entries: { path: string; lastmod?: string }[] = [
    ...Object.values(PAGE_PATHS).map((path) => ({ path })),
    ...POSTS.map((p) => ({ path: `/hoat-dong/${p.slug}`, lastmod: isoDate(p.date) })),
  ];
  const urls = entries.flatMap(({ path, lastmod }) =>
    (["vi", "en"] as const).map((lang) => {
      const alt = (["vi", "en"] as const)
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absUrl(localePath(path, l))}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(localePath(path, "vi"))}"/>`)
        .join("\n");
      return `  <url>\n    <loc>${absUrl(localePath(path, lang))}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}${alt}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
