import { preload } from "react-dom";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import homeVideo from "@/assets/videos/home-video-lastest-final-noaudio.mp4";
import {
  AiAgentsMeshStage,
  IotCircuitStage,
  OrbitalProcessStage,
  VisionHudStage,
} from "@/components/site/HeroPillarStages";
import { OrbitalNetworkCanvas } from "@/components/site/OrbitalNetworkCanvas";
import { SplitText } from "@/components/site/SplitText";
import { useI18n } from "@/lib/i18n";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const bell = (v: number, center: number, halfWidth: number) => {
  const d = Math.abs(v - center) / halfWidth;
  return d >= 1 ? 0 : Math.cos(d * Math.PI * 0.5) ** 2;
};

/**
 * Scrollytelling 5 cảnh cho Hero trang chủ:
 * - Video nền từ `src/assets/videos/home-video-lastest-final.mp4` phát chậm 0.6x, kết hợp zoom + pan + depth theo cuộn.
 * - Cảnh 01: Tổng quan ("Xây dựng nền tảng vận hành thông minh").
 * - Cảnh 02 -> 04: 3 tiêu đề lớn lần lượt hiện ra theo cuộn (AI-VISION QC -> Nền tảng thiết bị & IoT -> AI-System & AI Agents).
 * - Cảnh 05: Tinh gọn – Trí tuệ – Bứt phá cùng quả cầu 3D phóng mở.
 * - Chỉ báo 01..05 dạng thanh hairline tối giản tự chạy tiến độ theo cuộn.
 */
