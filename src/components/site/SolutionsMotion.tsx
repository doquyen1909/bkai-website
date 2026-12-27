import { useEffect, useRef, type CSSProperties, type ComponentType, type ReactNode } from "react";
import { BarChart3, Cpu, Factory, Gauge, Plus, Router, Users, Workflow } from "lucide-react";
import { responsiveImg } from "@/lib/responsive-image";
import { useInViewReplay } from "@/components/site/Scrolly";
import { TRANSLATIONS, type Locale } from "@/lib/translations";
import { keepViPhrasesDeep } from "@/lib/vi-wrap";
import groupAssessment from "@/assets/hero-factory.webp";
import groupAutomation from "@/assets/field-technician.webp";
import groupEquipment from "@/assets/iot-box-open.webp";

/**
 * Trang Giải pháp – motion bổ sung: ba nhóm hệ sinh thái (mặt nạ + parallax) và timeline lộ trình tự vẽ.
 * Tiến độ cuộn được ghi vào biến CSS --p (0 → 1) trên khối gốc; chuyển động tính từ --p
 * bằng transform / opacity / clip-path trong styles.css (khối "Giải pháp v2").
 * Không chặn cuộn, không đổi nội dung. Giảm chuyển động: --p = 1, mọi thứ hiện đầy đủ.
 */

type Icon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** Biến pha cho một phần tử: bắt đầu ở --p = a, hoàn tất sau b. */
const ph = (a: number, b = 0.1, extra?: CSSProperties) =>
  ({ "--a": a, "--b": b, ...extra }) as CSSProperties;
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Ghi tiến độ cuộn vào --p của phần tử; fn nhận khung chữ nhật và chiều cao viewport. */
function useScrollVar<T extends HTMLElement>(
  fn: (r: DOMRect, vh: number) => number,
  onP?: (p: number) => void,
  active = true,
) {
  const ref = useRef<T>(null);
  const fnRef = useRef(fn);
  const onRef = useRef(onP);
  fnRef.current = fn;
  onRef.current = onP;
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    if (reducedMotion()) {
      el.style.setProperty("--p", "1");
      onRef.current?.(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = clamp01(fnRef.current(el.getBoundingClientRect(), window.innerHeight));
      el.style.setProperty("--p", p.toFixed(4));
      onRef.current?.(p);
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
  }, [active]);
  return ref;
}

/* ====================================================================================
 * 2–3. HỆ SINH THÁI: ba nhóm (mask reveal + parallax) → sơ đồ AI Core
 *      (sơ đồ giữ animation cũ: khi cuộn tới, đường dữ liệu vẽ lần lượt nhóm → đầu vào → AI Core → đầu ra, xem .arc-*)
 * ==================================================================================== */
const GROUP_IMAGES = [
  { src: groupAssessment, pos: "50% 40%" },
  { src: groupAutomation, pos: "70% 28%" },
  { src: groupEquipment, pos: "50% 32%" },
];
const INPUT_ICONS: Icon[] = [Gauge, Workflow, Router];
const OUTPUT_ICONS: Icon[] = [Factory, Users, BarChart3];
/* Hình học sơ đồ desktop: ô cao 48px, cách 12px → tâm ô 24 / 84 / 144, tổng 168px = chiều cao AI Core. */
const ROW_Y = [24, 84, 144];

function GroupV2({ g, i }: { g: { t: string; alt: string; items: readonly string[] }; i: number }) {
  // parallax ảnh: --p chạy 0 → 1 khi khối đi từ đáy lên đỉnh màn hình
  const ref = useScrollVar<HTMLLIElement>((r, vh) => (vh - r.top) / (vh + r.height));
  return (
    <li
      ref={ref}
      data-sv
      className="flex flex-col md:row-span-3 md:grid md:grid-rows-subgrid"
      style={delay(i * 180)}
    >
      <div className="sv-clip relative aspect-[3/2] overflow-hidden rounded-lg">
        <img
          {...responsiveImg(GROUP_IMAGES[i]!.src, "(min-width: 768px) 33vw, 100vw")}
          alt={g.alt}
          loading="lazy"
          decoding="async"
          className="sv-par size-full object-cover"
          style={{ objectPosition: GROUP_IMAGES[i]!.pos }}
        />
      </div>
      <div className="sv-seq mt-5 flex items-baseline gap-3" style={delay(i * 180 + 380)}>
        <span className="font-mono text-[13px] tabular-nums text-[#7dd3fc]">
          {String(i + 1).padStart(2, "0")}
        </span>
        <h4 className="text-balance text-[18px] font-semibold leading-[1.35]">{g.t}</h4>
      </div>
      <ul className="mt-4 grid content-start border-t border-white/10">
        {g.items.map((it, k) => (
          <li
            key={it}
            className="sv-seq border-b border-white/10 py-3 text-[15px] leading-[1.45] text-on-navy-soft"
            style={delay(i * 180 + 480 + k * 90)}
          >
            {it}
          </li>
        ))}
      </ul>
    </li>
  );
}

