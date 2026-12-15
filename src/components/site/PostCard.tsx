import { responsiveImg } from "@/lib/responsive-image";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Scrolly";
import { ArrowRight } from "lucide-react";
import type { LocalizedPost } from "@/data/posts";
import { useI18n } from "@/lib/i18n";

export function ReadMore({ dark }: { dark?: boolean }) {
  const { t, lp } = useI18n();
  return (
    <span
      className={`inline-flex items-center gap-2 text-[14px] font-medium underline-offset-4 transition-colors group-hover:underline ${
        dark ? "text-on-navy group-hover:text-primary" : "group-hover:text-primary"
      }`}
    >
      {t.common.readMore} <ArrowRight size={14} />
    </span>
  );
}

export function PostCard({ p }: { p: LocalizedPost }) {
  const { lp } = useI18n();
  return (
    <Link to={lp("/hoat-dong/$slug")} params={{ slug: p.slug }} className="group block">
      <Reveal variant="curtain">
        <img
          {...responsiveImg(p.cover, "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")}
          alt={p.title}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover group-hover:scale-105"
        />
      </Reveal>
      <p className="mt-5 text-[13px] text-muted-foreground">{p.date}</p>
      <h3 className="mt-2 text-[19px] font-medium leading-[1.32] text-balance transition-colors group-hover:text-primary">
        {p.title}
      </h3>
      <p className="mt-2 text-[15px] leading-[1.65] text-muted-foreground">{p.excerpt}</p>
      <div className="mt-4">
        <ReadMore />
      </div>
    </Link>
  );
}
