import { responsiveImg } from "@/lib/responsive-image";
import { PageHero, SectionTitle } from "@/components/site/Blocks";
import { IotShowcase, type IotShowcasePoint } from "@/components/site/IotShowcase";
import { Reveal, useActiveStep } from "@/components/site/Scrolly";
import { useI18n } from "@/lib/i18n";
import iot from "@/assets/iot-devices.webp";
import iotBoard from "@/assets/iot-board.webp";
import platform from "@/assets/automation-platform.webp";
import devices from "@/assets/industrial-devices.webp";
import aiCore from "@/assets/ai-core.webp";
import iotBoxOpen from "@/assets/iot-box-open.webp";
import iotBoxDemo from "@/assets/iot-box-demo.webp";
import fieldTech from "@/assets/field-technician.webp";


const IOT_IMAGES = [
  { img: iotBoxOpen, objectPosition: "50% 22%", objectFit: "cover" as const },
  { img: iotBoxDemo, objectPosition: "50% 45%", objectFit: "cover" as const },
  { img: aiCore, objectPosition: "50% 50%", objectFit: "contain" as const },
] as const;

function Rows({ rows, follow = false }: { rows: readonly [string, string][]; follow?: boolean }) {
  const { active, bind } = useActiveStep(rows.length);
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
            <div>
              <h4 className="h-item">{k}</h4>
              <p className="text-body mt-2.5 text-muted-foreground">{v}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function TechPage() {
  const { t, lp } = useI18n();
  const c = t.tech;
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
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[600px]"
            />
          </Reveal>
        </div>
      </section>

      <IotShowcase title={c.iotTitle} desc={c.iotDesc} points={iotPoints} />

      <section id="ung-dung" className="scroll-mt-32 bg-background py-24 md:py-[120px]">
        <div className="container-bk grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
          <Reveal variant="curtain" className="lg:sticky lg:top-32">
            <img {...responsiveImg(platform, "(min-width: 1024px) 50vw, 100vw")} alt={c.deployImgAlt} loading="lazy" decoding="async" className="deploy-img aspect-[4/3] w-full object-cover" />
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
