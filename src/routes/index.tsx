import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { HeroScrollytelling } from "@/components/site/HeroScrollytelling";
import { AboutSections } from "@/components/site/AboutSections";
import { SectionIndicator, type NavSectionItem } from "@/components/site/SectionIndicator";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BKAI – Xây dựng nền tảng vận hành thông minh" },
      {
        name: "description",
        content:
          "BKAI phát triển giải pháp công nghệ chuyên biệt trên nền quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất gỡ điểm nghẽn vận hành.",
      },
      { property: "og:title", content: "BKAI – Xây dựng nền tảng vận hành thông minh" },
      {
        property: "og:description",
        content: "Chuẩn hóa quy trình, số hóa dữ liệu và tích hợp AI cho nhà máy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useI18n();

  const homeSections: NavSectionItem[] = [
    { id: "tong-quan", label: t.homeSections.overview, dark: true },
    { id: "gioi-thieu", label: t.homeSections.about },
    { id: "so-lieu", label: t.homeSections.stats },
    { id: "hanh-trinh", label: t.homeSections.journey },
    { id: "gia-tri", label: t.homeSections.values },
    { id: "tieu-chuan", label: t.homeSections.standards },
    { id: "doi-ngu", label: t.homeSections.team },
    { id: "khach-hang", label: t.homeSections.clients },
  ];

  // Vào thẳng /#anchor (hoặc redirect từ /ve-bkai): cuộn tới section sau khi trang đã dựng xong
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    let tries = 0;
    let timer = 0;
    const jump = () => {
      const el = document.getElementById(id);
      if (el && Math.abs(el.getBoundingClientRect().top - 128) > 8) {
        el.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior });
      }
      if (++tries < 8) timer = window.setTimeout(jump, 150);
    };
    timer = window.setTimeout(jump, 50);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <HeroScrollytelling />
      <AboutSections />
      <SectionIndicator sections={homeSections} ariaLabel={t.homeSections.ariaLabel} />
    </>
  );
}