function Box({ icon: I, label, d }: { icon: Icon; label: string; d: number }) {
  return (
    <li
      className="arc-fade flex h-12 items-center gap-3 rounded-lg border border-white/12 px-4"
      style={delay(d)}
    >
      <I size={18} strokeWidth={1.5} className="shrink-0 text-on-navy-soft" />
      <span className="whitespace-nowrap text-[15px] font-medium">{label}</span>
    </li>
  );
}

/** Ba đường dữ liệu song song (72px) nối danh sách với AI Core; mỗi đường có một nhịp dữ liệu chạy qua. */
function Lines({ col, d }: { col: 2 | 4; d: number }) {
  return (
    <span aria-hidden className="relative [grid-row:2]" style={{ gridColumn: col }}>
      {ROW_Y.map((y, i) => (
        <span
          key={y}
          className="arc-h absolute inset-x-0 h-px overflow-hidden"
          style={{ top: y, ...delay(d + i * 60) }}
        >
          <span className="arc-pulse" style={delay(d + 700 + i * 260)} />
        </span>
      ))}
    </span>
  );
}

function Core({ title, d, className = "" }: { title: string; d: number; className?: string }) {
  return (
    <div
      className={`arc-core flex flex-col items-center justify-center gap-3 rounded-xl bg-primary text-white outline outline-1 outline-offset-[7px] outline-[color-mix(in_oklab,var(--primary)_45%,transparent)] ${className}`}
      style={delay(d)}
    >
      <span className="grid size-11 place-items-center rounded-lg border border-white/30">
        <Cpu size={24} strokeWidth={1.5} />
      </span>
      <p className="px-4 text-center text-[19px] font-semibold leading-tight">{title}</p>
    </div>
  );
}

/** Dòng nét đứt: ngoài các trợ lý tiêu biểu còn nhiều trợ lý AI khác. */
function MoreAgents({ label, d }: { label: string; d: number }) {
  return (
    <p
      className="arc-fade flex min-h-12 items-center gap-3 rounded-lg border border-dashed border-white/20 px-4 py-2.5 text-[14px] leading-snug text-on-navy-soft"
      style={delay(d)}
    >
      <Plus size={18} strokeWidth={1.5} className="shrink-0" />
      <span>{label}</span>
    </p>
  );
}

