import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Database, Network, Workflow, Layers, Sparkles, Search, Settings2, Repeat } from "lucide-react";
import { PageHero, Section, SectionTitle } from "@/components/site/Blocks";
import { useActiveStep, useInViewReplay, Reveal, StickySteps } from "@/components/site/Scrolly";
import { useI18n } from "@/lib/i18n";
import aiCore from "@/assets/ai-core.jpg";
import platform from "@/assets/automation-platform.jpg";
import ecosystem from "@/assets/ecosystem.jpg";
import training from "@/assets/training.jpg";
import team from "@/assets/team.jpg";
import iot from "@/assets/iot-devices.jpg";

/** Một dòng "Bài toán vận hành": kẻ ngang vẽ ra, số thứ tự và tiêu đề trượt lên khỏi mặt nạ, mô tả hiện sau;
 *  dòng đang ở giữa màn hình được làm nổi (nền nhạt quét ngang, số chuyển màu), các dòng khác mờ đi. */
function ProblemRow({ icon: I, title, d, i, active }: { icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>; title: string; d: string; i: number; active: boolean }) {
  const { ref, on } = useInViewReplay<HTMLDivElement>();
  return (
    <div ref={ref} data-on={on ? "" : undefined} data-active={active ? "" : undefined} className="prob-row relative py-9 md:py-11">
      <span aria-hidden className="prob-line absolute left-0 right-0 top-0 h-px origin-left bg-primary" />
      <span aria-hidden className="prob-bg absolute inset-0 -z-10 origin-left bg-tint" />
      <div className="relative flex gap-6 px-0 md:gap-8 md:px-6">
        <div className="flex w-14 shrink-0 flex-col items-start gap-4">
          <span className="overflow-hidden">
            <span className="prob-num block text-[32px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
          </span>
          <span className="prob-icon grid size-11 place-items-center rounded-full border border-border bg-background text-primary">
            <I size={20} strokeWidth={1.5} />
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="overflow-hidden h-sub">
            <span className="prob-title block">{title}</span>
          </h3>
          <p className="prob-text mt-3 max-w-[560px] text-body text-muted-foreground">{d}</p>
        </div>
      </div>
    </div>
  );
}

type ProblemItem = { icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>; t: string; d: string };

/**
 * Scrollytelling kiểu "ghim khung" (pinned stage): khung cao 1 màn hình đứng yên trong khi người xem cuộn qua
 * 4 màn; mỗi đoạn cuộn đổi sang một bài toán. Thanh tiến trình chạy theo vị trí cuộn, số thứ tự lớn lăn,
 * nội dung bài toán cũ trượt lên – bài mới trượt vào. Chỉ dùng transform/opacity, listener passive.
 * Màn nhỏ (< lg) hoặc bật "giảm chuyển động": hiện danh sách thường (fallback).
 */
