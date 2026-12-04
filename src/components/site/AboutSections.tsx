import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Lock, Gauge, Briefcase, Cpu } from "lucide-react";
import { Section, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Scrolly";
import { SplitText } from "@/components/site/SplitText";
import { useI18n } from "@/lib/i18n";
import team from "@/assets/team.jpg";
import training from "@/assets/training.jpg";
import fdi from "@/assets/fdi-cover.jpg";
import nawa from "@/assets/clients/client-nawa.png";
import daeha from "@/assets/clients/client-daeha-cable.png";
import nhatthong from "@/assets/clients/client-nhat-thong.png";
import luxta from "@/assets/clients/client-nam-do-luxta.png";
import ttb from "@/assets/clients/client-thien-thanh-binh.png";
import vsm from "@/assets/clients/client-vsm.png";
import nguyenphuc from "@/assets/clients/client-nguyen-phuc.png";
import ontops from "@/assets/clients/client-ontops.png";

const CLIENTS = [
  { src: nawa, alt: "NAWA Precision" },
  { src: daeha, alt: "Daeha Cable VN" },
  { src: nhatthong, alt: "Nhất Thống" },
  { src: luxta, alt: "Nam Đô Luxta" },
  { src: ttb, alt: "Thiên Thanh Bình" },
  { src: vsm, alt: "VSM Việt Sơn Mechanical" },
  { src: nguyenphuc, alt: "Nguyên Phúc" },
  { src: ontops, alt: "ONTOPS" },
];

const STANDARD_ICONS = [ShieldCheck, Lock, Gauge];
const TEAM_ICONS = [Briefcase, Cpu];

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

/** Đếm lên khi số liệu vào khung nhìn (chỉ phần số đầu). */
function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? Number(m[1]) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / 1100);
          setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {n}
        {m ? m[2] : ""}
      </span>
    </span>
  );
}

export function AboutSections() {
  const { t } = useI18n();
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
              <SplitText text={t.about.title1} staggerMs={16} />{" "}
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
              to="/hoat-dong"
              className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-primary"
            >
              {t.about.cta} <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
          <Reveal variant="clip" className="overflow-hidden rounded-2xl">
            <img src={training} alt={t.about.trainingAlt} className="aspect-[4/3] w-full object-cover" />
          </Reveal>
        </div>
      </Section>

      <section id="so-lieu" className="border-y border-border bg-background">
        <div className="container-bk grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.about.stats.map((s, i) => (
            <Reveal key={s.n} delay={i * 120} className="px-0 py-10 md:min-h-[192px] md:px-10 md:py-14 md:first:pl-0">
              <p className="text-[56px] font-semibold leading-none tracking-[-0.035em] text-navy tabular-nums md:text-[72px]">
                {s.count ? <CountUp value={s.n} /> : s.n}
              </p>
              <p className="mt-4 text-[16px] leading-[1.6] text-muted-foreground">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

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
                    {i === 2 && (
                      <Reveal variant="zoom" className="mt-8 overflow-hidden rounded-2xl">
                        <img src={fdi} alt={m.title} className="aspect-[16/10] w-full object-cover" />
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
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
          <Reveal>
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
          <dl className="divide-y divide-border border-y border-border">
            {[
              { label: t.about.visionLabel, desc: t.about.visionDesc },
              { label: t.about.missionLabel, desc: t.about.missionDesc },
            ].map((x, i) => (
              <Reveal key={i} delay={i * 120} className="grid gap-3 py-8 md:min-h-[140px] md:grid-cols-[160px_1fr] md:gap-10">
                <dt className="text-[15px] font-semibold text-primary">{x.label}</dt>
                <dd className="text-[22px] font-medium leading-[1.45] tracking-[-0.01em] md:text-[26px]">{x.desc}</dd>
              </Reveal>
            ))}
            <Reveal delay={240} className="grid gap-3 py-10 md:min-h-[136px] md:grid-cols-[160px_1fr] md:gap-10">
              <dt className="text-[15px] font-semibold text-primary">{t.about.coreLabel}</dt>
              <dd className="text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-navy md:text-[44px] xl:text-[50px]">
                <SplitText text={t.about.core1} staggerMs={18} />
                <SplitText
                  text={t.about.core2}
                  staggerMs={24}
                  baseDelayMs={260}
                  charClassName="gradient-ramp-light"
                />
              </dd>
            </Reveal>
          </dl>
        </div>
      </Section>

      <section id="tieu-chuan" className="bg-background pb-20 md:pb-[110px]">
        <div className="container-bk">
          <SectionHead
            eyebrow={t.about.standardsEyebrow}
            title={t.about.standardsTitle}
            aside={t.about.standardsAside}
          />
          <div className="grid rounded-2xl bg-navy-deep text-on-navy md:grid-cols-3">
            {t.about.standards.map((item, i) => {
              const Icon = STANDARD_ICONS[i] ?? ShieldCheck;
              return (
                <Reveal
                  key={i}
                  delay={i * 100}
                  className="border-on-navy/10 px-8 py-10 max-md:border-b max-md:last:border-0 md:min-h-[212px] md:border-r md:last:border-0"
                >
                  <Icon size={28} className="text-[#7fa6ff]" />
                  <p className="mt-4 text-[20px] font-semibold">{item.t}</p>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-on-navy-soft">{item.d}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Section id="doi-ngu" tone="tint">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal variant="clip" className="relative overflow-hidden rounded-2xl lg:sticky lg:top-36">
            <img src={team} alt={t.about.teamAlt} className="aspect-[4/5] w-full object-cover object-top" />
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
          <div className="bkai-marquee-track flex w-max gap-5 motion-reduce:hidden">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <div
                key={`${c.alt}-${i}`}
                className="flex h-28 w-52 shrink-0 items-center justify-center rounded-2xl border border-border bg-background p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-[0_24px_44px_-24px_rgba(14,35,80,0.4)] md:h-32 md:w-60"
              >
                <img src={c.src} alt={c.alt} loading="lazy" className="max-h-14 max-w-[150px] object-contain" />
              </div>
            ))}
          </div>
          <div className="container-bk hidden grid-cols-2 gap-5 motion-reduce:grid sm:grid-cols-4">
            {CLIENTS.map((c) => (
              <div
                key={c.alt}
                className="flex h-32 items-center justify-center rounded-2xl border border-border bg-background p-6"
              >
                <img src={c.src} alt={c.alt} loading="lazy" className="max-h-16 max-w-[160px] object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
