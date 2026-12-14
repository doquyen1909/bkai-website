import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionTitle } from "@/components/site/Blocks";
import { useState } from "react";
import { Reveal, useActiveStep } from "@/components/site/Scrolly";
import { useI18n } from "@/lib/i18n";
import iot from "@/assets/iot-devices.jpg";
import iotBoard from "@/assets/iot-board.jpg";
import platform from "@/assets/automation-platform.jpg";
import devices from "@/assets/industrial-devices.jpg";
import aiCore from "@/assets/ai-core.jpg";
import fieldTech from "@/assets/field-technician.jpg";

export const Route = createFileRoute("/cong-nghe")({
  head: () => ({
    meta: [
      { title: "Công nghệ và thiết bị – BKAI" },
      {
        name: "description",
        content:
          "Thiết bị công nghiệp, nền tảng BKAI-IoT và ứng dụng tại nhà máy cho quá trình chuẩn hóa, số hóa và AI hóa.",
      },
      { property: "og:title", content: "Công nghệ và thiết bị – BKAI" },
      { property: "og:description", content: "Thiết bị, nền tảng IoT và dữ liệu cho nhà máy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tech,
});

const IOT_IMAGES = [devices, fieldTech, aiCore];

type IotPoint = { text: string; alt: string; img: string };

/** BKAI-IoT dạng tab (kiểu trang Giới thiệu VNG): ba đặc điểm là ba tab, bấm tab thì ảnh lớn bên dưới đổi theo. */
function IotStory({ title, desc, points }: { title: string; desc: string; points: IotPoint[] }) {
  const [tab, setTab] = useState(0);
  return (
    <section id="iot" className="scroll-mt-24 bg-navy-deep py-24 text-on-navy md:py-[120px]">
      <div className="container-bk">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-20">
          <SectionTitle text={title} />
          <p className="lead !text-on-navy-soft lg:max-w-[520px] lg:justify-self-end">{desc}</p>
        </div>
        <div role="tablist" aria-label={title} className="mt-12 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-4">
          {points.map((p, i) => (
            <button
              key={p.text}
              type="button"
              role="tab"
              id={`iot-tab-${i}`}
              aria-selected={i === tab}
              aria-controls="iot-panel"
              onClick={() => setTab(i)}
              className={`flex min-h-14 items-center gap-4 rounded-lg border px-5 py-4 text-left text-[15px] font-semibold transition-colors md:text-[16px] ${
                i === tab ? "border-primary bg-primary text-primary-foreground" : "border-on-navy/20 text-on-navy-soft hover:border-primary hover:text-on-navy"
              }`}
            >
              <span className={`text-[13px] font-medium tabular-nums ${i === tab ? "text-primary-foreground/70" : "text-primary"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {p.text}
            </button>
          ))}
        </div>
        <div id="iot-panel" role="tabpanel" aria-labelledby={`iot-tab-${tab}`} className="relative mt-6 aspect-[4/3] overflow-hidden md:aspect-[21/9]">
          {points.map((p, i) => (
            <img
              key={p.text}
              src={p.img}
              alt={i === tab ? p.alt : ""}
              aria-hidden={i !== tab}
              data-active={i === tab ? "" : undefined}
              loading="lazy"
              className="chap-img absolute inset-0 h-full w-full object-cover object-[50%_40%]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Rows({ rows, follow = false }: { rows: readonly [string, string][]; follow?: boolean }) {
  const { active, bind } = useActiveStep(rows.length);
  return (
    <dl className={`mt-10 border-b border-border ${follow ? "deploy-rows" : ""}`}>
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
            <div>
              <dt className="h-item">{k}</dt>
              <dd className="text-body mt-2.5 text-muted-foreground">{v}</dd>
            </div>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}

function Tech() {
  const { t } = useI18n();
  const c = t.tech;
  const iotPoints = c.iotPoints.map((p, i) => ({ ...p, img: IOT_IMAGES[i] ?? devices }));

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
              <p className="text-body mt-3 text-muted-foreground">{c.devicesSubDesc}</p>
            </Reveal>
            <Rows rows={c.deviceRows} />
          </div>
          <Reveal variant="curtain" className="lg:-mr-[calc((100vw-min(100vw,1440px))/2+clamp(20px,8.33vw,120px))]">
            <img
              src={iotBoard}
              alt={c.devicesImgAlt}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[600px]"
            />
          </Reveal>
        </div>
      </section>

      <IotStory title={c.iotTitle} desc={c.iotDesc} points={iotPoints} />

      <section id="ung-dung" className="scroll-mt-32 bg-background py-24 md:py-[120px]">
        <div className="container-bk grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
          <Reveal variant="curtain" className="lg:sticky lg:top-32">
            <img src={platform} alt={c.deployImgAlt} className="deploy-img aspect-[4/3] w-full object-cover" />
          </Reveal>
          <div>
            <Reveal>
              <SectionTitle text={c.deployTitle} />
              <p className="lead mt-5">{c.deployLead}</p>
            </Reveal>
            {c.deploySubTitle && (
            <Reveal delay={80} className="mt-12">
                <h3 className="h-sub">{c.deploySubTitle}</h3>
                <p className="mt-3 text-body text-muted-foreground">{c.deploySubDesc}</p>
              </Reveal>
            )}
            <Rows rows={c.deployRows} follow />
          </div>
        </div>
      </section>
    </>
  );
}
