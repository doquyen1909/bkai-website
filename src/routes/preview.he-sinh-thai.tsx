import { createFileRoute } from "@tanstack/react-router";
import { EcosystemInfographic } from "@/components/site/EcosystemInfographic";

/** Trang xem trước độc lập (chưa duyệt): infographic "Hệ sinh thái giải pháp BKAI" bản VI và EN.
 *  Không nằm trong menu hay sitemap, chặn index. Xóa route này sau khi thiết kế được duyệt và đưa vào /giai-phap. */
export const Route = createFileRoute("/preview/he-sinh-thai")({
  head: () => ({
    meta: [
      { title: "Preview – Hệ sinh thái giải pháp BKAI" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EcosystemPreview,
});

function EcosystemPreview() {
  return (
    <div className="bg-navy-deep py-14 text-on-navy md:py-20">
      <div className="container-bk space-y-16 md:space-y-24">
        {(["vi", "en"] as const).map((lang) => (
          <section key={lang} lang={lang}>
            <p className="mb-4 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              Preview · {lang.toUpperCase()}
            </p>
            <EcosystemInfographic lang={lang} />
          </section>
        ))}
      </div>
    </div>
  );
}
