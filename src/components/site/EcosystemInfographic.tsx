import type { ComponentType } from "react";
import { BarChart3, Cpu, Factory, Gauge, Router, Users, Workflow } from "lucide-react";
import { responsiveImg } from "@/lib/responsive-image";
import { Reveal } from "@/components/site/Scrolly";
import { TRANSLATIONS, type Locale } from "@/lib/translations";
import { keepViPhrasesDeep } from "@/lib/vi-wrap";
import groupAssessment from "@/assets/hero-factory.webp";
import groupAutomation from "@/assets/field-technician.webp";
import groupEquipment from "@/assets/iot-box-open.webp";

type Icon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

/** Ảnh thật của BKAI cho từng nhóm (không có chữ trong ảnh); object-position giữ chủ thể chính. */
const GROUP_IMAGES = [
  { src: groupAssessment, pos: "50% 38%" },
  { src: groupAutomation, pos: "72% 26%" },
  { src: groupEquipment, pos: "50% 30%" },
];
const INPUT_ICONS: Icon[] = [Gauge, Workflow, Router];
const OUTPUT_ICONS: Icon[] = [Factory, Users, BarChart3];

const LINE = "rgba(96,165,250,0.55)";
const FLOW = "#93c5fd";

/** Vòng PDCA tối giản đặt ở góc ảnh nhóm 1 (chữ là SVG text, không nằm trong ảnh). */
function PdcaCycle() {
  const r = 29; // cung nằm ngoài, chữ nằm trong vòng (bán kính ~15) để không chồng lên nhau
  const arcs = [0, 90, 180, 270].map((start) => {
    const a0 = ((start + 8 - 90) * Math.PI) / 180;
    const a1 = ((start + 82 - 90) * Math.PI) / 180;
    return `M ${36 + r * Math.cos(a0)} ${36 + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${36 + r * Math.cos(a1)} ${36 + r * Math.sin(a1)}`;
  });
  const labels = [
    { t: "P", x: 47, y: 25 },
    { t: "D", x: 47, y: 47 },
    { t: "C", x: 25, y: 47 },
    { t: "A", x: 25, y: 25 },
  ];
  return (
    <span className="absolute bottom-3 right-3 grid size-[76px] place-items-center rounded-full bg-[color-mix(in_oklab,var(--navy-deep)_72%,transparent)] backdrop-blur-[2px]">
      <svg viewBox="0 0 72 72" className="size-[68px]" role="img" aria-label="PDCA">
        <defs>
          <marker
            id="pdca-arrow"
            viewBox="0 0 6 6"
            refX="5"
            refY="3"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M0 0 L6 3 L0 6 z" fill="#7dd3fc" />
          </marker>
        </defs>
        {arcs.map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="1.6"
            markerEnd="url(#pdca-arrow)"
          />
        ))}
        {labels.map((l) => (
          <text
            key={l.t}
            x={l.x}
            y={l.y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#fff"
            fontSize="11"
            fontWeight="600"
          >
            {l.t}
          </text>
        ))}
      </svg>
    </span>
  );
}

/** Mũi tên đầu nhọn dùng chung cho các đường dữ liệu. */
function Arrowhead({ x, y, dir = "right" }: { x: number; y: number; dir?: "right" | "down" }) {
  const d =
    dir === "right"
      ? `M${x - 7} ${y - 4.5} L${x} ${y} L${x - 7} ${y + 4.5} z`
      : `M${x - 4.5} ${y - 7} L${x} ${y} L${x + 4.5} ${y - 7} z`;
  return <path d={d} fill={FLOW} />;
}

/** Infographic "Hệ sinh thái giải pháp BKAI": ba nhóm giải pháp (ảnh thật) cùng đổ dữ liệu vào AI Core,
 *  SCADA / MES / IoT → AI Core → ba trợ lý. Nội dung lấy từ i18n (solutions.ecosystemGraphic). */
