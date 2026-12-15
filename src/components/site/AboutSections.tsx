import { responsiveImg } from "@/lib/responsive-image";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Lock, Gauge, Briefcase, Cpu } from "lucide-react";
import { Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Scrolly";
import { SplitText } from "@/components/site/SplitText";
import { useI18n } from "@/lib/i18n";
import team from "@/assets/team.webp";
import training from "@/assets/training.webp";
import fdi from "@/assets/milestone-2026-nawa.webp";
import restructure from "@/assets/milestone-2025-restructure.webp";
import nawa from "@/assets/clients/client-nawa.webp";
import daeha from "@/assets/clients/client-daeha-cable.webp";
import nhatthong from "@/assets/clients/client-nhat-thong.webp";
import luxta from "@/assets/clients/client-nam-do-luxta.webp";
import ttb from "@/assets/clients/client-thien-thanh-binh.webp";
import vsm from "@/assets/clients/client-vsm.webp";
import nguyenphuc from "@/assets/clients/client-nguyen-phuc.webp";
import ontops from "@/assets/clients/client-ontops.webp";
import khatra from "@/assets/clients/client-khatra.svg";
import danggia from "@/assets/clients/client-dang-gia.svg";
import sunleaf from "@/assets/clients/client-sun-leaf.webp";
import camlam from "@/assets/clients/client-camlamonline.webp";
import huyenvy from "@/assets/clients/client-huyen-vy.webp";
import f20 from "@/assets/clients/client-f20.webp";
import anpur from "@/assets/clients/client-anpur.webp";
import vatec from "@/assets/clients/client-vatec.webp";
import techhomes from "@/assets/clients/client-techhomes.webp";
import changchang from "@/assets/clients/client-changchang-farm.webp";

const CLIENTS = [
  { src: nawa, alt: "NAWA Precision" },
  { src: daeha, alt: "Daeha Cable VN" },
  { src: nhatthong, alt: "Nhất Thống" },
  { src: luxta, alt: "Nam Đô Luxta" },
  { src: ttb, alt: "Thiên Thanh Bình" },
  { src: vsm, alt: "VSM Việt Sơn Mechanical" },
  { src: nguyenphuc, alt: "Nguyên Phúc" },
  { src: ontops, alt: "ONTOPS" },
  { src: khatra, alt: "Khatra" },
  { src: danggia, alt: "Đăng Gia" },
  { src: sunleaf, alt: "Logo đối tác" },
  { src: camlam, alt: "Camlamonline" },
  { src: huyenvy, alt: "Huyền Vy Hydroponic" },
  { src: f20, alt: "F20" },
  { src: anpur, alt: "ANPUR Premium" },
  { src: vatec, alt: "VATEC Renewable Energy" },
  { src: techhomes, alt: "Techhomes Home Solutions" },
  { src: changchang, alt: "Changchang Farm" },
];

const STANDARD_ICONS = [ShieldCheck, Lock, Gauge];
const TEAM_ICONS = [Briefcase, Cpu];
/** Ảnh minh họa theo thứ tự mốc trong Hành trình (0 = 2019, 1 = 2025, 2 = 2026) */
const MILESTONE_IMAGES: Record<number, { src: string; aspect: string }> = {
  1: { src: restructure, aspect: "aspect-[16/9]" },
  2: { src: fdi, aspect: "aspect-[16/10]" },
};

/** Tiến độ cuộn 0→1 của một phần tử qua khung nhìn (rAF, passive, tự gỡ khi unmount). */
function useScrollProgress<T extends HTMLElement>(start = 0.85, end = 0.35) {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setP(1);
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh * (start - end);
      const v = Math.min(1, Math.max(0, (vh * start - r.top) / total));
      if (Math.abs(v - last) < 0.001) return;
      last = v;
      setP(v);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [start, end]);
  return { ref, p };
}

