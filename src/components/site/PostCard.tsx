import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/data/posts";

export function ReadMore({ dark }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[14px] font-medium underline-offset-4 transition-colors group-hover:underline ${
        dark ? "text-on-navy group-hover:text-primary" : "group-hover:text-primary"
      }`}
    >
      Đọc bài viết <ArrowRight size={14} />
    </span>
  );
}

export function PostCard({ p }: { p: Post }) {
  return (
    <Link to="/hoat-dong/$slug" params={{ slug: p.slug }} className="group block">
      <div className="overflow-hidden">
        <img src={p.cover} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <p className="mt-5 text-[13px] text-muted-foreground">{p.date}</p>
      <h3 className="mt-2 text-[19px] font-medium leading-[1.32] text-balance transition-colors group-hover:text-primary">{p.title}</h3>
      <p className="mt-2 text-[15px] leading-[1.65] text-muted-foreground">{p.excerpt}</p>
      <div className="mt-4">
        <ReadMore />
      </div>
    </Link>
  );
}