export function HeroScrollytelling() {
  const { t, lp } = useI18n();
  // Ảnh poster là phần tử LCP của trang chủ: báo trình duyệt tải sớm với ưu tiên cao.
  preload("/video/hero-poster.jpg", { as: "image", fetchPriority: "high" });
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);

  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduce = () => {
      setReduced(mq.matches);
      if (mq.matches && videoRef.current) {
        videoRef.current.pause();
        setPaused(true);
      }
    };
    syncReduce();
    mq.addEventListener("change", syncReduce);
    return () => mq.removeEventListener("change", syncReduce);
  }, []);

  // Tự phát (tốc độ chậm 0.6x) / tạm dừng video khi Hero vào hoặc ra khỏi khung nhìn
  useEffect(() => {
    const v = videoRef.current;
    const track = trackRef.current;
    if (!v || !track || reduced) return;

    const applyRate = () => {
      v.defaultPlaybackRate = 0.6;
      v.playbackRate = 0.6;
    };
    applyRate();
    v.addEventListener("loadedmetadata", applyRate);
    v.addEventListener("play", applyRate);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (userPaused.current) return;
        if (entry?.isIntersecting) {
          applyRate();
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.02 },
    );
    io.observe(track);
    return () => {
      v.removeEventListener("loadedmetadata", applyRate);
      v.removeEventListener("play", applyRate);
      io.disconnect();
      v.pause();
    };
  }, [reduced]);

  // Cảnh 01 đứng yên. Khi người xem cuộn xuống (> 40px trong Hero), Hero chuyển sang AI-Vision
  // rồi tự chạy 02 -> 03 -> 04 -> 05 theo thời gian, giữ Cảnh 05 rồi mờ về Cảnh 02 và lặp lại.
  // Cuộn ngược lên đầu trang thì về lại Cảnh 01.
  // Tạm dừng khi Hero rời màn hình, khi tab ẩn, hoặc khi người xem bấm nút tạm dừng.
  const runningRef = useRef(true);
  const [fade, setFade] = useState(0);
  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced) return;

    const START = 0.04;
    // Đoạn mở đầu (chạy một lần khi vừa cuộn): Cảnh 01 -> AI-Vision
    const intro: [number, number, number] = [START, 0.29, 1100];
    // Vòng lặp: [từ, tới, thời lượng ms] — đoạn "giữ" có từ === tới
    const loop: [number, number, number][] = [
      [0.29, 0.29, 1900], // AI-Vision
      [0.29, 0.49, 1100],
      [0.49, 0.49, 1900], // Thiết bị & IoT
      [0.49, 0.69, 1100],
      [0.69, 0.69, 1900], // AI-System
      [0.69, 0.97, 2000], // vào Cảnh 05 + thắp sáng 3 bước
      [0.97, 0.97, 3600], // Cảnh 05
    ];
    const loopTotal = loop.reduce((n, seg) => n + seg[2], 0);
    const FADE_MS = 400;
    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const lerpSeg = ([from, to, dur]: [number, number, number], t: number) =>
      from + (to - from) * ease(dur ? Math.min(1, t / dur) : 1);
    const atLoop = (ms: number) => {
      let t = ms;
      for (const seg of loop) {
        if (t <= seg[2]) return lerpSeg(seg, t);
        t -= seg[2];
      }
      return loop[loop.length - 1]![1];
    };

    let visible = true;
    let started = false;
    // Chỉ bắt đầu khi người xem tự cuộn (lăn chuột / vuốt / phím), không tính trình duyệt tự khôi phục vị trí cuộn.
    let userScrolled = false;
    const markUser = () => {
      userScrolled = true;
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "End", " ", "Spacebar"].includes(e.key)) userScrolled = true;
    };
    window.addEventListener("wheel", markUser, { passive: true });
    window.addEventListener("touchmove", markUser, { passive: true });
    window.addEventListener("keydown", onKey);
    let introT = 0;
    let elapsed = 0;
    let last = 0;
    let raf = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(600, now - last) : 0;
      last = now;

      const scrolledIn = userScrolled && window.scrollY > 40;
      if (!scrolledIn) {
        if (window.scrollY <= 40) userScrolled = false;
        if (started) {
          started = false;
          introT = 0;
          elapsed = 0;
          setFade(0);
          setProgress(START);
        }
        return;
      }
      if (!started) started = true;
      if (!visible || document.hidden || !runningRef.current) return;

      if (introT < intro[2]) {
        introT += dt;
        setProgress(lerpSeg(intro, introT));
        return;
      }
      elapsed += dt;
      if (elapsed >= loopTotal + FADE_MS * 2) elapsed = 0;
      if (elapsed > loopTotal) {
        // mờ ra ở cuối Cảnh 05, đổi về AI-Vision rồi hiện lại
        const k = (elapsed - loopTotal) / FADE_MS;
        setFade(k < 1 ? k : 2 - k);
        setProgress(k < 1 ? atLoop(loopTotal) : loop[0]![0]);
      } else {
        setFade(0);
        setProgress(atLoop(elapsed));
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.15 },
    );
    io.observe(track);
    setProgress(START);
    raf = requestAnimationFrame(tick);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", markUser);
      window.removeEventListener("touchmove", markUser);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduced]);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      runningRef.current = true;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      userPaused.current = true;
      runningRef.current = false;
      v.pause();
      setPaused(true);
    }
  };

  const scrollToNextSection = () => {
    document.getElementById("gioi-thieu")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  // Xác định cảnh hiện tại (0..4) cho SplitText & indicator
  const act = reduced
    ? 0
    : progress < 0.2
      ? 0
      : progress < 0.4
        ? 1
        : progress < 0.6
          ? 2
          : progress < 0.8
            ? 3
            : 4;
  const act0State = !mounted ? "enter" : act === 0 ? "enter" : "exit";
  const actLastState = act === 4 ? "enter" : "hidden";

  // ===== Nội suy liên tục cho chuyển cảnh 01 -> 02 -> 03 -> 04 -> 05 =====
  // 01 rời đi (0.12 -> 0.22): camera đẩy tới (scale lên, trôi lên, mờ dần)
  const act0Out = reduced ? 0 : range(progress, 0.12, 0.22);
  const act0Opacity = 1 - act0Out;
  const act0Scale = 1 + act0Out * 0.08;
  const act0Y = -act0Out * 56;
  const act0Blur = act0Out * 8;

  // 3 cảnh tiêu đề giải pháp (02, 03, 04): bay xuyên chiều sâu 3D (0.72 -> 1.0 -> 1.42) + hậu cảnh sống riêng
  const pillarWindows = [
    { inA: 0.17, inB: 0.25, outA: 0.34, outB: 0.42 },
    { inA: 0.37, inB: 0.45, outA: 0.54, outB: 0.62 },
    { inA: 0.57, inB: 0.65, outA: 0.74, outB: 0.82 },
  ] as const;

  const pillarMotion = pillarWindows.map((w, idx) => {
    const stepAct = idx + 1;
    const pIn = reduced ? 0 : range(progress, w.inA, w.inB);
    const pOut = reduced ? 0 : range(progress, w.outA, w.outB);
    const localP = reduced ? 0 : range(progress, w.inA, w.outA);
    return {
      state: (act === stepAct ? "enter" : act > stepAct ? "exit" : "hidden") as
        "enter" | "exit" | "hidden",
      opacity: pIn * (1 - pOut),
      scale: 0.72 + pIn * 0.28 + pOut * 0.42,
      y: (1 - pIn) * 28 - pOut * 16,
      watermarkScale: 0.84 + localP * 0.16 + pOut * 0.22,
      localP,
      pOut,
    };
  });

  // 05 đi vào (0.77 -> 0.87) + luồng năng lượng thắp sáng 3 bước CĐS (0.81 -> 0.96)
  const actLastIn = reduced ? 0 : range(progress, 0.77, 0.87);
  const actLastOpacity = actLastIn;
  const actLastScale = 0.86 + actLastIn * 0.14;
  const actLastY = (1 - actLastIn) * 36;
  const actLastStepProgress = reduced ? 1 : range(progress, 0.81, 0.96);

  // Luồng sáng quét chuyển cảnh tại các mốc giao nhau (0.20, 0.40, 0.60, 0.80)
  const sweepOpacity = reduced
    ? 0
    : Math.max(
        bell(progress, 0.2, 0.08),
        bell(progress, 0.4, 0.08),
        bell(progress, 0.6, 0.08),
        bell(progress, 0.8, 0.08),
      );

  // Chuyển động video nền liên tục theo cuộn (zoom + pan ngang nhẹ + đổi độ tối)
  const videoScale = reduced ? 1.02 : 1.02 + progress * 0.18;
  const videoPanX = reduced ? 0 : -progress * 28;
  const videoDim = reduced ? 0.5 : 0.44 + progress * 0.38;

  // Quả cầu 3D Cảnh 05: bung mở liên tục theo cuộn từ 0.75 -> 0.90
  const globeIn = reduced ? 0 : range(progress, 0.75, 0.9);
  const globeScale = 0.52 + globeIn * 0.48;
  const globeY = (1 - globeIn) * 64;

  return (
    <section
      id="tong-quan"
      ref={trackRef}
      className={
        reduced
          ? "relative bg-navy-deep text-on-navy"
          : "relative h-[220svh] bg-navy-deep text-on-navy"
      }
    >
      <div
        className={
          reduced
            ? "relative flex min-h-[calc(100svh-120px)] items-center overflow-hidden"
            : "sticky top-0 flex h-[100svh] w-full items-center overflow-hidden [contain:layout_style]"
        }
      >
        {/* Lớp 1: Video nền (0.6x) zoom + pan mượt theo cuộn */}
        <div
          aria-hidden="true"
          className="absolute inset-0 origin-[60%_50%] will-change-transform"
          style={{
            transform: `translate3d(${videoPanX.toFixed(1)}px, 0, 0) scale(${videoScale.toFixed(4)})`,
          }}
        >
          <video
            ref={videoRef}
            src={reduced ? undefined : homeVideo}
            poster="/video/hero-poster.jpg"
            muted
            loop
            playsInline
            autoPlay={!reduced}
            preload="auto"
            className="absolute inset-0 size-full object-cover object-[62%_center]"
          />
        </div>

        {/* Lớp 2: Scrim & bầu không khí tối dần theo chiều sâu */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(6,19,46,0.92) 0%, rgba(6,19,46,0.72) 38%, rgba(6,19,46,0.28) 72%, rgba(6,19,46,0.45) 100%)",
            opacity: Math.max(0.35, act0Opacity),
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-navy-deep"
          style={{ opacity: videoDim }}
        />

        {/* Lớp 2.5: Luồng sáng chuyển cảnh (light flare) bùng lên tại các điểm giao giữa các cảnh */}
        {!reduced && sweepOpacity > 0.01 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ opacity: sweepOpacity * 0.85 }}
          >
            <div
              className="h-[520px] w-[920px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.34)_0%,rgba(31,91,255,0.18)_38%,transparent_72%)] will-change-transform"
              style={{ transform: `scale(${(0.75 + sweepOpacity * 0.65).toFixed(3)})` }}
            />
          </div>
        )}

        {/* Lớp 3: 3 hậu cảnh sống riêng biệt cho từng tầng giải pháp (Vision HUD -> Mạch IoT -> Mạng AI Agents) */}
        {!reduced && (
          <>
            <VisionHudStage
              opacity={pillarMotion[0]!.opacity}
              progress={pillarMotion[0]!.localP}
              exit={pillarMotion[0]!.pOut}
            />
            <IotCircuitStage
              opacity={pillarMotion[1]!.opacity}
              progress={pillarMotion[1]!.localP}
              exit={pillarMotion[1]!.pOut}
            />
            <AiAgentsMeshStage
              opacity={pillarMotion[2]!.opacity}
              progress={pillarMotion[2]!.localP}
              exit={pillarMotion[2]!.pOut}
            />
          </>
        )}

        {/* Lớp 4: Quả cầu mạng lưới dữ liệu 3D + Quỹ đạo 3 bước CĐS xoay quanh tâm (Cảnh 5) */}
        {!reduced && globeIn > 0.01 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{
              opacity: globeIn,
              transform: `translate3d(0, ${globeY.toFixed(1)}px, 0) scale(${globeScale.toFixed(3)})`,
            }}
          >
            <OrbitalNetworkCanvas active={globeIn > 0.05} />
          </div>
        )}
        {!reduced && (
          <OrbitalProcessStage
            opacity={actLastOpacity}
            progress={actLastStepProgress}
            steps={t.hero.act2Steps}
          />
        )}

        {/* ================= CẢNH 1: TỔNG QUAN ================= */}
        <div
          className={`container-bk relative z-10 w-full will-change-transform ${
            act0Opacity > 0.05 ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{
            opacity: act0Opacity,
            transform: `translate3d(0, ${act0Y.toFixed(1)}px, 0) scale(${act0Scale.toFixed(4)})`,
            filter: act0Blur > 0.1 ? `blur(${act0Blur.toFixed(1)}px)` : undefined,
          }}
        >
          <div className="max-w-[680px]">
            <h1 className="text-[38px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[48px] md:text-[62px]">
              <span className="block">
                <SplitText text={t.hero.act0Line1} state={act0State} staggerMs={20} />
              </span>
              {/* khoảng trắng để text heading đọc thành hai từ tách biệt (không ảnh hưởng hiển thị) */}{" "}
              <span className="block">
                <SplitText
                  text={t.hero.act0Line2}
                  state={act0State}
                  staggerMs={20}
                  baseDelayMs={180}
                  charClassName="gradient-ramp"
                />
              </span>
            </h1>
            <p className="mt-6 max-w-[540px] text-[16px] leading-[1.68] text-on-navy-soft md:min-h-[86px] md:text-[17px]">
              {t.hero.act0Desc}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={lp("/lien-he")}
                className="inline-flex min-w-[176px] items-center justify-center whitespace-nowrap rounded-full bg-background px-6 py-3 text-[15px] font-medium text-foreground transition-all hover:-translate-y-0.5 hover:bg-accent"
              >
                {t.common.bookSurvey}
              </Link>
              <Link
                to={lp("/giai-phap")}
                className="inline-flex min-w-[176px] items-center justify-center whitespace-nowrap rounded-full border border-on-navy/50 px-6 py-3 text-[15px] font-medium text-on-navy backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-on-navy/10"
              >
                {t.common.viewSolutions}
              </Link>
            </div>
          </div>
        </div>

        {/* ================= CẢNH 2, 3, 4: 3 TITLE GIẢI PHÁP BAY XUYÊN CHIỀU SÂU 3D ================= */}
        {!reduced &&
          t.hero.pillarSteps.map((step, idx) => {
            const m = pillarMotion[idx]!;
            if (m.opacity <= 0.005) return null;
            return (
              <div
                key={step.code}
                className={`container-bk absolute inset-x-0 z-10 flex flex-col items-center text-center will-change-transform ${
                  m.opacity > 0.05 ? "pointer-events-auto" : "pointer-events-none"
                }`}
                style={{
                  opacity: m.opacity,
                  transform: `translate3d(0, ${m.y.toFixed(1)}px, 0) scale(${m.scale.toFixed(4)})`,
                }}
              >
                {/* Số nền khổng lồ tạo chiều sâu parallax phía sau tiêu đề */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -z-10 select-none font-mono text-[190px] font-bold leading-none tracking-[-0.06em] text-transparent sm:text-[260px] md:text-[340px]"
                  style={{
                    WebkitTextStroke: "1px rgba(125, 211, 252, 0.11)",
                    transform: `translate3d(-50%, -50%, 0) scale(${m.watermarkScale.toFixed(4)})`,
                  }}
                >
                  {step.code}
                </span>

                <h2 className="max-w-[1120px] text-[30px] font-semibold leading-[1.22] tracking-[-0.025em] sm:text-[42px] md:text-[50px] lg:text-[58px]">
                  <span className="block md:whitespace-nowrap">
                    <SplitText text={step.line1} state={m.state} staggerMs={12} />
                  </span>
                  {step.line2 && (
                    <span className="block md:whitespace-nowrap">
                      <SplitText
                        text={step.line2}
                        state={m.state}
                        staggerMs={14}
                        baseDelayMs={110}
                        charClassName="gradient-ramp"
                      />
                    </span>
                  )}
                </h2>
                {step.subtitle && (
                  <p className="mt-5 max-w-[620px] text-balance text-[16px] font-medium leading-[1.5] text-[#7dd3fc] sm:text-[18px] md:text-[20px]">
                    {step.subtitle}
                  </p>
                )}
                <p className="mt-3.5 max-w-[580px] text-balance text-[15px] leading-[1.68] text-on-navy-soft sm:text-[16px] md:text-[18px]">
                  {step.desc}
                </p>
              </div>
            );
          })}

        {/* ================= CẢNH 5: QUY TRÌNH CHUYỂN ĐỔI SỐ 3 BƯỚC ================= */}
        {!reduced && actLastOpacity > 0.005 && (
          <div
            className={`container-bk absolute inset-x-0 z-10 flex flex-col items-center text-center will-change-transform ${
              actLastOpacity > 0.05 ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{
              opacity: actLastOpacity,
              transform: `translate3d(0, ${actLastY.toFixed(1)}px, 0) scale(${actLastScale.toFixed(4)})`,
            }}
          >
            <p className="mb-3 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7dd3fc] sm:text-[12px]">
              <span className="h-px w-6 bg-[#38bdf8]/60" />
              <span>{t.hero.act2Eyebrow}</span>
              <span className="h-px w-6 bg-[#38bdf8]/60" />
            </p>
            {/* Dòng 2 dài (EN "TRANSFORMATION" ≈ 9.4em) phải nằm gọn trong vòng quỹ đạo:
                đường kính vòng = min(39.6vw, 71.25svh), nên cỡ chữ co theo cả chiều rộng lẫn chiều cao. */}
            <h2
              className={`max-w-[780px] text-[30px] font-semibold leading-[1.22] tracking-[-0.025em] sm:text-[40px] ${
                t.hero.act2Line2.length > 13
                  ? "lg:text-[length:min(52px,3.4vw,6.2svh)]"
                  : "lg:text-[44px] xl:text-[52px]"
              }`}
            >
              <span className="block sm:whitespace-nowrap">
                <SplitText text={t.hero.act2Line1} state={actLastState} staggerMs={14} />
              </span>{" "}
              <span className="block sm:whitespace-nowrap">
                <SplitText
                  text={t.hero.act2Line2}
                  state={actLastState}
                  staggerMs={16}
                  baseDelayMs={120}
                  charClassName="gradient-ramp"
                />
              </span>
            </h2>

            {/* Trục quỹ đạo dọc tối giản cho màn hình nhỏ (< lg); desktop đã hiển thị quỹ đạo 360° quanh Quả cầu 3D */}
            <div className="relative mt-7 flex w-full max-w-[340px] flex-col gap-4 pl-7 text-left lg:hidden">
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-[7px] top-2 w-px bg-white/15"
              />
              <span
                aria-hidden="true"
                className="absolute left-[7px] top-2 w-px origin-top bg-[linear-gradient(180deg,#38bdf8,#818cf8)] shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                style={{
                  height: "calc(100% - 16px)",
                  transform: `scaleY(${actLastStepProgress.toFixed(3)})`,
                }}
              />
              {t.hero.act2Steps.map((step, idx) => {
                const lit = actLastStepProgress >= idx * 0.34;
                return (
                  <div
                    key={step.code}
                    className={`relative transition-opacity duration-500 ${lit ? "opacity-100" : "opacity-40"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 top-1.5 size-3.5 rounded-full border transition-all duration-500 ${
                        lit
                          ? "border-[#7dd3fc] bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.9)]"
                          : "border-white/25 bg-navy-deep"
                      }`}
                    />
                    <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#7dd3fc]">
                      STEP {step.code}
                    </p>
                    <p className="text-[16px] font-semibold tracking-[0.03em] text-white">
                      {step.title}
                    </p>
                    <p className="text-[13px] text-on-navy-soft">{step.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-8">
              <Link
                to={lp("/lien-he")}
                className="inline-flex min-w-[176px] items-center justify-center whitespace-nowrap rounded-full bg-background px-6 py-3 text-[15px] font-medium text-foreground transition-all hover:-translate-y-0.5 hover:bg-accent"
              >
                {t.common.bookSurvey}
              </Link>
              <button
                type="button"
                onClick={scrollToNextSection}
                className="inline-flex min-w-[176px] items-center justify-center whitespace-nowrap rounded-full border border-on-navy/50 px-6 py-3 text-[15px] font-medium text-on-navy backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-on-navy/10"
              >
                {t.hero.exploreBkai}
              </button>
            </div>
          </div>
        )}

        {/* Lớp mờ khi vòng tự chạy quay về Cảnh 01 */}
        {fade > 0.001 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[15] bg-navy-deep"
            style={{ opacity: fade }}
          />
        )}

        {/* Thanh chân Hero: chuyển dần xuống section tiếp theo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(6,19,46,0.92))]"
        />

        {/* Nút cuộn xuống với mũi tên nhún nhảy */}
        {!reduced && (
          <button
            type="button"
            onClick={scrollToNextSection}
            className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-on-navy-soft/80 transition-colors hover:text-white"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
              {t.common.exploreMore}
            </span>
            <span className="flex flex-col items-center -space-y-2">
              <svg
                viewBox="0 0 16 10"
                className="bkai-scroll-chevron h-2.5 w-4 fill-none stroke-current"
                strokeWidth="1.6"
              >
                <path d="M2 2l6 6 6-6" />
              </svg>
              <svg
                viewBox="0 0 16 10"
                className="bkai-scroll-chevron h-2.5 w-4 fill-none stroke-current"
                style={{ animationDelay: "180ms" }}
                strokeWidth="1.6"
              >
                <path d="M2 2l6 6 6-6" />
              </svg>
            </span>
          </button>
        )}

        {/* Nút tạm dừng / phát video nền */}
        <button
          type="button"
          onClick={toggleVideo}
          aria-label={paused ? t.common.playVideo : t.common.pauseVideo}
          className="absolute bottom-5 right-5 z-20 grid size-9 place-items-center rounded-full border border-on-navy/30 bg-navy-deep/45 text-on-navy backdrop-blur transition-colors hover:bg-navy-deep/75 motion-reduce:hidden"
        >
          {paused ? (
            <svg viewBox="0 0 16 16" className="size-3.5 fill-current">
              <path d="M4 2.5v11l9-5.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="size-3.5 fill-current">
              <path d="M4 2h3v12H4zM9 2h3v12H9z" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