/** Một dòng Tầm nhìn / Sứ mệnh / Giá trị: chạy một lần khi vào khung nhìn — kẻ ngang trước, chữ trồi lên sau. */
function ValueRow({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOn(true);
    const io = new IntersectionObserver(
      ([e]) => {
        // Chạy lại khi cuộn xuống lần nữa: chỉ ẩn lại khi phần tử đã ra khỏi khung nhìn ở PHÍA DƯỚI (người dùng cuộn lên trên nó).
        if (e?.isIntersecting) setOn(true);
        else if (e && e.boundingClientRect.top > 0) setOn(false);
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      data-on={on ? "" : undefined}
      className={`value-row relative grid gap-3 border-t border-border md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:items-baseline md:gap-10 ${className}`}
    >
      <span aria-hidden className="value-row-line absolute left-0 right-0 top-[-1px] h-px origin-left bg-primary" />
      <dt className="value-row-label text-[22px] font-semibold leading-[1.3] tracking-[-0.015em] text-primary md:text-[26px]">{label}</dt>
      <dd className="overflow-hidden pb-1">
        <div className="value-row-text">{children}</div>
      </dd>
    </div>
  );
}

export function AboutSections() {
  const { t, lp } = useI18n();
  const tl = useScrollProgress<HTMLOListElement>(0.75, 0.45);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [seen, setSeen] = useState<number[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return setSeen(t.about.milestones.map((_, i) => i));
    }
    const io = new IntersectionObserver(
      (entries) => {
        const add = entries
          .filter((e) => e.isIntersecting)
          .map((e) => items.current.indexOf(e.target as HTMLLIElement));
        if (add.length) setSeen((s) => [...new Set([...s, ...add])]);
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [t.about.milestones.length]);

  return (
    <>
      <Section id="gioi-thieu">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal className="lg:min-h-[340px] lg:flex lg:flex-col lg:justify-center">
            <p className="eyebrow mb-4">{t.about.eyebrow}</p>
            <h2 className="h-section">
              <span className="block whitespace-nowrap">
                <SplitText text={t.about.title1} staggerMs={16} />
              </span>
              {" "}
              <SplitText
                text={t.about.title2}
                staggerMs={16}
                baseDelayMs={180}
                charClassName="gradient-ramp-light"
              />
            </h2>
            <p className="lead mt-6 text-foreground">{t.about.lead}</p>
            <p className="mt-5 text-[16px] leading-[1.7] text-muted-foreground">{t.about.desc}</p>
            <Link
              to={lp("/hoat-dong")}
              className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-primary"
            >
              {t.about.cta} <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
          <Reveal variant="clip" className="overflow-hidden rounded-2xl">
            <img {...responsiveImg(training, "(min-width: 1024px) 50vw, 100vw")} alt={t.about.trainingAlt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
          </Reveal>
        </div>
      </Section>


      <Section id="hanh-trinh" tone="tint">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
          <Reveal className="lg:sticky lg:top-40 lg:self-start">
            <p className="eyebrow mb-4">{t.about.journeyEyebrow}</p>
            <h2 className="h-section">
              <SplitText text={t.about.journeyTitle1} staggerMs={16} />
              <SplitText
                text={t.about.journeyTitle2}
                staggerMs={16}
                baseDelayMs={140}
                charClassName="gradient-ramp-light"
              />
            </h2>
          </Reveal>
          <ol ref={tl.ref} className="relative pl-10 md:pl-14">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-border md:left-[11px]" />
            <span
              aria-hidden
              className="absolute left-[7px] top-2 w-px origin-top bg-primary md:left-[11px]"
              style={{ height: "calc(100% - 16px)", transform: `scaleY(${tl.p})` }}
            />
            {t.about.milestones.map((m, i) => {
              const on = seen.includes(i);
              return (
                <li
                  key={m.year}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  className="relative pb-16 last:pb-0"
                >
                  <span
                    aria-hidden
                    className={`absolute -left-10 top-3 grid size-[15px] place-items-center rounded-full border-2 transition-colors duration-500 md:-left-14 md:size-[23px] ${on ? "border-primary bg-primary" : "border-border bg-background"}`}
                  />
                  <div
                    className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-40"}`}
                  >
                    <p className="text-[48px] font-semibold leading-none tracking-[-0.035em] text-navy md:text-[64px]">
                      {m.year}
                    </p>
                    <h3 className="mt-4 text-[24px] font-semibold leading-[1.25] tracking-[-0.015em]">{m.title}</h3>
                    <p className="mt-3 max-w-[600px] text-[17px] leading-[1.7] text-muted-foreground">{m.desc}</p>
                    {MILESTONE_IMAGES[i] && (
                      <Reveal variant="zoom" className="mt-8 overflow-hidden rounded-2xl">
                        <img
                          {...responsiveImg(MILESTONE_IMAGES[i].src, "(min-width: 1024px) 60vw, 100vw")}
                          alt={m.title}
                          loading="lazy"
                          className={`${MILESTONE_IMAGES[i].aspect} w-full object-cover`}
                        />
                      </Reveal>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section id="gia-tri">
        <div>
          <Reveal className="mb-10 md:mb-14">
            <p className="eyebrow mb-4">{t.about.valuesEyebrow}</p>
            <h2 className="h-section">
              <SplitText text={t.about.valuesTitle1} staggerMs={16} />
              <SplitText
                text={t.about.valuesTitle2}
                staggerMs={16}
                baseDelayMs={120}
                charClassName="gradient-ramp-light"
              />
            </h2>
          </Reveal>
          <dl className="border-b border-border">
            {[
              { label: t.about.visionLabel, desc: t.about.visionDesc },
              { label: t.about.missionLabel, desc: t.about.missionDesc },
            ].map((x, i) => (
              <ValueRow key={i} label={x.label} className="py-8 md:py-10">
                <span className="block max-w-[640px] text-pretty text-[17px] leading-[1.7] text-muted-foreground md:text-[18px]">
                  {x.desc}
                </span>
              </ValueRow>
            ))}
            <ValueRow label={t.about.coreLabel} className="py-8 md:py-10">
              <span className="block text-[17px] font-semibold leading-[1.7] text-navy md:text-[18px]">
                <SplitText text={t.about.core1} staggerMs={18} />
                <span className="whitespace-nowrap">
                  <SplitText
                    text={t.about.core2}
                    staggerMs={24}
                    baseDelayMs={260}
                    charClassName="gradient-ramp-light"
                  />
                </span>
              </span>
            </ValueRow>
          </dl>
        </div>
      </Section>

      <section id="tieu-chuan" className="bg-background pb-20 md:pb-[110px]">
        <div className="container-bk">
          <SectionHead
            eyebrow={t.about.standardsEyebrow}
            title={t.about.standardsTitle}
          />
          <div className="grid gap-y-10 md:grid-cols-3 md:gap-x-12 lg:gap-x-20">
            {t.about.standards.map((item, i) => {
              const Icon = STANDARD_ICONS[i] ?? ShieldCheck;
              return (
                <Reveal
                  key={i}
                  delay={i * 100}
                  className="border-t border-border pt-7"
                >
                  <Icon size={24} strokeWidth={1.5} className="text-primary" />
                  <p className="mt-5 text-[20px] font-semibold">{item.t}</p>
                  <p className="mt-2.5 text-[15px] leading-[1.65] text-muted-foreground">{item.d}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Section id="doi-ngu" tone="tint">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal variant="clip" className="relative overflow-hidden rounded-2xl lg:sticky lg:top-36">
            <img {...responsiveImg(team, "(min-width: 1024px) 40vw, 100vw")} alt={t.about.teamAlt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-top" />
          </Reveal>
          <div className="lg:py-6">
            <Reveal>
              <p className="eyebrow mb-4">{t.about.teamEyebrow}</p>
              <h2 className="h-section">
                <SplitText text={t.about.teamTitle1} staggerMs={16} />
                <SplitText
                  text={t.about.teamTitle2}
                  staggerMs={16}
                  baseDelayMs={120}
                  charClassName="gradient-ramp-light"
                />
              </h2>
              <p className="mt-5 text-[22px] font-medium leading-[1.45] tracking-[-0.01em] text-balance">
                {t.about.teamLead}
              </p>
            </Reveal>
            <div className="mt-10 divide-y divide-border border-y border-border">
              {t.about.teamGroups.map((group, i) => {
                const Icon = TEAM_ICONS[i] ?? Briefcase;
                return (
                  <Reveal key={i} delay={i * 120} className="flex gap-5 py-8 md:min-h-[168px]">
                    <Icon size={26} className="mt-0.5 shrink-0 text-primary" />
                    <div>
                      <p className="text-[20px] font-semibold tracking-[-0.01em]">{group.t}</p>
                      <p className="mt-2 text-[16px] leading-[1.65] text-muted-foreground">{group.d}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Section>

      <section id="khach-hang" className="overflow-hidden bg-background py-20 md:py-[110px]">
        <div className="container-bk">
          <Reveal>
            <h2 className="h-section text-center">
              <SplitText text={t.about.clientsTitle1} staggerMs={16} />
              <SplitText
                text={t.about.clientsTitle2}
                staggerMs={16}
                baseDelayMs={180}
                charClassName="gradient-ramp-light"
              />
            </h2>
          </Reveal>
        </div>
        <div className="bkai-marquee-wrap relative mt-12 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(90deg,var(--background),transparent)] md:w-32"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(270deg,var(--background),transparent)] md:w-32"
          />
          <div className="bkai-marquee-track flex w-max gap-16 motion-reduce:hidden md:gap-24">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <div
                key={`${c.alt}-${i}`}
                className="flex h-24 w-40 shrink-0 items-center justify-center md:w-48"
              >
                <img src={c.src} alt={c.alt} loading="lazy" className="max-h-14 max-w-[150px] object-contain mix-blend-multiply" />
              </div>
            ))}
          </div>
          <div className="container-bk hidden grid-cols-2 gap-5 motion-reduce:grid sm:grid-cols-4">
            {CLIENTS.map((c) => (
              <div
                key={c.alt}
                className="flex h-24 items-center justify-center"
              >
                <img src={c.src} alt={c.alt} loading="lazy" className="max-h-16 max-w-[160px] object-contain mix-blend-multiply" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
