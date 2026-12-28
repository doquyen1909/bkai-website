import { responsiveImg } from "@/lib/responsive-image";
import { PageHero, SectionTitle } from "@/components/site/Blocks";
import { IotShowcase, type IotShowcasePoint } from "@/components/site/IotShowcase";
import { Reveal, useActiveStep } from "@/components/site/Scrolly";
import { useI18n } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import iot from "@/assets/iot-devices.webp";
import iotBoard from "@/assets/iot-vision-devices.webp";
import controlBox from "@/assets/bkai-control-box.webp";
import devices from "@/assets/industrial-devices.webp";
import aiCore from "@/assets/ai-core.webp";
import iotDashboard from "@/assets/iot-dashboard.webp";
import iotBoxOpen from "@/assets/iot-box-open.webp";
import iotBoxDemo from "@/assets/iot-box-demo.webp";
import fieldTech from "@/assets/field-technician.webp";
import factoryPanel from "@/assets/hero-factory.webp";


const IOT_IMAGES = [
  { img: iotBoxOpen, objectPosition: "50% 22%", objectFit: "cover" as const },
  { img: iotBoxDemo, objectPosition: "50% 45%", objectFit: "cover" as const },
  { img: iotDashboard, objectPosition: "50% 50%", objectFit: "contain" as const },
] as const;

/** Ảnh thật của BKAI cho ba dòng: khảo sát tại nhà máy, tủ thiết bị, vận hành tại máy. */
const DEPLOY_IMAGES = [
  { img: factoryPanel, objectPosition: "70% 50%" },
  { img: controlBox, objectPosition: "50% 50%" },
  { img: fieldTech, objectPosition: "50% 8%" },
] as const;

type RowValue = string | readonly string[];

