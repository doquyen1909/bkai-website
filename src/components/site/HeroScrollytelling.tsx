import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import homeVideo from "@/assets/videos/home-video.mp4";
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
 * Scrollytelling 3 cảnh cho Hero trang chủ:
 * - Video nền từ `src/assets/videos/home-video.mp4` phát chậm 0.6x, kết hợp zoom + pan + depth theo cuộn.
 * - Chuyển cảnh 01 -> 02 -> 03 nội suy liên tục theo tiến độ cuộn (camera push-through, light-sweep,
 *   vòng tròn kỹ thuật xoay theo cuộn, quả cầu 3D phóng mở mượt, chữ tách ký tự SplitText).
 * - Chỉ báo 01 / 02 / 03 dạng thanh hairline tối giản tự chạy tiến độ theo cuộn (không dùng card/pill).
 */
export function HeroScrollytelling() {
  const { t } = useI18n();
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

  // Theo dõi tiến độ cuộn 0 -> 1 trong track 310svh (rAF, passive, nội suy mượt)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = clamp01(-rect.top / scrollable);
      setProgress(raw);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  const jumpToAct = (actIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.offsetTop;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targets = [0, 0.5, 0.9];
    const targetY = top + scrollable * (targets[actIndex] ?? 0);
    window.scrollTo({ top: targetY, behavior: reduced ? "auto" : "smooth" });
  };

  const scrollToNextSection = () => {
    document.getElementById("gioi-thieu")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  // Xác định cảnh hiện tại cho SplitText & indicator
  const act = reduced ? 0 : progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
  const act0State = !mounted ? "enter" : act === 0 ? "enter" : "exit";
  const act1State = act === 1 ? "enter" : act > 1 ? "exit" : "hidden";
  const act2State = act === 2 ? "enter" : "hidden";

  // ===== Nội suy liên tục cho chuyển cảnh 01 -> 02 -> 03 =====
  // 01 rời đi (0.20 -> 0.38): camera đẩy tới (scale lên, trôi lên, mờ dần)
  const act0Out = reduced ? 0 : range(progress, 0.2, 0.36);
  const act0Opacity = 1 - act0Out;
  const act0Scale = 1 + act0Out * 0.08;
  const act0Y = -act0Out * 56;
  const act0Blur = act0Out * 8;

  // 02 đi vào (0.30 -> 0.42) và rời đi (0.58 -> 0.72)
  const act1In = reduced ? 0 : range(progress, 0.3, 0.42);
  const act1Out = reduced ? 0 : range(progress, 0.58, 0.7);
  const act1Opacity = act1In * (1 - act1Out);
  const act1Scale = 0.94 + act1In * 0.06 - act1Out * 0.08;
  const act1Y = (1 - act1In) * 52 - act1Out * 52;
  const act1Blur = (1 - act1In) * 6 + act1Out * 8;

  // 03 đi vào (0.64 -> 0.78)
  const act2In = reduced ? 0 : range(progress, 0.64, 0.78);
  const act2Opacity = act2In;
  const act2Scale = 0.92 + act2In * 0.08;
  const act2Y = (1 - act2In) * 56;
  const act2Blur = (1 - act2In) * 6;

  // Luồng sáng quét chuyển cảnh tại mốc giao nhau 01->02 (0.33) và 02->03 (0.67)
  const flash01 = reduced ? 0 : bell(progress, 0.33, 0.14);
  const flash12 = reduced ? 0 : bell(progress, 0.67, 0.14);
  const sweepOpacity = Math.max(flash01, flash12);

  // Chuyển động video nền liên tục theo cuộn (zoom + pan ngang nhẹ + đổi độ tối)
  const videoScale = reduced ? 1.02 : 1.02 + progress * 0.18;
  const videoPanX = reduced ? 0 : -progress * 28;
  const videoDim = reduced ? 0.5 : 0.44 + progress * 0.38;

  // Vòng tròn đồng tâm Cảnh 2: phóng lên + xoay liên tục theo cuộn, rồi thu vào tâm khi sang Cảnh 3
  const ringOpacity = reduced ? 0 : act1In * (1 - act1Out * 0.75);
  const ringScale = 0.55 + act1In * 0.45 - act1Out * 0.35;
  const ringRot = progress * 220;

  // Quả cầu 3D Cảnh 3: bung mở liên tục theo cuộn từ 0.60 -> 0.84
  const globeIn = reduced ? 0 : range(progress, 0.6, 0.84);
  const globeScale = 0.52 + globeIn * 0.48;
  const globeY = (1 - globeIn) * 64;

  // Tiến độ đường kẻ nối 3 bước ở Cảnh 2 (0 -> 1 trong khoảng 0.36 -> 0.62)
  const stepLineProgress = reduced ? 1 : range(progress, 0.36, 0.62);

  // Tiến độ riêng từng đoạn trên thanh chapter 01 / 02 / 03
  const chapterFill = [
    reduced ? 1 : range(progress, 0, 0.34),
    reduced ? 0 : range(progress, 0.34, 0.68),
    reduced ? 0 : range(progress, 0.68, 1),
  ];

  return (
    <section
      id="tong-quan"
      ref={trackRef}
      className={reduced ? "relative bg-navy-deep text-on-navy" : "relative h-[310svh] bg-navy-deep text-on-navy"}
    >
      <div
        className={
          reduced
            ? "relative flex min-h-[calc(100svh-120px)] items-center overflow-hidden"
            : "sticky top-0 flex h-[100svh] w-full items-center overflow-hidden"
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

        {/* Lớp 2.5: Luồng sáng chuyển cảnh (light flare) bùng lên đúng điểm giao 01->02 và 02->03 */}
        {!reduced && sweepOpacity > 0.01 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ opacity: sweepOpacity * 0.85 }}
          >
            <div
              className="h-[520px] w-[920px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.38)_0%,rgba(31,91,255,0.22)_42%,transparent_72%)] blur-2xl"
              style={{ transform: `scale(${(0.75 + sweepOpacity * 0.65).toFixed(3)})` }}
            />
          </div>
        )}

        {/* Lớp 3: Vòng tròn kỹ thuật đồng tâm xoay theo cuộn (Cảnh 2) */}
        {!reduced && ringOpacity > 0.01 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
            style={{
              opacity: ringOpacity,
              transform: `scale(${ringScale.toFixed(3)})`,
            }}
          >
            <div className="absolute size-[560px] rounded-full bg-[radial-gradient(circle,rgba(31,91,255,0.26)_0%,rgba(14,165,233,0.08)_48%,transparent_70%)] md:size-[760px]" />
            <div
              className="absolute size-[420px] rounded-full border border-dashed border-[#60a5fa]/30 md:size-[580px]"
              style={{ transform: `rotate(${ringRot.toFixed(1)}deg)` }}
            />
            <div
              className="absolute size-[300px] rounded-full border border-[#38bdf8]/25 md:size-[420px]"
              style={{ transform: `rotate(${(-ringRot * 1.4).toFixed(1)}deg)` }}
            />
            <div className="absolute size-[190px] rounded-full border border-white/12 md:size-[270px]" />
          </div>
        )}

        {/* Lớp 4: Quả cầu mạng lưới dữ liệu 3D phóng mở liên tục theo cuộn (Cảnh 3) */}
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
                to="/lien-he"
                className="inline-flex min-w-[176px] items-center justify-center whitespace-nowrap rounded-full bg-background px-6 py-3 text-[15px] font-medium text-foreground transition-all hover:-translate-y-0.5 hover:bg-accent"
              >
                {t.common.bookSurvey}
              </Link>
              <Link
                to="/giai-phap"
                className="inline-flex min-w-[176px] items-center justify-center whitespace-nowrap rounded-full border border-on-navy/50 px-6 py-3 text-[15px] font-medium text-on-navy backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-on-navy/10"
              >
                {t.common.viewSolutions}
              </Link>
            </div>
          </div>
        </div>

        {/* ================= CẢNH 2: CHUẨN HÓA TRƯỚC, SỐ HÓA SAU ================= */}
        {!reduced && (
          <div
            className={`container-bk absolute inset-x-0 z-10 flex flex-col items-center text-center will-change-transform ${
              act1Opacity > 0.05 ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{
              opacity: act1Opacity,
              transform: `translate3d(0, ${act1Y.toFixed(1)}px, 0) scale(${act1Scale.toFixed(4)})`,
              filter: act1Blur > 0.1 ? `blur(${act1Blur.toFixed(1)}px)` : undefined,
            }}
          >
            <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.18em] text-[#7dd3fc]">
              {t.hero.act1Eyebrow}
            </p>
            <h2 className="max-w-[820px] text-[36px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[48px] md:text-[64px]">
              <span className="block">
                <SplitText text={t.hero.act1Line1} state={act1State} staggerMs={20} />
              </span>
              <span className="block">
                <SplitText
                  text={t.hero.act1Line2}
                  state={act1State}
                  staggerMs={24}
                  baseDelayMs={160}
                  charClassName="gradient-ramp"
                />
              </span>
            </h2>
            <p className="mt-6 max-w-[600px] text-[16px] leading-[1.68] text-on-navy-soft md:min-h-[60px] md:text-[18px]">
              {t.hero.act1Desc}
            </p>

            {/* Lộ trình 3 bước tối giản dạng đường kẻ ngang (không dùng card/pill) */}
            <div className="relative mt-11 w-full max-w-[760px] pt-5">
              <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[6px] h-px bg-white/15" />
              <div
                aria-hidden="true"
                className="absolute left-[10%] top-[6px] h-px origin-left bg-[linear-gradient(90deg,#38bdf8,#60a5fa,#818cf8)] shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                style={{ width: `${(80 * stepLineProgress).toFixed(1)}%` }}
              />
              <div className="grid grid-cols-3 gap-4">
                {t.hero.processSteps.map((step, idx) => {
                  const threshold = idx * 0.42;
                  const lit = stepLineProgress >= threshold;
                  return (
                    <div key={step.code} className="relative flex flex-col items-center">
                      <span
                        className={`-mt-[19px] mb-4 block size-2.5 rounded-full transition-all duration-500 ${
                          lit
                            ? "scale-110 bg-[#7dd3fc] shadow-[0_0_14px_rgba(125,211,252,0.95)]"
                            : "bg-white/25"
                        }`}
                      />
                      <span
                        className={`text-[11px] font-semibold tracking-[0.18em] transition-colors duration-500 ${
                          lit ? "text-[#7dd3fc]" : "text-white/35"
                        }`}
                      >
                        {step.code}
                      </span>
                      <span
                        className={`mt-1.5 min-h-[42px] max-w-[200px] text-[13px] leading-[1.45] transition-colors duration-500 md:text-[14px] ${
                          lit ? "text-white" : "text-on-navy-soft/50"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================= CẢNH 3: TINH GỌN – TRÍ TUỆ – BỨT PHÁ ================= */}
        {!reduced && (
          <div
            className={`container-bk absolute inset-x-0 z-10 flex flex-col items-center text-center will-change-transform ${
              act2Opacity > 0.05 ? "pointer-events-auto" : "pointer-events-none"
            }`}
            style={{
              opacity: act2Opacity,
              transform: `translate3d(0, ${act2Y.toFixed(1)}px, 0) scale(${act2Scale.toFixed(4)})`,
              filter: act2Blur > 0.1 ? `blur(${act2Blur.toFixed(1)}px)` : undefined,
            }}
          >
            <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.18em] text-[#93c5fd]">
              {t.hero.act2Eyebrow}
            </p>
            <h2 className="max-w-[860px] text-[36px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[48px] md:text-[64px]">
              <span className="block">
                <SplitText text={t.hero.act2Line1} state={act2State} staggerMs={18} />
              </span>
              <span className="block">
                <SplitText
                  text={t.hero.act2Line2}
                  state={act2State}
                  staggerMs={28}
                  baseDelayMs={200}
                  charClassName="gradient-ramp"
                />
              </span>
            </h2>
            <p className="mt-6 max-w-[580px] text-[16px] leading-[1.68] text-on-navy-soft md:min-h-[60px] md:text-[18px]">
              {t.hero.act2Desc}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/lien-he"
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

        {/* Thanh chân Hero: chuyển dần xuống section tiếp theo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(6,19,46,0.92))]"
        />

        {/* Thanh chương 01 / 02 / 03 dạng hairline tối giản (không card/pill), chạy tiến độ liên tục */}
        {!reduced && (
          <nav
            aria-label={t.hero.chapterAria}
            className="absolute bottom-6 left-6 z-20 hidden items-end gap-7 sm:flex md:left-10"
          >
            {t.hero.acts.map((item, idx) => {
              const fill = chapterFill[idx] ?? 0;
              const isActive = act === idx;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => jumpToAct(idx)}
                  className="group flex w-28 flex-col items-start gap-2 text-left focus:outline-none"
                >
                  <div className="flex items-baseline gap-2 whitespace-nowrap">
                    <span
                      className={`font-mono text-[11px] tracking-[0.14em] transition-colors ${
                        isActive ? "text-[#7dd3fc]" : "text-white/40 group-hover:text-white/75"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`text-[12px] font-medium tracking-wide transition-colors ${
                        isActive ? "text-white" : "text-on-navy-soft/55 group-hover:text-white/85"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span className="relative block h-[2px] w-full overflow-hidden bg-white/15">
                    <span
                      className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,#38bdf8,#60a5fa)] shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                      style={{ width: `${(fill * 100).toFixed(1)}%` }}
                    />
                  </span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Nút cuộn xuống với mũi tên nhún nhảy */}
        {!reduced && act < 2 && (
          <button
            type="button"
            onClick={() => jumpToAct(act + 1)}
            aria-label={t.common.scrollNextAct}
            className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-on-navy-soft/80 transition-colors hover:text-white"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.2em]">{t.common.scrollDown}</span>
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
