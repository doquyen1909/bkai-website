import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Scrolly";
import { PageHero, Section, SectionHead, SectionTitle } from "@/components/site/Blocks";
import { PostCard, ReadMore } from "@/components/site/PostCard";
import { POSTS, localizePost } from "@/data/posts";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/hoat-dong")({
  head: () => ({
    meta: [
      { title: "Hoạt động – Dấu ấn triển khai của BKAI" },
      {
        name: "description",
        content: "Dự án, tư vấn, đào tạo và tin tức từ các hoạt động của BKAI cùng doanh nghiệp sản xuất.",
      },
      { property: "og:title", content: "Hoạt động – Dấu ấn triển khai của BKAI" },
      { property: "og:description", content: "Tin tức và hoạt động mới nhất của BKAI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Activities,
});

function Activities() {
  const { lang, t } = useI18n();
  const localized = POSTS.map((p) => localizePost(p, lang));
  const featured = localized.find((p) => p.featured) ?? localized[0]!;
  const list = localized.filter((p) => !p.featured);

  return (
    <>
      <PageHero
        crumb={t.activities.heroCrumb}
        eyebrow={t.activities.heroEyebrow}
        title={t.activities.heroTitle}
        desc={t.activities.heroDesc}
        image={featured.cover}
      />
      <Section id="noi-bat">
        <Reveal>
          <SectionHead eyebrow={t.activities.featuredEyebrow} title={t.activities.featuredTitle} />
        </Reveal>
        <Reveal variant="zoom">
        <Link
          to="/hoat-dong/$slug"
          params={{ slug: featured.slug }}
          className="group relative isolate flex flex-col overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(6,19,46,0.55)] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_44px_80px_-34px_rgba(6,19,46,0.65)] md:flex-row"
        >
          <div className="relative overflow-hidden md:w-[56%]">
            <img
              src={featured.cover}
              alt={featured.title}
              className="h-[300px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] md:h-[420px]"
            />
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-[linear-gradient(90deg,transparent_60%,rgba(6,19,46,0.55))] md:block"
            />
          </div>
          <div className="relative flex flex-1 flex-col justify-center p-10 text-on-navy md:px-14">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_100%_0%,rgba(31,91,255,0.42),transparent_60%),radial-gradient(70%_60%_at_0%_100%,rgba(31,91,255,0.16),transparent_70%),linear-gradient(180deg,#0e2350_0%,#06132e_100%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:32px_32px]"
            />
            <span
              aria-hidden
              className="absolute bottom-10 left-0 top-10 hidden w-[3px] rounded-r bg-[linear-gradient(180deg,#1f5bff,#7fa6ff)] md:block"
            />
            <p className="text-[13px] text-on-navy-soft">{featured.date}</p>
            <h3 className="mt-4 text-[24px] font-medium leading-[1.35] text-balance">{featured.title}</h3>
            <p className="mt-4 text-[15px] leading-[1.65] text-on-navy-soft">{featured.excerpt}</p>
            <div className="mt-5">
              <ReadMore dark />
            </div>
          </div>
        </Link>
        </Reveal>
      </Section>
      <section className="bg-background pb-20 md:pb-[120px]">
        <div className="container-bk">
          <SectionTitle text={t.activities.listTitle} className="mb-12" />
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 90}>
                <PostCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
