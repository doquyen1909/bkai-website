import { memo } from "react";

type StageProps = {
  /** Độ hiện của cảnh (0..1) */
  opacity: number;
  /** Tiến độ cục bộ trong cảnh (0..1) để điều khiển tia quét, vẽ mạch, nối mạng */
  progress: number;
  /** Tiến độ rời cảnh (0..1) để tạo hiệu ứng thu tụ/phóng qua camera */
  exit: number;
};

/**
 * Hậu cảnh Cảnh 02 — AI-VISION Quality Check:
 * Khung ngắm thị giác máy tính (reticle 4 góc co khóa mục tiêu), tia laser quét theo cuộn
 * và các nhãn HUD kỹ thuật tối giản.
 */
export const VisionHudStage = memo(function VisionHudStage({ opacity, progress, exit }: StageProps) {
  if (opacity <= 0.01) return null;

  const lockScale = 1.16 - progress * 0.16 + exit * 0.28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      style={{ opacity }}
    >
      {/* Lưới tọa độ quang học siêu mờ */}
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(125,211,252,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.22)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_62%_58%_at_50%_50%,#000_25%,transparent_80%)]" />

      {/* Tia laser quét ngang màn hình dùng GPU transform (không animate top) */}
      <div className="absolute bottom-[14%] left-[8%] right-[8%] top-[16%] overflow-hidden md:left-[14%] md:right-[14%]">
        <div
          className="will-change-transform"
          style={{ transform: `translate3d(0, ${(progress * 68).toFixed(2)}svh, 0)` }}
        >
          <div className="h-[1.5px] w-full bg-[linear-gradient(90deg,transparent_0%,rgba(56,189,248,0.4)_18%,rgba(186,230,253,0.95)_50%,rgba(56,189,248,0.4)_82%,transparent_100%)] shadow-[0_0_18px_rgba(56,189,248,0.9)]" />
          <div className="-mt-10 h-10 w-full bg-[linear-gradient(180deg,transparent,rgba(56,189,248,0.14))]" />
        </div>
      </div>

      {/* Khung reticle 4 góc khóa mục tiêu (chừa khoảng an toàn dưới header dính) */}
      <div
        className="absolute bottom-[12%] left-[7%] right-[7%] top-[19%] will-change-transform md:bottom-[13%] md:left-[14%] md:right-[14%] md:top-[19%]"
        style={{ transform: `scale(${lockScale.toFixed(4)})` }}
      >
        {/* 4 góc ngắm */}
        <span className="absolute left-0 top-0 h-9 w-9 border-l-2 border-t-2 border-[#38bdf8]/80 shadow-[-2px_-2px_12px_rgba(56,189,248,0.35)]" />
        <span className="absolute right-0 top-0 h-9 w-9 border-r-2 border-t-2 border-[#38bdf8]/80 shadow-[2px_-2px_12px_rgba(56,189,248,0.35)]" />
        <span className="absolute bottom-0 left-0 h-9 w-9 border-b-2 border-l-2 border-[#38bdf8]/80 shadow-[-2px_2px_12px_rgba(56,189,248,0.35)]" />
        <span className="absolute bottom-0 right-0 h-9 w-9 border-b-2 border-r-2 border-[#38bdf8]/80 shadow-[2px_2px_12px_rgba(56,189,248,0.35)]" />

        {/* Vạch tâm 4 cạnh */}
        <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-[#7dd3fc]/50" />
        <span className="absolute bottom-0 left-1/2 h-3 w-px -translate-x-1/2 bg-[#7dd3fc]/50" />
        <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#7dd3fc]/50" />
        <span className="absolute right-0 top-1/2 h-px w-3 -translate-y-1/2 bg-[#7dd3fc]/50" />

        {/* Nhãn HUD góc trên trái */}
        <div className="absolute left-4 top-3 hidden items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#7dd3fc]/85 md:flex">
          <span className="size-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
          <span>QUALITY CHECK // LOCKED</span>
        </div>

        {/* Nhãn HUD góc trên phải */}
        <div className="absolute right-4 top-3 hidden font-mono text-[11px] tracking-[0.16em] text-white/55 md:block">
          ACC <span className="text-[#7dd3fc]">99.84%</span> · 120 FPS
        </div>

        {/* Nhãn HUD góc dưới phải */}
        <div className="absolute bottom-3 right-4 hidden items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-emerald-300/85 md:flex">
          <span className="inline-block h-px w-5 bg-emerald-400/60" />
          <span>INSPECTION: PASS</span>
        </div>
      </div>
    </div>
  );
});

