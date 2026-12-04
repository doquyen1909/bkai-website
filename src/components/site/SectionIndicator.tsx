import { useEffect, useState } from "react";

export type NavSectionItem = {
  id: string;
  label: string;
  dark?: boolean;
};

/**
 * Thanh điều hướng section nổi bên cạnh phải (tương tự indicator-fixed trên fptsoftware.com).
 * Tự theo dõi section đang hiển thị và đổi màu sáng/tối tương ứng với nền section.
 */
export function SectionIndicator({
  sections,
  ariaLabel = "Điều hướng các mục trên trang",
}: {
  sections: NavSectionItem[];
  ariaLabel?: string;
}) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.15, 0.4, 0.7] },
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const current = sections.find((s) => s.id === activeId);
  const isDarkBg = Boolean(current?.dark);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <aside
      aria-label={ariaLabel}
      className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2.5"
    >
      {sections.map((s) => {
        const active = s.id === activeId;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => jumpTo(s.id)}
            aria-label={s.label}
            aria-current={active ? "true" : undefined}
            className="group pointer-events-auto flex items-center gap-3 py-1 focus:outline-none"
          >
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-all duration-300 ${
                active
                  ? isDarkBg
                    ? "translate-x-0 bg-white/15 text-white opacity-100 backdrop-blur-md"
                    : "translate-x-0 bg-navy/10 text-navy opacity-100 backdrop-blur-md"
                  : isDarkBg
                    ? "translate-x-2 text-white/75 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    : "translate-x-2 text-navy/75 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? isDarkBg
                    ? "h-6 w-2 bg-[#5B8CFF] shadow-[0_0_12px_rgba(91,140,255,0.85)]"
                    : "h-6 w-2 bg-primary shadow-[0_0_10px_rgba(31,91,255,0.45)]"
                  : isDarkBg
                    ? "h-2 w-2 bg-white/35 group-hover:bg-white/80"
                    : "h-2 w-2 bg-navy/25 group-hover:bg-primary/70"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