export function EcosystemV2({ lang }: { lang: Locale }) {
  const raw = TRANSLATIONS[lang].solutions.ecosystemGraphic;
  const c = lang === "vi" ? keepViPhrasesDeep(raw) : raw;
  const groups = useInViewReplay<HTMLOListElement>("0px 0px -15% 0px");
  const arc = useInViewReplay<HTMLDivElement>("0px 0px -20% 0px");

  return (
    <div className="text-on-navy">
      <h3 className="text-balance text-[24px] font-semibold leading-[1.25] tracking-[-0.015em] md:text-[28px]">
        {c.title}
      </h3>

      <ol
        ref={groups.ref}
        data-on={groups.on ? "" : undefined}
        className="mt-8 grid gap-x-10 gap-y-12 md:grid-cols-3 md:grid-rows-[auto_auto_1fr] md:gap-y-0"
      >
        {c.groups.map((g, i) => (
          <GroupV2 key={g.t} g={g} i={i} />
        ))}
      </ol>

      <div ref={arc.ref} data-arc data-on={arc.on ? "" : undefined}>
        {/* desktop */}
        <div className="hidden lg:block">
          {/* gom: tâm 3 cột → trục chung (cùng lưới với ba nhóm để vạch rơi đúng tâm cột) */}
          <div aria-hidden className="relative mt-10 grid h-8 grid-cols-3 gap-x-10">
            {[0, 1, 2].map((k) => (
              <span key={k} className="relative">
                <span className="arc-v absolute left-1/2 top-0 h-8 w-px" style={delay(120)} />
              </span>
            ))}
            <span
              className="arc-hc absolute bottom-0 h-px [left:calc((100%-5rem)/6)] [right:calc((100%-5rem)/6)]"
              style={delay(260)}
            />
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_72px_300px_72px_minmax(0,1fr)] grid-rows-[40px_auto_auto]">
            <p className="flex items-end justify-end pb-3 text-[13px] font-medium text-on-navy-soft [grid-column:1]">
              <span className="w-full max-w-[240px]">{c.inputsLabel}</span>
            </p>
            <span aria-hidden className="relative [grid-column:3]">
              <span className="arc-v absolute left-1/2 top-0 h-full w-px" style={delay(400)} />
            </span>
            <p className="flex items-end pb-3 text-[13px] font-medium text-on-navy-soft [grid-column:5]">
              <span className="w-full max-w-[240px]">{c.outputsLabel}</span>
            </p>

            <ul className="grid w-full max-w-[240px] gap-3 justify-self-end [grid-column:1] [grid-row:2]">
              {c.inputs.map((label, i) => (
                <Box key={label} icon={INPUT_ICONS[i]!} label={label} d={520 + i * 60} />
              ))}
            </ul>
            <Lines col={2} d={700} />
            <Core title={c.coreTitle} d={880} className="h-[168px] [grid-column:3] [grid-row:2]" />
            <Lines col={4} d={1080} />
            <ul className="grid w-full max-w-[240px] gap-3 [grid-column:5] [grid-row:2]">
              {c.outputs.map((label, i) => (
                <Box key={label} icon={OUTPUT_ICONS[i]!} label={label} d={1200 + i * 60} />
              ))}
            </ul>
            <div className="mt-3 w-full max-w-[240px] [grid-column:5] [grid-row:3]">
              <MoreAgents label={c.outputsMore} d={1400} />
            </div>
          </div>
        </div>

        {/* mobile / tablet: xếp dọc */}
        <div className="mt-12 flex flex-col items-center lg:hidden">
          <div className="w-full max-w-[520px]">
            <p className="mb-3 text-[13px] font-medium text-on-navy-soft">{c.inputsLabel}</p>
            <ul className="grid gap-2.5 sm:grid-cols-3">
              {c.inputs.map((label, i) => (
                <Box key={label} icon={INPUT_ICONS[i]!} label={label} d={200 + i * 60} />
              ))}
            </ul>
          </div>
          <span aria-hidden className="arc-v my-1 h-10 w-px" style={delay(420)} />
          <Core title={c.coreTitle} d={560} className="w-[calc(100%-16px)] max-w-[320px] py-7" />
          <span aria-hidden className="arc-v my-1 h-10 w-px" style={delay(740)} />
          <div className="w-full max-w-[520px]">
            <p className="mb-3 text-[13px] font-medium text-on-navy-soft">{c.outputsLabel}</p>
            <ul className="grid gap-2.5 sm:grid-cols-3">
              {c.outputs.map((label, i) => (
                <Box key={label} icon={OUTPUT_ICONS[i]!} label={label} d={860 + i * 60} />
              ))}
            </ul>
            <div className="mt-2.5">
              <MoreAgents label={c.outputsMore} d={1060} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====================================================================================
 * 5. LỘ TRÌNH TRIỂN KHAI – đoạn timeline của mỗi bước tự vẽ theo cuộn, nút bước bật khi tới
 * ==================================================================================== */
export function RoadmapStepV2({ children }: { children: ReactNode }) {
  const ref = useScrollVar<HTMLDivElement>((r, vh) => (vh * 0.6 - r.top) / r.height);
  return (
    <div ref={ref} data-sv className="relative pl-10">
      <span aria-hidden className="absolute bottom-0 left-[7px] top-[54px] w-px bg-border">
        <span className="sv-fill-y ph absolute inset-0 bg-primary" style={ph(0, 1)} />
      </span>
      <span
        aria-hidden
        className="sv-node ph absolute left-0 top-[46px] size-[15px] rounded-full border-2 border-border bg-background"
        style={ph(0, 0.02)}
      >
        <span
          className="sv-op ph absolute inset-[2px] rounded-full bg-primary"
          style={ph(0, 0.02)}
        />
      </span>
      {children}
    </div>
  );
}