/**
 * Hậu cảnh Cảnh 03 — NỀN TẢNG THIẾT BỊ & IOT - TỰ ĐỘNG HÓA:
 * Đường mạch tín hiệu công nghiệp (PLC / Sensor / IoT Bus) dạng SVG vẽ dần theo cuộn,
 * các nút thiết bị phát sáng khi xung tín hiệu đi tới.
 */
export const IotCircuitStage = memo(function IotCircuitStage({ opacity, progress, exit }: StageProps) {
  if (opacity <= 0.01) return null;

  const draw = Math.min(1, progress * 1.35);
  const scale = 0.96 + progress * 0.06 + exit * 0.22;

  const traces = [
    { d: "M 0 210 H 210 L 270 270 H 410", len: 520, node: { x: 410, y: 270, label: "SENSOR" } },
    { d: "M 0 360 H 330", len: 330, node: { x: 330, y: 360, label: "PLC BUS" } },
    { d: "M 0 510 H 210 L 270 450 H 410", len: 520, node: { x: 410, y: 450, label: "EDGE IO" } },
    { d: "M 1440 210 H 1230 L 1170 270 H 1030", len: 520, node: { x: 1030, y: 270, label: "ACTUATOR" } },
    { d: "M 1440 360 H 1110", len: 330, node: { x: 1110, y: 360, label: "IOT GW" } },
    { d: "M 1440 510 H 1230 L 1170 450 H 1030", len: 520, node: { x: 1030, y: 450, label: "SCADA" } },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden will-change-transform"
      style={{
        opacity,
        transform: `scale(${scale.toFixed(4)})`,
      }}
    >
      {/* Vầng sáng xanh công nghiệp phía sau mạch */}
      <div className="absolute size-[620px] rounded-full bg-[radial-gradient(circle,rgba(31,91,255,0.22)_0%,rgba(56,189,248,0.06)_50%,transparent_72%)] md:size-[860px]" />

      <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" className="size-full max-w-[1600px]">
        <defs>
          <linearGradient id="bkai-bus-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1f5bff" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        <circle
          cx="720"
          cy="360"
          r="235"
          fill="none"
          stroke="rgba(96,165,250,0.14)"
          strokeWidth="1"
          strokeDasharray="6 10"
          style={{
            transformOrigin: "720px 360px",
            transform: `rotate(${(progress * 90).toFixed(1)}deg)`,
          }}
        />

        {traces.map((tr, i) => {
          const offset = tr.len * (1 - draw);
          const lit = draw > 0.72;
          return (
            <g key={i}>
              <path d={tr.d} fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="1.5" />
              <path
                d={tr.d}
                fill="none"
                stroke="url(#bkai-bus-grad)"
                strokeWidth="2"
                strokeDasharray={tr.len}
                strokeDashoffset={offset}
              />
              <circle
                cx={tr.node.x}
                cy={tr.node.y}
                r={lit ? 5 : 3}
                fill={lit ? "#7dd3fc" : "rgba(148,163,184,0.35)"}
                style={{ transition: "all 300ms ease" }}
              />
              {lit && (
                <circle
                  cx={tr.node.x}
                  cy={tr.node.y}
                  r="13"
                  fill="none"
                  stroke="rgba(56,189,248,0.45)"
                  strokeWidth="1"
                />
              )}
              <text
                x={tr.node.x}
                y={tr.node.y - 14}
                textAnchor="middle"
                fill={lit ? "rgba(186,230,253,0.8)" : "rgba(148,163,184,0.3)"}
                fontSize="10"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="2"
              >
                {tr.node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
});

/**
 * Hậu cảnh Cảnh 04 — HỆ THỐNG AI-SYSTEM & AI AGENTS:
 * Mạng lưới các node AI Agent đa điểm kết nối tia sáng quanh tâm;
 * khi cuộn sang Cảnh 05 sẽ thu gom vào giữa để nhường chỗ cho Quả cầu 3D bung mở.
 */
export const AiAgentsMeshStage = memo(function AiAgentsMeshStage({ opacity, progress, exit }: StageProps) {
  if (opacity <= 0.01) return null;

  const converge = 1 - exit * 0.56;
  const rot = (progress - 0.5) * 26;
  const draw = Math.min(1, progress * 1.45);

  const nodes = [
    { x: 250, y: 170, label: "AGENT // OEE" },
    { x: 1190, y: 185, label: "AGENT // FORECAST" },
    { x: 190, y: 420, label: "" },
    { x: 1250, y: 410, label: "" },
    { x: 340, y: 580, label: "AGENT // REPORT" },
    { x: 1110, y: 575, label: "AGENT // MAINTAIN" },
    { x: 720, y: 95, label: "AI CORE" },
  ];

  const links: [number, number][] = [
    [0, 6],
    [1, 6],
    [0, 2],
    [2, 4],
    [1, 3],
    [3, 5],
    [0, 4],
    [1, 5],
    [4, 5],
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden will-change-transform"
      style={{
        opacity,
        transform: `scale(${converge.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`,
      }}
    >
      <div className="absolute size-[640px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22)_0%,rgba(56,189,248,0.08)_48%,transparent_72%)] md:size-[900px]" />

      <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" className="size-full max-w-[1600px]">
        <defs>
          <linearGradient id="bkai-agent-link" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {links.map(([aIdx, bIdx], i) => {
          const a = nodes[aIdx]!;
          const b = nodes[bIdx]!;
          const len = Math.hypot(b.x - a.x, b.y - a.y);
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="url(#bkai-agent-link)"
              strokeWidth="1.25"
              strokeDasharray={len}
              strokeDashoffset={len * (1 - draw)}
            />
          );
        })}

        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="18" fill="rgba(56,189,248,0.1)" />
            <circle cx={n.x} cy={n.y} r="9" fill="none" stroke="rgba(125,211,252,0.45)" strokeWidth="1" />
            <circle cx={n.x} cy={n.y} r="3.5" fill="#e0f2fe" />
            {n.label && (
              <text
                x={n.x}
                y={n.y - 22}
                textAnchor="middle"
                fill="rgba(186,230,253,0.78)"
                fontSize="10"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                letterSpacing="2"
              >
                {n.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
});

type ProcessStepItem = {
  readonly code: string;
  readonly title: string;
  readonly desc: string;
};

/**
 * Hậu cảnh & Hệ quỹ đạo Cảnh 05 — QUY TRÌNH CHUYỂN ĐỔI SỐ 3 BƯỚC:
 * Quỹ đạo SVG bao quanh Quả cầu 3D ở tâm, vệt năng lượng chạy theo chiều kim đồng hồ
 * qua 3 trạm vệ tinh (01 ĐÁNH GIÁ → 02 ĐÀO TẠO → 03 TƯ VẤN) và phóng tia leader line
 * mở nhãn nổi trực tiếp trên không gian 3D (không dùng card hộp truyền thống).
 */
export const OrbitalProcessStage = memo(function OrbitalProcessStage({
  opacity,
  progress,
  steps,
}: {
  opacity: number;
  progress: number;
  steps: readonly ProcessStepItem[];
}) {
  if (opacity <= 0.01) return null;

  const cx = 720;
  const cy = 400;
  const r = 285;
  const startDeg = 180;
  const sweepDeg = 212;
  const arcLen = (2 * Math.PI * r * sweepDeg) / 360;
  const drawn = Math.min(1, Math.max(0, progress));
  const arcOffset = arcLen * (1 - drawn);

  const ptAt = (deg: number, radius = r) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + Math.cos(rad) * radius, y: cy + Math.sin(rad) * radius };
  };

  const pStart = ptAt(startDeg);
  const pEnd = ptAt(startDeg + sweepDeg);
  const arcPath = `M ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${r} ${r} 0 1 1 ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)}`;
  const headPt = ptAt(startDeg + sweepDeg * drawn);

  const stations = [
    {
      deg: 180,
      threshold: 0.06,
      elbow: { x: 375, y: 400 },
      end: { x: 90, y: 400 },
      align: "left" as const,
    },
    {
      deg: 328,
      threshold: 0.52,
      elbow: { x: 1028, y: 212 },
      end: { x: 1350, y: 212 },
      align: "right" as const,
    },
    {
      deg: 392,
      threshold: 0.88,
      elbow: { x: 1028, y: 588 },
      end: { x: 1350, y: 588 },
      align: "right" as const,
    },
  ] as const;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden items-center justify-center overflow-hidden lg:flex"
      style={{ opacity }}
    >
      <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid meet" className="size-full max-h-[100svh] max-w-[1600px]">
        <defs>
          <linearGradient id="bkai-orbit-energy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <filter id="bkai-orbit-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={cx}
          cy={cy}
          r={r + 24}
          fill="none"
          stroke="rgba(125,211,252,0.14)"
          strokeWidth="1"
          strokeDasharray="2 14"
          style={{
            transformOrigin: `${cx}px ${cy}px`,
            transform: `rotate(${(drawn * 45).toFixed(1)}deg)`,
          }}
        />

        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="1" />

        <path
          d={arcPath}
          fill="none"
          stroke="url(#bkai-orbit-energy)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray={arcLen}
          strokeDashoffset={arcOffset}
          filter="url(#bkai-orbit-glow)"
        />

        {drawn > 0.02 && (
          <g>
            <circle cx={headPt.x} cy={headPt.y} r="12" fill="rgba(56,189,248,0.22)" />
            <circle cx={headPt.x} cy={headPt.y} r="4" fill="#ffffff" />
          </g>
        )}

        {stations.map((st, idx) => {
          const step = steps[idx];
          if (!step) return null;
          const anchor = ptAt(st.deg);
          const lit = drawn >= st.threshold;
          const linePath = `M ${anchor.x.toFixed(1)} ${anchor.y.toFixed(1)} L ${st.elbow.x} ${st.elbow.y} L ${st.end.x} ${st.end.y}`;
          const lineLen =
            Math.hypot(st.elbow.x - anchor.x, st.elbow.y - anchor.y) +
            Math.hypot(st.end.x - st.elbow.x, st.end.y - st.elbow.y);

          const isLeft = st.align === "left";
          const textX = st.end.x;
          const lineY = st.end.y;
          const dotX = isLeft ? textX + 4 : textX - 4;
          const stepLabelX = isLeft ? textX + 16 : textX - 16;

          return (
            <g key={step.code}>
              <path
                d={linePath}
                fill="none"
                stroke={lit ? "rgba(125,211,252,0.72)" : "rgba(148,163,184,0.16)"}
                strokeWidth={lit ? "1.35" : "1"}
                strokeDasharray={lineLen}
                strokeDashoffset={lit ? 0 : lineLen}
                style={{ transition: "stroke-dashoffset 600ms cubic-bezier(0.22,1,0.36,1), stroke 400ms ease" }}
              />
              <circle
                cx={st.end.x}
                cy={lineY}
                r={lit ? 2.5 : 0}
                fill="#7dd3fc"
                style={{ transition: "r 400ms ease" }}
              />

              <circle
                cx={anchor.x}
                cy={anchor.y}
                r={lit ? 16 : 9}
                fill={lit ? "rgba(56,189,248,0.16)" : "transparent"}
                stroke={lit ? "rgba(125,211,252,0.7)" : "rgba(148,163,184,0.3)"}
                strokeWidth="1"
                style={{ transition: "all 450ms ease" }}
              />
              <circle
                cx={anchor.x}
                cy={anchor.y}
                r={lit ? 5 : 3}
                fill={lit ? "#e0f2fe" : "rgba(148,163,184,0.45)"}
                style={{ transition: "all 450ms ease" }}
              />

              <g
                style={{
                  opacity: lit ? 1 : 0.3,
                  transition: "opacity 450ms ease",
                }}
              >
                <circle
                  cx={dotX}
                  cy={lineY - 49}
                  r="3"
                  fill={lit ? "#38bdf8" : "rgba(255,255,255,0.25)"}
                />
                <text
                  x={stepLabelX}
                  y={lineY - 45}
                  textAnchor={isLeft ? "start" : "end"}
                  fill={lit ? "#7dd3fc" : "rgba(255,255,255,0.4)"}
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  letterSpacing="2.4"
                >
                  STEP {step.code}
                </text>
                <text
                  x={textX}
                  y={lineY - 15}
                  textAnchor={isLeft ? "start" : "end"}
                  fill="#ffffff"
                  fontSize="23"
                  fontWeight="600"
                  fontFamily="'Be Vietnam Pro', ui-sans-serif, system-ui, sans-serif"
                  letterSpacing="0.8"
                >
                  {step.title}
                </text>
                <text
                  x={textX}
                  y={lineY + 24}
                  textAnchor={isLeft ? "start" : "end"}
                  fill="#AEB9D6"
                  fontSize="14.5"
                  fontWeight="400"
                  fontFamily="'Be Vietnam Pro', ui-sans-serif, system-ui, sans-serif"
                >
                  {step.desc}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
});
