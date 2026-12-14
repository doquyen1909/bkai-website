import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { SectionTitle } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Scrolly";

export type IotShowcasePoint = {
  text: string;
  alt: string;
  img: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
};

type IotShowcaseProps = {
  title: string;
  desc: string;
  points: IotShowcasePoint[];
};

const AUTO_MS = 6000;

export function IotShowcase({ title, desc, points }: IotShowcaseProps) {
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const isRunning = !paused && !hovering && !reducedMotion && points.length > 1;

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setTimeout(() => {
      setTab((prev) => (prev + 1) % points.length);
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [tab, isRunning, points.length]);

  const selectTab = useCallback(
    (next: number) => {
      const count = points.length;
      if (count === 0) return;
      setTab(((next % count) + count) % count);
    },
    [points.length],
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab(index - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(points.length - 1);
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = deckRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  if (points.length === 0) return null;

  return (
    <section
      id="iot"
      className="relative scroll-mt-24 overflow-hidden bg-navy-deep py-20 text-on-navy md:py-[112px]"
    >
      {/* Số thứ tự khổng lồ mờ phía sau lăn dọc theo tab (đồng bộ hiệu ứng ProblemsStory trang Giải pháp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[clamp(20px,6vw,96px)] top-10 hidden h-[1em] overflow-hidden text-[clamp(140px,15vw,230px)] font-light leading-none tracking-[-0.06em] text-primary/[0.08] select-none lg:block"
      >
        <div className="story-roll" style={{ transform: `translate3d(0, ${-tab}em, 0)` }}>
          {points.map((p, i) => (
            <div key={p.text} className="h-[1em] tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </div>
          ))}
        </div>
      </div>

      {/* Quầng sáng thương hiệu BKAI siêu nhẹ bám theo góc trên */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(31,91,255,0.16)_0%,transparent_70%)] blur-2xl"
      />

      <div className="container-bk relative z-10">
        {/* Header 5fr / 7fr chuẩn toàn website */}
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-20">
            <SectionTitle text={title} />
            <p className="lead !text-on-navy-soft lg:max-w-[520px] lg:justify-self-end">{desc}</p>
          </div>
        </Reveal>

        {/* Thanh điều khiển tối giản: bộ đếm + nút chuyển & tạm dừng */}
        <div className="mt-10 flex items-center justify-between border-t border-on-navy/15 pt-5 md:mt-12">
          <div className="flex items-center gap-3">
            <span className="bg-[linear-gradient(135deg,#9cc0ff_0%,#4f86ff_45%,#1f5bff_100%)] bg-clip-text text-[14px] font-semibold tracking-[0.06em] text-transparent tabular-nums">
              {String(tab + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-8 bg-on-navy/20" aria-hidden="true" />
            <span className="text-[13px] text-on-navy-soft/65 tabular-nums">
              {String(points.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play" : "Pause"}
                aria-pressed={paused}
                className="grid size-9 place-items-center rounded-full border border-on-navy/15 text-on-navy-soft/80 transition-colors duration-300 hover:border-primary hover:text-on-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {paused ? (
                  <Play className="size-3.5 translate-x-[0.5px]" aria-hidden="true" />
                ) : (
                  <Pause className="size-3.5" aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => selectTab(tab - 1)}
              aria-label={points[(tab - 1 + points.length) % points.length]?.text}
              className="grid size-9 place-items-center rounded-full border border-on-navy/15 text-on-navy-soft transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectTab(tab + 1)}
              aria-label={points[(tab + 1) % points.length]?.text}
              className="grid size-9 place-items-center rounded-full border border-on-navy/15 text-on-navy-soft transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Sân khấu mở rộng 3 cánh tương tác (Kinetic Expanding Shutter Deck) */}
        <div
          ref={deckRef}
          role="tablist"
          aria-label={title}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onPointerMove={handlePointerMove}
          className="group/deck relative mt-5 flex flex-col gap-3 lg:h-[460px] lg:flex-row lg:gap-4"
        >
          {points.map((p, i) => {
            const isActive = i === tab;
            return (
              <button
                key={p.text}
                type="button"
                role="tab"
                id={`iot-tab-${i}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`group/card relative overflow-hidden rounded-xl border text-left transition-[flex-grow,height,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep ${
                  isActive
                    ? "h-[360px] border-primary/60 bg-navy-deep shadow-[0_24px_64px_-20px_rgba(31,91,255,0.45)] lg:h-full lg:flex-[2.8]"
                    : "h-[84px] border-on-navy/12 bg-navy/50 hover:border-primary/40 lg:h-full lg:flex-[0.85] lg:hover:flex-[1.02]"
                }`}
              >
                {/* Ảnh nền bên trong từng cánh: cánh đang mở rõ nét & thu nhẹ, cánh đóng tối mờ tinh tế */}
                <img
                  src={p.img}
                  alt={p.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  style={{ objectPosition: p.objectPosition ?? "50% 50%" }}
                  className={`absolute inset-0 h-full w-full transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    p.objectFit === "contain"
                      ? "bg-[#061533] object-contain p-3 lg:pb-16"
                      : "object-cover"
                  } ${
                    isActive
                      ? "scale-100 opacity-100 group-hover/card:scale-[1.03]"
                      : "scale-110 opacity-22 saturate-50 group-hover/card:scale-105 group-hover/card:opacity-40"
                  }`}
                />

                {/* Lớp phủ chuyển sắc chuẩn navy-deep giúp chữ luôn nổi bật và hài hòa */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                    isActive
                      ? "bg-[linear-gradient(180deg,rgba(6,19,46,0.18)_0%,rgba(6,19,46,0.04)_42%,rgba(6,19,46,0.88)_100%)]"
                      : "bg-[linear-gradient(180deg,rgba(6,19,46,0.55)_0%,rgba(6,19,46,0.78)_100%)]"
                  }`}
                />

                {/* Vầng sáng xanh BKAI nhẹ bám con trỏ chuột trên cánh đang mở */}
                {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/deck:opacity-100"
                    style={{
                      background:
                        "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(31,91,255,0.18), transparent 65%)",
                    }}
                  />
                )}

                {/* Thanh tiến trình siêu mảnh trên cạnh trên của cánh đang mở */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-on-navy/10"
                >
                  {isActive && (
                    <span
                      key={`bar-${tab}-${isRunning ? "run" : "hold"}`}
                      className={`block h-full w-full origin-left bg-gradient-to-r from-[#4f86ff] via-primary to-[#9cc0ff] ${
                        isRunning ? "iot-progress" : "scale-x-100"
                      }`}
                    />
                  )}
                </span>

                {/* Nội dung chữ gốc trên từng cánh */}
                <div className="relative z-10 flex h-full flex-col justify-between p-5 lg:p-6">
                  {/* Hàng trên: Số thứ tự + mũi tên tương tác khi đóng */}
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`bg-[linear-gradient(135deg,#9cc0ff_0%,#4f86ff_45%,#1f5bff_100%)] bg-clip-text font-light leading-none tracking-[-0.04em] text-transparent tabular-nums transition-all duration-500 ${
                        isActive ? "text-[34px] lg:text-[44px]" : "text-[20px] lg:text-[26px]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="grid size-8 place-items-center rounded-full border border-on-navy/15 text-on-navy-soft/75 transition-all duration-300 group-hover/card:border-primary group-hover/card:bg-primary group-hover/card:text-primary-foreground"
                      >
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
                      </span>
                    )}
                  </div>

                  {/* Hàng dưới: Tiêu đề gốc */}
                  <div className={isActive ? "iot-panel-in max-w-[540px]" : ""}>
                    <h3
                      className={`font-semibold tracking-[-0.015em] text-on-navy transition-all duration-500 ${
                        isActive
                          ? "text-[20px] leading-snug lg:text-[24px]"
                          : "line-clamp-1 text-[15px] leading-snug text-on-navy/80 group-hover/card:text-on-navy lg:line-clamp-3 lg:text-[16px]"
                      }`}
                    >
                      {p.text}
                    </h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Đường tín hiệu dữ liệu siêu mảnh chạy dọc đáy khu vực (class .iot-flow có sẵn của BKAI) */}
        <Reveal className="iot-flow relative mt-8 h-px w-full overflow-hidden">
          <span aria-hidden="true" className="iot-flow-line block h-full w-full origin-left bg-on-navy/15" />
          <span
            aria-hidden="true"
            className="iot-flow-dot absolute top-1/2 h-[2px] w-24 -translate-y-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
          />
        </Reveal>
      </div>
    </section>
  );
}