function RowBody({ k, v }: { k: string; v: RowValue }) {
  return (
    <div>
      <h4 className="h-item">{k}</h4>
      {typeof v === "string" ? (
        <p className="text-body mt-2.5 text-muted-foreground">{v}</p>
      ) : (
        <ul className="text-body mt-3 space-y-2 text-muted-foreground">
          {v.map((line) => (
            <li key={line} className="relative pl-4">
              <span className="absolute left-0 top-[0.72em] size-[5px] rounded-full bg-primary/70" aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Rows({
  rows,
  follow = false,
  onActive,
}: {
  rows: readonly (readonly [string, RowValue])[];
  follow?: boolean;
  onActive?: (i: number) => void;
}) {
  const { active, bind } = useActiveStep(rows.length);
  useEffect(() => {
    onActive?.(active);
  }, [active, onActive]);
  return (
    <div className={`mt-10 border-b border-border ${follow ? "deploy-rows" : ""}`}>
      {rows.map(([k, v], i) => (
        <Reveal key={k} variant="rise" delay={i * 120}>
          <div
            {...(follow ? bind(i) : {})}
            data-active={follow && i === active ? "" : undefined}
            className="deploy-row relative grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 py-7"
          >
            <span className="tech-line absolute inset-x-0 top-0 h-px origin-left bg-border" aria-hidden="true" />
            <span className="deploy-bar absolute top-0 left-0 h-px w-full origin-left bg-primary" aria-hidden="true" />
            <span className="deploy-num pt-0.5 text-[14px] font-medium tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
            <RowBody k={k} v={v} />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Video máy thiết kế theo yêu cầu: poster tĩnh, chỉ tải video khi bấm phát (không âm thanh);
 *  màn nhỏ dùng bản 720p. File gốc nén lại trong public/video (H.264, faststart). */
const MACHINE_VIDEO = {
  hd: "/video/carrot-machine.mp4",
  sd: "/video/carrot-machine-720.mp4",
  poster: "/video/carrot-machine-poster.webp",
};

function MachineVideo({
  caption,
  playLabel,
  pauseLabel,
}: {
  caption: string;
  playLabel: string;
  pauseLabel: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  // đường tiến độ mảnh ở mép dưới khung: cập nhật bằng transform mỗi khung hình khi đang phát
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const v = ref.current;
      if (v && bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const load = () => {
    const v = ref.current;
    if (v && !v.src) v.src = window.matchMedia("(min-width: 1024px)").matches ? MACHINE_VIDEO.hd : MACHINE_VIDEO.sd;
    return v;
  };
  const toggle = () => {
    const v = load();
    if (!v) return;
    setStarted(true);
    if (v.paused) void v.play();
    else v.pause();
  };
  const label = playing ? pauseLabel : playLabel;
  return (
    <figure className="mt-16 md:mt-24">
      {/* Bố cục kiểu trang giới thiệu video: tiêu đề phía trên, khung video lớn,
          đường tiến độ mảnh ở mép dưới khung. */}
      <figcaption>
        <Reveal>
          <h3 className="h-sub">{caption}</h3>
        </Reveal>
      </figcaption>

      <Reveal variant="curtain" className="mt-8 md:mt-10">
        <div className="group relative aspect-video w-full overflow-hidden bg-muted">
          <video
            ref={ref}
            poster={MACHINE_VIDEO.poster}
            preload="none"
            muted
            playsInline
            loop
            aria-label={caption}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* cả khung là vùng bấm (chuột / chạm); bàn phím dùng nút pill */}
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={toggle}
            className="absolute inset-0 cursor-pointer"
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={`${label}: ${caption}`}
            data-playing={playing ? "" : undefined}
            className="mv-pill absolute bottom-3 right-3 inline-flex h-10 items-center gap-2.5 rounded-full bg-white py-1 pl-1 pr-4 text-[14px] font-medium text-foreground shadow-[0_8px_24px_-10px_rgba(6,19,46,0.35)] transition-[background-color,color,opacity] duration-300 hover:bg-primary hover:text-primary-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:bottom-6 md:right-6 md:h-14 md:gap-3 md:pl-2 md:pr-6 md:text-[15px]"
          >
            <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground md:size-10">
              {playing ? (
                <Pause size={16} strokeWidth={1.75} className="fill-current" />
              ) : (
                <Play size={16} strokeWidth={1.75} className="translate-x-[1px] fill-current" />
              )}
            </span>
            {label}
          </button>
          {started && (
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-white/40">
              <span ref={bar} className="block h-full origin-left bg-primary" style={{ transform: "scaleX(0)" }} />
            </span>
          )}
        </div>
      </Reveal>

    </figure>
  );
}

export function TechPage() {
  const { t } = useI18n();
  const c = t.tech;
  const [shot, setShot] = useState(0);
  const iotPoints: IotShowcasePoint[] = c.iotPoints.map((p, i) => ({
    ...p,
    img: IOT_IMAGES[i]?.img ?? devices,
    objectPosition: IOT_IMAGES[i]?.objectPosition ?? "50% 50%",
    objectFit: IOT_IMAGES[i]?.objectFit ?? "cover",
  }));

  return (
    <>
      <PageHero
        crumb={c.heroCrumb}
        eyebrow={c.heroEyebrow}
        title={c.heroTitle}
        desc={c.heroDesc}
        image={iot}
      />

      <section id="thiet-bi" className="scroll-mt-32 bg-background py-24 md:py-[120px]">
        <div className="container-bk grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <Reveal>
              <SectionTitle text={c.devicesTitle} />
              <p className="lead mt-5">{c.devicesLead}</p>
            </Reveal>
            <Reveal delay={80} className="mt-12">
              <h3 className="h-sub">{c.devicesSubTitle}</h3>
              {c.devicesSubDesc && <p className="text-body mt-3 text-muted-foreground">{c.devicesSubDesc}</p>}
            </Reveal>
            <Rows rows={c.deviceRows} />
            <Reveal delay={80} className="mt-10">
              <h4 className="h-item">{c.devicesPrincipleLabel}</h4>
              <p className="text-body mt-2.5 text-muted-foreground">{c.devicesPrinciple}</p>
            </Reveal>
          </div>
          <Reveal variant="curtain" className="lg:-mr-[calc((100vw-min(100vw,1440px))/2+clamp(20px,8.33vw,120px))]">
            <img
              {...responsiveImg(iotBoard, "(min-width: 1024px) 60vw, 100vw")}
              alt={c.devicesImgAlt}
              className="aspect-[18/11] w-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      <IotShowcase title={c.iotTitle} desc={c.iotDesc} points={iotPoints} />

      <section id="ung-dung" className="scroll-mt-32 bg-background py-24 md:py-[120px]">
        <div className="container-bk">
          {/* Tiêu đề đặt trên toàn section, cùng lề trái với ảnh (đồng bộ hai section phía trên) */}
          <Reveal>
            <SectionTitle text={c.deployTitle} />
          </Reveal>
          <div className="mt-10 grid items-start gap-12 md:mt-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
            {/* Reveal đặt position riêng nên lớp sticky nằm ở thẻ bọc ngoài */}
            <div className="lg:sticky lg:top-32 xl:top-40">
              <Reveal variant="curtain">
                <div className="deploy-img relative aspect-[4/3] w-full overflow-hidden">
                  {DEPLOY_IMAGES.map((m, i) => (
                    <img
                      key={m.img}
                      {...responsiveImg(m.img, "(min-width: 1024px) 50vw, 100vw")}
                      alt={i === shot ? c.deployImgAlts[i] : ""}
                      aria-hidden={i !== shot}
                      data-active={i === shot ? "" : undefined}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: m.objectPosition }}
                      className="deploy-shot absolute inset-0 h-full w-full object-cover"
                    />
                  ))}
                </div>
              </Reveal>
            </div>
            <div>
              <Reveal delay={80}>
                <p className="lead">{c.deployLead}</p>
              </Reveal>
              <Rows rows={c.deployRows} follow onActive={setShot} />
            </div>
          </div>

          {/* Minh chứng thực tế: máy thiết kế theo yêu cầu */}
          <MachineVideo
            caption={c.deployVideoCaption}
            playLabel={c.deployVideoPlay}
            pauseLabel={c.deployVideoPause}
          />
        </div>
      </section>
    </>
  );
}
