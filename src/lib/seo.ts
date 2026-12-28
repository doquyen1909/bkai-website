import type { Locale } from "@/lib/translations";
import { TRANSLATIONS } from "@/lib/translations";

/** Domain production duy nhất dùng cho canonical, hreflang, og:url, sitemap và JSON-LD. */
export const SITE_URL = "https://bkaitech.vn";
/** Ảnh chia sẻ mặc định (1280×720, đã có trong /public). */
export const DEFAULT_OG_IMAGE = "/video/hero-poster.jpg";

/** "/giai-phap" + "en" → "/en/giai-phap"; "/" + "en" → "/en". */
export function localePath(path: string, lang: Locale): string {
  const clean = path === "" ? "/" : path;
  if (lang === "vi") return clean;
  return clean === "/" ? "/en" : `/en${clean}`;
}

/** Bỏ tiền tố /en để lấy đường dẫn gốc (VI). */
export function basePath(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3) || "/";
  return pathname || "/";
}

export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "vi";
}

export const absUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`);

/** Nội dung meta theo Content Audit (mục SEO). */
export type PageKey = "home" | "solutions" | "tech" | "activities" | "contact";

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  solutions: "/giai-phap",
  tech: "/cong-nghe",
  activities: "/hoat-dong",
  contact: "/lien-he",
};

export const PAGE_META: Record<PageKey, Record<Locale, { title: string; description: string }>> = {
  home: {
    vi: {
      title: "BKAI – Xây dựng nền tảng vận hành thông minh",
      description:
        "BKAI phát triển giải pháp công nghệ chuyên biệt trên nền tảng quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất tháo gỡ điểm nghẽn vận hành.",
    },
    en: {
      title: "BKAI – Building the Foundation for Smart Operations",
      description:
        "BKAI develops tailored technology solutions built on standardized processes to help businesses integrate data, address operational bottlenecks and improve efficiency.",
    },
  },
  solutions: {
    vi: {
      title: "Giải pháp cho nhà máy – BKAI",
      description:
        "Bốn nhóm giải pháp: chuẩn hóa quy trình, đào tạo đội ngũ, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất.",
    },
    en: {
      title: "Factory Solutions – BKAI",
      description:
        "Four solution areas for manufacturers: process standardization, workforce training, data digitalization and AI integration.",
    },
  },
  tech: {
    vi: {
      title: "Sản phẩm công nghệ – BKAI",
      description:
        "Thiết bị công nghiệp, nền tảng BKAI-IoT và hệ thống công nghệ chuyên biệt: thiết kế, tích hợp hệ thống tự động hóa, máy móc và thiết bị cho doanh nghiệp.",
    },
    en: {
      title: "Technology Products – BKAI",
      description:
        "Industrial equipment, the BKAI-IoT platform and custom system design: design and integration of automation systems, machinery and equipment for businesses.",
    },
  },
  activities: {
    vi: {
      title: "Hoạt động – Dấu ấn triển khai của BKAI",
      description: "Dự án, tư vấn, đào tạo và tin tức từ các hoạt động của BKAI cùng doanh nghiệp sản xuất.",
    },
    en: {
      title: "News & Activities – BKAI Project Highlights",
      description: TRANSLATIONS.en.activities.heroDesc,
    },
  },
  contact: {
    vi: {
      title: "Liên hệ – Đăng ký khảo sát nhà máy | BKAI",
      description:
        "Đội ngũ BKAI sẽ liên hệ tư vấn và thống nhất lịch khảo sát với Quý doanh nghiệp. Hotline (+84) 777 68 58 79.",
    },
    en: {
      title: "Contact – Request an Assessment | BKAI",
      description:
        "BKAI will contact each business to discuss requirements and arrange an on-site assessment. Hotline (+84) 777 68 58 79.",
    },
  },
};

type HeadMeta = Record<string, string>;
type HeadScript = { type: string; children: string };

/** Dựng head (meta + canonical + hreflang + JSON-LD) cho một trang có bản VI và EN tương đương. */
export function buildHead(opts: {
  lang: Locale;
  path: string; // đường dẫn gốc (VI), ví dụ "/giai-phap"
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: object[];
}) {
  const { lang, path, title, description, image = DEFAULT_OG_IMAGE, type = "website", jsonLd = [] } = opts;
  const url = absUrl(localePath(path, lang));
  const meta: HeadMeta[] = [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: "BKAI" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: absUrl(image) },
    { property: "og:locale", content: lang === "vi" ? "vi_VN" : "en_US" },
    { property: "og:locale:alternate", content: lang === "vi" ? "en_US" : "vi_VN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: absUrl(image) },
  ];
  const links = [
    { rel: "canonical", href: url },
    { rel: "alternate", hrefLang: "vi", href: absUrl(localePath(path, "vi")) },
    { rel: "alternate", hrefLang: "en", href: absUrl(localePath(path, "en")) },
    { rel: "alternate", hrefLang: "x-default", href: absUrl(localePath(path, "vi")) },
  ];
  const scripts: HeadScript[] = [organizationLd(lang), ...jsonLd].map((d) => ({
    type: "application/ld+json",
    children: JSON.stringify(d),
  }));
  return { meta, links, scripts };
}

export function pageHead(key: PageKey, lang: Locale, jsonLd: object[] = []) {
  const m = PAGE_META[key][lang];
  const crumbs = key === "home" ? [] : [breadcrumbLd(lang, [{ name: navName(key, lang), path: PAGE_PATHS[key] }])];
  return buildHead({ lang, path: PAGE_PATHS[key], ...m, jsonLd: [...crumbs, ...jsonLd] });
}

function navName(key: PageKey, lang: Locale): string {
  const n = TRANSLATIONS[lang].nav;
  return { home: TRANSLATIONS[lang].common.home, solutions: n.solutions, tech: n.tech, activities: n.activities, contact: n.contact }[key];
}

/* ---------------- JSON-LD ---------------- */

export const ORG_ID = `${SITE_URL}/#organization`;