function ProblemsStory({ title, desc, items, fallback }: { title: string; desc: string; items: ProblemItem[]; fallback: React.ReactNode }) {
  const wrap = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);
  const [pinned, setPinned] = useState(false);
  const n = items.length;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (span || 1)));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setIdx(Math.min(n - 1, Math.floor(p * n * 0.999)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned, n]);

  const jump = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (span * (i + 0.5)) / n, behavior: "smooth" });
  };

  if (!pinned) return <>{fallback}</>;

  return (
    <section id="thuc-trang" ref={wrap} className="relative bg-background" style={{ height: `${n * 85 + 15}svh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        {/* số lớn mờ phía sau, lăn theo bài toán */}
        <div aria-hidden className="pointer-events-none absolute right-[clamp(20px,4vw,64px)] top-1/2 h-[1em] -translate-y-1/2 overflow-hidden text-[clamp(200px,22vw,360px)] font-semibold leading-none tracking-[-0.06em] text-primary/[0.06]">
          <div className="story-roll" style={{ transform: `translate3d(0, ${-idx}em, 0)` }}>
            {items.map((_, i) => (
              <div key={i} className="h-[1em] tabular-nums">{String(i + 1).padStart(2, "0")}</div>
            ))}
          </div>
        </div>

        <div className="container-bk relative grid w-full grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-20">
          <div>
            <SectionTitle text={title} />
            <p className="mt-5 max-w-[420px] lead">{desc}</p>

            {/* thanh tiến độ chia 4 đoạn, bấm để nhảy tới bài toán tương ứng (không lặp lại số và tiêu đề đã có bên phải) */}
            <div className="relative mt-14 max-w-[420px]">
              <div className="h-[2px] w-full bg-border">
                <span ref={bar} className="block h-full origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
              </div>
              <div className="absolute inset-0 -top-3 -bottom-3 grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
                {items.map((it, i) => (
                  <button key={i} type="button" onClick={() => jump(i)} aria-label={it.t} className="h-full" />
                ))}
              </div>
            </div>
          </div>

          <div className="relative h-[400px]">
            {items.map(({ icon: I, t: tt, d }, i) => {
              const state = i === idx ? "on" : i < idx ? "past" : "next";
              return (
                <article key={i} data-state={state} aria-hidden={state !== "on"} className="story-panel absolute inset-x-0 top-0">
                  <span className="story-icon grid size-16 place-items-center rounded-full bg-primary text-on-navy">
                    <I size={28} strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-7 max-w-[600px] overflow-hidden pt-2 pb-2.5 h-sub">
                    <span className="story-title block">{tt}</span>
                  </h3>
                  <p className="story-text mt-5 max-w-[560px] text-body text-muted-foreground">{d}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * "Giải pháp và dịch vụ": không dùng card. Bên trái là 4 chương chữ cuộn qua, bên phải một khung ảnh lớn ghim lại;
 * chương nào ở giữa màn hình thì ảnh của chương đó hiện lên (ảnh cũ mờ đi, ảnh mới thu nhẹ về).
 * Điện thoại: ảnh nằm ngay trên chữ của từng chương, không ghim.
 */
function SolutionChapters({
  groups,
  linkLabel,
}: {
  groups: { n: string; t: string; d: string; img: string; link: boolean }[];
  linkLabel: string;
}) {
  const { active, bind } = useActiveStep(groups.length);
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <div>
        {groups.map((item, i) => (
          <article
            key={item.n}
            {...bind(i)}
            data-active={i === active ? "" : undefined}
            className="chap flex flex-col justify-center border-t border-on-navy/15 py-12 lg:min-h-[78svh] lg:py-0"
          >
            <Reveal variant="curtain" className="mb-8 rounded-lg lg:hidden">
              <img src={item.img} alt={item.t} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </Reveal>
            <span className="chap-num bg-[linear-gradient(135deg,#9cc0ff_0%,#4f86ff_45%,#1f5bff_100%)] bg-clip-text text-[64px] font-light leading-none tracking-[-0.03em] text-transparent tabular-nums md:text-[80px]">
              {item.n}
            </span>
            <h3 className="mt-6 h-sub">{item.t}</h3>
            <p className="mt-5 max-w-[480px] text-body text-on-navy-soft">{item.d}</p>
            {item.link && (
              <Link
                to="/cong-nghe"
                hash="iot"
                className="mt-6 inline-flex items-center gap-2 self-start whitespace-nowrap text-[15px] text-primary hover:underline"
              >
                {linkLabel} <ArrowRight size={16} />
              </Link>
            )}
          </article>
        ))}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50svh-36svh+48px)] h-[72svh] overflow-hidden rounded-lg">
          {groups.map((item, i) => (
            <img
              key={item.n}
              src={item.img}
              alt={i === active ? item.t : ""}
              aria-hidden={i !== active}
              data-active={i === active ? "" : undefined}
              className="chap-img absolute inset-0 h-full w-full object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/giai-phap")({
  head: () => ({
    meta: [
      { title: "Giải pháp cho nhà máy – BKAI" },
      {
        name: "description",
        content:
          "Bốn nhóm giải pháp: chuẩn hóa quy trình, đào tạo đội ngũ, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất.",
      },
      { property: "og:title", content: "Giải pháp cho nhà máy – BKAI" },
      {
        property: "og:description",
        content: "Chuẩn hóa, đào tạo, số hóa dữ liệu và tích hợp AI theo lộ trình ba giai đoạn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Solutions,
});

const PROBLEM_ICONS = [BarChart3, Workflow, Database, Network];
const SOLUTION_IMAGES = [training, team, aiCore, platform];
const STEP_ICONS = [Search, Settings2, Repeat];
const VALUE_ICONS = [Layers, Database, Sparkles];

function Solutions() {
  const { t } = useI18n();
  const s = t.solutions;

  const problems = s.problems.map((item, i) => ({ ...item, icon: PROBLEM_ICONS[i] ?? BarChart3 }));
  const groups = s.groups.map((item, i) => ({
    ...item,
    img: SOLUTION_IMAGES[i] ?? training,
    link: i === 2,
  }));
  const steps = s.steps.map((item, i) => ({ ...item, icon: STEP_ICONS[i] ?? Search }));
  const values = s.values.map((item, i) => ({ ...item, icon: VALUE_ICONS[i] ?? Layers }));

  return (
    <>
      <PageHero
        crumb={s.heroCrumb}
        eyebrow={s.heroEyebrow}
        title={s.heroTitle}
        desc={s.heroDesc}
        image={iot}
      />

      <ProblemsStory
        title={s.problemsTitle}
        desc={s.problemsDesc}
        items={problems}
        fallback={
          <Section id="thuc-trang">
            <StickySteps
              items={problems}
              aside={() => (
                <div>
                  <SectionTitle text={s.problemsTitle} />
                  <p className="mt-5 max-w-[420px] lead">
                    {s.problemsDesc}
                  </p>
                </div>
              )}
              renderStep={({ icon: I, t: title, d }, i, on) => <ProblemRow icon={I} title={title} d={d} i={i} active={on} />}
            />
          </Section>
        }
      />

      <Section id="he-sinh-thai" tone="navy">
        <p className="mb-3.5 text-[12px] font-medium tracking-[0.12em] text-on-navy-soft">{s.ecosystemEyebrow}</p>
        <SectionTitle text={s.ecosystemTitle} />
        <Reveal variant="rise" delay={120}>
          <p className="mt-4 lead !text-on-navy-soft">{s.ecosystemDesc}</p>
        </Reveal>
        <Reveal variant="curtain" className="my-14 rounded-lg">
          <img src={ecosystem} alt={s.ecosystemImgAlt} className="w-full" />
        </Reveal>
        <SolutionChapters groups={groups} linkLabel={s.viewIotPlatform} />
      </Section>

      <Section id="quy-trinh" tone="tint">
        <StickySteps
          items={steps}
          aside={(a) => (
            <div>
              <SectionTitle text={s.roadmapTitle} />
              <p className="mt-5 max-w-[420px] lead">
                {s.roadmapDesc}
              </p>
              <div className="mt-14 hidden items-end gap-6 lg:flex" aria-hidden="true">
                <span className="relative block h-[1em] overflow-hidden text-[clamp(120px,11vw,176px)] font-light leading-none tracking-[-0.05em] tabular-nums">
                  <span
                    className="road-roll block bg-[linear-gradient(135deg,#9cc0ff_0%,#4f86ff_45%,#1f5bff_100%)] bg-clip-text text-transparent"
                    style={{ transform: `translate3d(0,${-a}em,0)` }}
                  >
                    {steps.map((step, i) => (
                      <span key={step.n} className="block h-[1em]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="mb-[0.9em] text-[15px] tabular-nums text-muted-foreground">/ {String(steps.length).padStart(2, "0")}</span>
              </div>
              <div className="mt-6 hidden h-px max-w-[320px] bg-border lg:block" aria-hidden="true">
                <span
                  className="road-bar block h-full origin-left bg-primary"
                  style={{ transform: `scaleX(${(a + 1) / steps.length})` }}
                />
              </div>
            </div>
          )}
          renderStep={({ nLabel, t: title, d, items, note }) => (
            <div className="road-step border-t border-border py-12 lg:min-h-[60vh]">
              <p className="text-[14px] text-primary">{nLabel}</p>
              <h3 className="mt-3 h-sub">
                {title}
              </h3>
              <p className="mt-4 max-w-[580px] text-body text-muted-foreground">{d}</p>
              <ul className="mt-7 max-w-[620px] list-disc space-y-2.5 pl-5 text-[16px] leading-[1.6] marker:text-muted-foreground">
                {items.map((x, i) => (
                  <li key={x}>
                    <Reveal delay={i * 70}>{x}</Reveal>
                  </li>
                ))}
              </ul>
              {note && (
                <Link
                  to="/cong-nghe"
                  className="group mt-8 inline-flex min-h-11 items-center gap-4 rounded-full border border-primary/30 py-1.5 pl-6 pr-1.5 text-[15px] font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  {note}
                  <span className="relative grid size-9 place-items-center overflow-hidden rounded-full bg-primary text-primary-foreground transition-colors group-hover:bg-primary-foreground group-hover:text-primary">
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-[150%]" />
                    <ArrowRight size={16} className="absolute -translate-x-[150%] transition-transform duration-300 group-hover:translate-x-0" />
                  </span>
                </Link>
              )}
            </div>
          )}
        />
      </Section>

      <Section>
        <StickySteps
          items={values}
          aside={(a) => (
            <div>
              <SectionTitle text={s.valuesTitle} />
              <p className="mt-5 max-w-[420px] lead">
                {s.valuesDesc}
              </p>
              <div className="mt-12 flex flex-col items-center gap-2" aria-hidden>
                {[...values].reverse().map((v) => {
                  const lvl = values.indexOf(v);
                  return (
                    <div
                      key={v.layer}
                      style={{ width: `${100 - lvl * 19}%` }}
                      className={`flex h-16 items-center justify-center transition-colors duration-500 ${lvl === a ? "bg-primary text-on-navy" : lvl < a ? "bg-navy text-on-navy" : "bg-border text-muted-foreground"}`}
                    >
                      <span className="text-[26px] font-light tabular-nums">{String(lvl + 1).padStart(2, "0")}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          renderStep={({ t: title, d }, i) => (
            <div className="road-step border-t border-border py-10 lg:min-h-[40vh]">
              <p className="text-[14px] tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 h-sub">{title}</h3>
              <p className="mt-4 max-w-[580px] text-body text-muted-foreground">{d}</p>
            </div>
          )}
        />
      </Section>
    </>
  );
}
