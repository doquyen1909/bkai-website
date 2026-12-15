import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { POSTS } from "@/data/posts";
import { localizeNotFoundHtml, notFoundTitle } from "@/lib/not-found";
import { articleHead } from "@/lib/seo-article";
import { PAGE_META, PAGE_PATHS, type PageKey, localeFromPath, localePath, pageHead } from "@/lib/seo";
import { buildSitemap } from "@/lib/sitemap";
import { routeTree } from "@/routeTree.gen";
import server from "@/server";

const PAGES = Object.keys(PAGE_PATHS) as PageKey[];
const LANGS = ["vi", "en"] as const;
const SITE = "https://bkaitech.vn";

type Head = ReturnType<typeof pageHead>;
const metaContent = (h: Head, key: string) =>
  h.meta?.find((m) => (m as Record<string, string>)["name"] === key || (m as Record<string, string>)["property"] === key) as
    | Record<string, string>
    | undefined;
const links = (h: Head) => (h.links ?? []) as Record<string, string>[];

describe("Định tuyến VI–EN", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  const paths = [
    ...PAGES.flatMap((k) => LANGS.map((l) => localePath(PAGE_PATHS[k], l))),
    ...POSTS.flatMap((p) => LANGS.map((l) => localePath(`/hoat-dong/${p.slug}`, l))),
  ];

  it.each(paths)("%s khớp một route trang (không rơi vào 404)", (path) => {
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("ngôn ngữ lấy từ URL", () => {
    expect(localeFromPath("/")).toBe("vi");
    expect(localeFromPath("/giai-phap")).toBe("vi");
    expect(localeFromPath("/en")).toBe("en");
    expect(localeFromPath("/en/giai-phap")).toBe("en");
    expect(localePath("/", "en")).toBe("/en");
    expect(localePath("/lien-he", "en")).toBe("/en/lien-he");
  });
});

describe("Metadata, canonical và hreflang", () => {
  for (const key of PAGES) {
    for (const lang of LANGS) {
      it(`${key} (${lang})`, () => {
        const h = pageHead(key, lang);
        const self = SITE + (localePath(PAGE_PATHS[key], lang) === "/" ? "/" : localePath(PAGE_PATHS[key], lang));
        const title = (h.meta?.find((m) => "title" in (m as object)) as { title: string }).title;
        expect(title).toBe(PAGE_META[key][lang].title);
        expect(metaContent(h, "description")?.["content"]).toBe(PAGE_META[key][lang].description);
        expect(metaContent(h, "og:url")?.["content"]).toBe(self);
        expect(metaContent(h, "og:image")?.["content"]).toMatch(/^https:\/\/bkaitech\.vn\//);

        const canon = links(h).filter((l) => l["rel"] === "canonical");
        expect(canon).toHaveLength(1);
        expect(canon[0]!["href"]).toBe(self);

        const alt = Object.fromEntries(links(h).filter((l) => l["rel"] === "alternate").map((l) => [l["hrefLang"], l["href"]]));
        const vi = SITE + (PAGE_PATHS[key] === "/" ? "/" : PAGE_PATHS[key]);
        expect(alt).toEqual({ vi, en: SITE + localePath(PAGE_PATHS[key], "en"), "x-default": vi });
      });
    }
  }

  it("tiêu đề VI và EN khác nhau ở mọi trang", () => {
    for (const key of PAGES) expect(PAGE_META[key].vi.title).not.toBe(PAGE_META[key].en.title);
  });

  it.each(POSTS.map((p) => p.slug))("bài viết %s có canonical, hreflang và Article theo ngôn ngữ", (slug) => {
    const post = POSTS.find((p) => p.slug === slug)!;
    for (const lang of LANGS) {
      const h = articleHead(post, lang);
      const canon = links(h).find((l) => l["rel"] === "canonical")!;
      expect(canon["href"]).toBe(SITE + localePath(`/hoat-dong/${slug}`, lang));
      expect(links(h).filter((l) => l["rel"] === "alternate").map((l) => l["hrefLang"]).sort()).toEqual(["en", "vi", "x-default"]);
      const types = (h.scripts ?? []).map((s) => JSON.parse((s as { children: string }).children)["@type"]);
      expect(types).toEqual(expect.arrayContaining(["Organization", "BreadcrumbList", "Article"]));
    }
  });
});

describe("Sitemap", () => {
  const xml = buildSitemap();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  it("có đủ 5 trang + 5 bài × 2 ngôn ngữ, đều trên domain production", () => {
    expect(locs).toHaveLength((PAGES.length + POSTS.length) * 2);
    expect(new Set(locs).size).toBe(locs.length);
    for (const l of locs) expect(l).toMatch(/^https:\/\/bkaitech\.vn(\/|$)/);
  });

  it("mỗi URL khai báo hreflang vi, en, x-default", () => {
    const blocks = xml.split("<url>").slice(1);
    for (const b of blocks) {
      for (const hl of ["vi", "en", "x-default"]) expect(b).toContain(`hreflang="${hl}"`);
    }
  });
});

describe("Worker: noindex, chuyển hướng, sitemap", () => {
  const call = (url: string) => server.fetch(new Request(url), {}, {});

  it("host demo gắn X-Robots-Tag noindex", async () => {
    const res = await call("https://bkai-website-dev.bkaiweb-demo.workers.dev/sitemap.xml");
    expect(res.status).toBe(200);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("host production không kế thừa noindex", async () => {
    const res = await call("https://bkaitech.vn/sitemap.xml");
    expect(res.status).toBe(200);
    expect(res.headers.get("x-robots-tag")).toBeNull();
    expect(res.headers.get("content-type")).toContain("application/xml");
  });

  it("www chuyển 301 về https://bkaitech.vn, giữ path", async () => {
    const res = await call("http://www.bkaitech.vn/giai-phap");
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://bkaitech.vn/giai-phap");
  });

  it("bỏ dấu / cuối URL bằng 301", async () => {
    const res = await call("https://bkaitech.vn/en/");
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://bkaitech.vn/en");
  });
});

describe("Trang 404", () => {
  it("title theo ngôn ngữ", () => {
    expect(notFoundTitle("/khong-co")).toBe("Không tìm thấy trang – BKAI");
    expect(notFoundTitle("/en/not-here")).toBe("Page not found – BKAI");
    expect(localizeNotFoundHtml("<head><title>BKAI – Mặc định</title></head>", "/en/x")).toBe(
      "<head><title>Page not found – BKAI</title></head>",
    );
  });
});