/** Chỉ dùng thông tin đang hiển thị trên website (footer, phần Về BKAI). */
export function organizationLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "BKAI",
    legalName: TRANSLATIONS.vi.common.companyFull,
    alternateName: TRANSLATIONS.en.common.companyFull,
    url: SITE_URL,
    logo: `${SITE_URL}/icons/favicon-512.png`,
    email: "contact@bkaitech.vn",
    telephone: "+84777685879",
    foundingDate: "2019",
    address: {
      "@type": "PostalAddress",
      streetAddress: lang === "vi" ? "38/8 Trần Thánh Tông, P. Tân Sơn" : "38/8 Tran Thanh Tong Street, Tan Son Ward",
      addressLocality: lang === "vi" ? "TP. Hồ Chí Minh" : "Ho Chi Minh City",
      addressCountry: "VN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+84777685879",
      email: "contact@bkaitech.vn",
      contactType: "customer service",
      availableLanguage: ["vi", "en"],
    },
    sameAs: [
      "https://www.facebook.com/p/C%C3%B4ng-Ty-C%E1%BB%95-Ph%E1%BA%A7n-Gi%E1%BA%A3i-Ph%C3%A1p-C%C3%B4ng-Ngh%E1%BB%87-BKAI-61587793390754/",
    ],
  };
}

export function websiteLd(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "BKAI",
    inLanguage: lang,
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbLd(lang: Locale, items: { name: string; path: string }[]) {
  const all = [{ name: TRANSLATIONS[lang].common.home, path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(localePath(it.path, lang)),
    })),
  };
}

/** Bốn nhóm giải pháp hiển thị ở /giai-phap (tên và mô tả lấy nguyên văn từ trang). */
export function servicesLd(lang: Locale) {
  const s = TRANSLATIONS[lang].solutions;
  return s.groups.map((g, i) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absUrl(localePath("/giai-phap", lang))}#service-${i + 1}`,
    name: g.t,
    description: g.d,
    serviceType: g.t,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Vietnam" },
    url: absUrl(localePath("/giai-phap", lang)),
    inLanguage: lang,
  }));
}

/** dd/mm/yyyy → yyyy-mm-dd */
export const isoDate = (d: string) => {
  const [dd, mm, yyyy] = d.split("/");
  return `${yyyy}-${mm}-${dd}`;
};

export function articleLd(lang: Locale, a: { slug: string; title: string; excerpt: string; date: string; cover: string }) {
  const url = absUrl(localePath(`/hoat-dong/${a.slug}`, lang));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: a.title,
    description: a.excerpt,
    image: [absUrl(a.cover)],
    datePublished: isoDate(a.date),
    inLanguage: lang,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
