import { responsiveImg } from "@/lib/responsive-image";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Scrolly";
import { SectionTitle } from "@/components/site/Blocks";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import type { ReactNode } from "react";
import { POSTS, localizePost, type Post } from "@/data/posts";
import { PostCard } from "@/components/site/PostCard";
import { useI18n } from "@/lib/i18n";


/** Khoảng 220 từ mỗi phút, tối thiểu 1 phút. */
function readingMinutes(parts: string[]): number {
  const words = parts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Ảnh trong bài: rộng bằng cột chữ, ảnh dọc được cắt giữa để không quá cao. */
function Figure({ src, alt }: { src: string; alt: string }) {
  return (
    <Reveal variant="curtain">
      <img
        {...responsiveImg(src, "(min-width: 768px) 720px, 100vw")}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full object-cover md:aspect-[3/2]"
      />
    </Reveal>
  );
}

export function ArticlePage({ raw }: { raw: Post }) {
  const { lang, t, lp } = useI18n();
  const p = localizePost(raw, lang);
  const related = POSTS.filter((x) => x.slug !== p.slug)
    .slice(0, 3)
    .map((x) => localizePost(x, lang));
  const minutes = readingMinutes([p.intro, ...p.body, ...(p.list ?? []), p.outro]);

  // Nội dung chia thành khối; ảnh xen giữa các khối như bài báo, ảnh dư xếp cuối bài.
  const parts: ReactNode[] = [
    ...p.body.map((text) => (
      <p key={text} className="text-[17px] leading-[1.75] text-pretty">
        {text}
      </p>
    )),
    ...(p.list
      ? [
          <ul key="list" className="flex flex-col gap-3 bg-secondary px-6 py-6 text-[16px] leading-[1.65] md:px-8 md:py-7">
            {p.list.map((x) => (
              <li key={x} className="relative pl-5 text-pretty">
                <span className="absolute left-0 top-[0.68em] size-[6px] rounded-full bg-primary" aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>,
        ]
      : []),
    <p key="outro" className="text-[17px] leading-[1.75] text-pretty">
      {p.outro}
    </p>,
  ];
  const inline = Math.min(p.images.length, parts.length);
  const blocks = parts.flatMap((node, i) =>
    i < inline
      ? [node, <Figure key={p.images[i]} src={p.images[i]!} alt={`${p.title} – ${t.activities.photoLabel} ${i + 2}`} />]
      : [node],
  );
  const rest = p.images.slice(inline);

  return (
    <>
      <article className="bg-background pt-10 pb-24 md:pt-14">
        <div className="mx-auto max-w-[1040px] md:px-5 lg:px-0">
          <nav aria-label="Breadcrumb" className="px-5 text-[15px] text-muted-foreground md:px-0">
            <Link to={lp("/")} className="hover:text-foreground">
              {t.common.home}
            </Link>
            <span className="mx-2.5">/</span>
            <Link to={lp("/hoat-dong")} className="text-primary hover:underline">
              {t.nav.activities}
            </Link>
            <span className="mx-2.5">/</span>
            <span className="text-foreground">{p.title}</span>
          </nav>
          <Reveal variant="curtain" className="mt-6 md:mt-8">
            <img
              {...responsiveImg(p.cover, "(min-width: 1080px) 1040px, 100vw")}
              alt={p.title}
              className="aspect-[4/3] w-full object-cover md:aspect-[16/8]"
            />
          </Reveal>
          {/* Dải tiêu đề: tiêu đề, ngày đăng, thời gian đọc và đoạn mở đầu trên nền navy */}
          <header className="bg-navy px-5 py-9 text-on-navy md:px-12 md:py-12">
            <h1 className="max-w-[820px] text-[30px] font-medium leading-[1.16] tracking-[-0.025em] text-balance md:text-[40px]">
              {p.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-on-navy-soft">
              <span>
                {t.activities.publishedDate} {p.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} aria-hidden="true" />
                {t.activities.readingTime.replace("{n}", String(minutes))}
              </span>
            </div>
            <p className="mt-7 max-w-[760px] border-t border-white/15 pt-7 text-[18px] leading-[1.6] text-pretty md:text-[19px]">
              {p.intro}
            </p>
          </header>
        </div>
        <div className="mx-auto mt-12 flex max-w-[720px] flex-col gap-7 px-5 md:mt-16 md:px-0">
          {blocks}
          {rest.length > 0 && (
            <div className={`grid gap-4 ${rest.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {rest.map((src, i) => (
                <Figure key={src} src={src} alt={`${p.title} – ${t.activities.photoLabel} ${inline + i + 2}`} />
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-7 text-[15px]">
            <a
              href={p.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary hover:underline"
            >
              {t.activities.viewOnFacebook} <ArrowUpRight size={16} />
            </a>
            <Link to={lp("/hoat-dong")} className="inline-flex items-center gap-1.5 text-primary hover:underline">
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