export function EcosystemInfographic({ lang }: { lang: Locale }) {
  const raw = TRANSLATIONS[lang].solutions.ecosystemGraphic;
  const c = lang === "vi" ? keepViPhrasesDeep(raw) : raw;

  /* Hình học khối sơ đồ (desktop): 3 ô cao 40px, cách 8px → tâm ô ở 20 / 68 / 116, tổng 136px. */
  const ROWS = [20, 68, 116];
  const MID = 68;
  const H = 136;

  return (
    <figure className="eco relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,color-mix(in_oklab,var(--navy)_65%,var(--navy-deep))_0%,var(--navy-deep)_100%)] px-5 py-7 text-on-navy sm:px-8 md:px-10 md:py-8">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#7dd3fc_1px,transparent_1px),linear-gradient(to_bottom,#7dd3fc_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_50%_85%,black,transparent_65%)]"
      />

      <figcaption className="relative">
        <h3 className="text-balance text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] md:text-[24px]">
          {c.title}
        </h3>
      </figcaption>

      {/* ===== Ba nhóm giải pháp: lưới 3 cột, subgrid để ảnh / tiêu đề / danh sách thẳng hàng ===== */}
      <Reveal variant="rise">
        <ol className="relative mt-5 grid gap-x-8 gap-y-9 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr] lg:gap-y-0">
          {c.groups.map((g, i) => (
            <li
              key={g.t}
              className="relative flex flex-col lg:row-span-3 lg:grid lg:grid-rows-subgrid"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl lg:aspect-[16/7]">
                <img
                  {...responsiveImg(GROUP_IMAGES[i]!.src, "(min-width: 1024px) 380px, 100vw")}
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                  style={{ objectPosition: GROUP_IMAGES[i]!.pos }}
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,color-mix(in_oklab,var(--navy-deep)_65%,transparent))]"
                />
                {i === 0 && <PdcaCycle />}
              </div>
              <h4 className="mt-3.5 text-balance text-[17px] font-semibold leading-[1.35] tracking-[-0.01em]">
                {g.t}
              </h4>
              {/* danh mục: cụm từ ngắn, dễ đọc lướt */}
              <ul className="mt-3 grid content-start gap-y-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.35] text-on-navy-soft"
                  >
                    <span aria-hidden className="mt-[7.5px] size-[5px] shrink-0 rounded-full bg-[#38bdf8]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* ===== Đường gom (desktop): tâm 3 cột → trục chung → xuống AI Core.
          Cùng lưới 3 cột với khối trên nên vạch rơi đúng tâm cột; vạch giữa nối liền xuống nút AI Core. */}
      <div aria-hidden className="relative mt-4 hidden h-5 lg:grid lg:grid-cols-3 lg:gap-x-8">
        <span className="relative">
          <span className="absolute left-1/2 top-0 h-5 w-px bg-[rgba(96,165,250,0.55)]" />
        </span>
        <span className="relative">
          <span className="absolute left-1/2 top-0 h-5 w-px bg-[rgba(96,165,250,0.55)]" />
        </span>
        <span className="relative">
          <span className="absolute left-1/2 top-0 h-5 w-px bg-[rgba(96,165,250,0.55)]" />
        </span>
        <span className="absolute bottom-0 h-px bg-[rgba(96,165,250,0.55)] [left:calc((100%-4rem)/6)] [right:calc((100%-4rem)/6)]" />
      </div>

      {/* ===== Sơ đồ AI (desktop): Đầu vào ⟶ AI Core ⟶ Đầu ra ===== */}
      <Reveal variant="fade" delay={120} className="hidden lg:block">
        <div className="relative grid grid-cols-[minmax(0,1fr)_64px_minmax(260px,300px)_64px_minmax(0,1fr)] grid-rows-[28px_auto]">
          {/* hàng nhãn: vạch giữa tiếp tục từ trục chung xuống, mũi tên chạm viền nút */}
          <p className="flex justify-end self-end pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-on-navy-soft [grid-column:1]">
            <span className="inline-block w-full max-w-[220px] text-left">{c.inputsLabel}</span>
          </p>
          <svg
            aria-hidden
            viewBox="0 0 20 28"
            className="h-7 w-5 justify-self-center [grid-column:3]"
          >
            <line x1="10" y1="0" x2="10" y2="21" stroke={LINE} strokeWidth="1" />
            <line
              className="eco-dash"
              x1="10"
              y1="0"
              x2="10"
              y2="21"
              stroke={FLOW}
              strokeWidth="1.5"
            />
            <Arrowhead x={10} y={28} dir="down" />
          </svg>
          <p className="self-end pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-on-navy-soft [grid-column:5]">
            <span className="inline-block w-full max-w-[220px]">{c.outputsLabel}</span>
          </p>

          {/* đầu vào */}
          <ul className="grid w-full max-w-[220px] gap-2 justify-self-end [grid-column:1] [grid-row:2]">
            {c.inputs.map((label, i) => {
              const I = INPUT_ICONS[i]!;
              return (
                <li
                  key={label}
                  className="flex h-10 items-center gap-2.5 rounded-lg bg-white/[0.07] px-3.5"
                >
                  <I size={16} strokeWidth={1.6} className="shrink-0 text-[#7dd3fc]" />
                  <span className="whitespace-nowrap text-[14.5px] font-medium">{label}</span>
                </li>
              );
            })}
          </ul>
          <svg
            aria-hidden
            viewBox={`0 0 64 ${H}`}
            className="h-[136px] w-16 [grid-column:2] [grid-row:2]"
          >
            <path
              d={`${ROWS.map((y) => `M0 ${y} H28`).join(" ")} M28 ${ROWS[0]} V${ROWS[2]} M28 ${MID} H57`}
              fill="none"
              stroke={LINE}
              strokeWidth="1"
            />
            <path
              className="eco-dash"
              d={`${ROWS.map((y) => `M0 ${y} H28 V${MID}`).join(" ")} M28 ${MID} H57`}
              fill="none"
              stroke={FLOW}
              strokeWidth="1.5"
            />
            <Arrowhead x={64} y={MID} />
          </svg>

          {/* AI Core */}
          <div className="relative flex h-[136px] flex-col items-center justify-center rounded-xl border border-[#60a5fa]/60 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--primary)_32%,var(--navy))_0%,color-mix(in_oklab,var(--primary)_12%,var(--navy-deep))_100%)] shadow-[0_0_48px_-12px_rgba(56,189,248,0.45)] [grid-column:3] [grid-row:2]">
            <span className="grid size-12 place-items-center rounded-lg border border-[#93c5fd]/50 bg-white/[0.06]">
              <Cpu size={26} strokeWidth={1.5} className="text-[#bfdbfe]" />
            </span>
            <p className="mt-3 text-balance px-4 text-center text-[17px] font-semibold leading-tight">
              {c.coreTitle}
            </p>
          </div>

          <svg
            aria-hidden
            viewBox={`0 0 64 ${H}`}
            className="h-[136px] w-16 [grid-column:4] [grid-row:2]"
          >
            <path
              d={`M0 ${MID} H24 M24 ${ROWS[0]} V${ROWS[2]} ${ROWS.map((y) => `M24 ${y} H57`).join(" ")}`}
              fill="none"
              stroke={LINE}
              strokeWidth="1"
            />
            <path
              className="eco-dash"
              d={ROWS.map((y) => `M0 ${MID} H24 V${y} H57`).join(" ")}
              fill="none"
              stroke={FLOW}
              strokeWidth="1.5"
            />
            {ROWS.map((y) => (
              <Arrowhead key={y} x={64} y={y} />
            ))}
          </svg>

          {/* đầu ra */}
          <ul className="grid w-full max-w-[220px] gap-2 [grid-column:5] [grid-row:2]">
            {c.outputs.map((label, i) => {
              const I = OUTPUT_ICONS[i]!;
              return (
                <li
                  key={label}
                  className="flex h-10 items-center gap-2.5 rounded-lg bg-white/[0.07] px-3.5"
                >
                  <I size={16} strokeWidth={1.6} className="shrink-0 text-[#7dd3fc]" />
                  <span className="whitespace-nowrap text-[14.5px] font-medium">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      {/* ===== Sơ đồ AI (mobile/tablet): xếp dọc, mũi tên đi xuống ===== */}
      <Reveal variant="fade" delay={120} className="mt-8 lg:hidden">
        <div className="flex flex-col items-center">
          <VArrow />
          <div className="w-full max-w-[420px]">
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              {c.inputsLabel}
            </p>
            <ul className="grid gap-2 sm:grid-cols-3">
              {c.inputs.map((label, i) => {
                const I = INPUT_ICONS[i]!;
                return (
                  <li
                    key={label}
                    className="flex h-11 items-center gap-2.5 rounded-lg bg-white/[0.07] px-3.5"
                  >
                    <I size={16} strokeWidth={1.6} className="shrink-0 text-[#7dd3fc]" />
                    <span className="whitespace-nowrap text-[14.5px] font-medium">{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <VArrow />
          <div className="flex w-full max-w-[300px] flex-col items-center justify-center rounded-xl border border-[#60a5fa]/60 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--primary)_32%,var(--navy))_0%,color-mix(in_oklab,var(--primary)_12%,var(--navy-deep))_100%)] px-4 py-6 shadow-[0_0_48px_-12px_rgba(56,189,248,0.45)]">
            <span className="grid size-12 place-items-center rounded-lg border border-[#93c5fd]/50 bg-white/[0.06]">
              <Cpu size={26} strokeWidth={1.5} className="text-[#bfdbfe]" />
            </span>
            <p className="mt-3 text-center text-[17px] font-semibold leading-tight">
              {c.coreTitle}
            </p>
          </div>
          <VArrow />
          <div className="w-full max-w-[420px]">
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              {c.outputsLabel}
            </p>
            <ul className="grid gap-2 sm:grid-cols-3">
              {c.outputs.map((label, i) => {
                const I = OUTPUT_ICONS[i]!;
                return (
                  <li
                    key={label}
                    className="flex h-11 items-center gap-2.5 rounded-lg bg-white/[0.07] px-3.5"
                  >
                    <I size={16} strokeWidth={1.6} className="shrink-0 text-[#7dd3fc]" />
                    <span className="whitespace-nowrap text-[14.5px] font-medium">{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </figure>
  );
}

/** Mũi tên dọc ngắn giữa các khối trên mobile. */
function VArrow() {
  return (
    <svg aria-hidden viewBox="0 0 20 36" className="my-1 h-9 w-5">
      <line x1="10" y1="0" x2="10" y2="29" stroke={LINE} strokeWidth="1" />
      <line className="eco-dash" x1="10" y1="0" x2="10" y2="29" stroke={FLOW} strokeWidth="1.5" />
      <Arrowhead x={10} y={36} dir="down" />
    </svg>
  );
}
