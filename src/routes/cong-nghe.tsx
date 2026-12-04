import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { Reveal, useActiveStep } from "@/components/site/Scrolly";
import { useI18n } from "@/lib/i18n";
import iot from "@/assets/iot-devices.jpg";
import iotBoard from "@/assets/iot-board.jpg";
import platform from "@/assets/automation-platform.jpg";
import devices from "@/assets/industrial-devices.jpg";
import aiCore from "@/assets/ai-core.jpg";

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

const IOT_IMAGES = [devices, devices, aiCore];

function Rows({ rows }: { rows: readonly [string, string][] }) {
  return (
    <dl className="mt-8 grid gap-4">
      {rows.map(([k, v], i) => (
        <Reveal key={k} delay={i * 90}>
          <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-white to-tint/60 p-6 shadow-[0_10px_30px_-24px_rgba(14,35,80,0.4)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_26px_50px_-26px_rgba(14,35,80,0.5)]">
            <span
              aria-hidden
              className="absolute inset-x-6 top-0 h-[3px] rounded-b bg-[linear-gradient(90deg,#1f5bff,#7fa6ff)] opacity-70 transition-opacity group-hover:opacity-100"
            />
            <dt className="text-[17px] font-semibold tracking-[-0.01em]">{k}</dt>
            <dd className="mt-2.5 text-[15px] leading-[1.65] text-muted-foreground">{v}</dd>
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
  const { active, bind } = useActiveStep(iotPoints.length);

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
              <h2 className="h-section">{c.devicesTitle}</h2>
              <p className="lead mt-5">{c.devicesLead}</p>
            </Reveal>
            <Reveal delay={80} className="mt-12">
              <h3 className="text-[22px] font-semibold tracking-[-0.01em]">{c.devicesSubTitle}</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-muted-foreground">{c.devicesSubDesc}</p>
            </Reveal>
            <Rows rows={c.deviceRows} />
          </div>
          <Reveal variant="clip" className="lg:-mr-[calc((100vw-min(100vw,1440px))/2+clamp(20px,8.33vw,120px))]">
            <img
              src={iotBoard}
              alt={c.devicesImgAlt}
              className="aspect-[4/3] w-full rounded-l-2xl object-cover lg:aspect-auto lg:h-[600px]"
            />
          </Reveal>
        </div>
      </section>

      <section id="iot" className="scroll-mt-24 bg-navy-deep text-on-navy">
        <div className="container-bk grid gap-12 py-24 md:py-[120px] lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h-section">{c.iotTitle}</h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-[1.65] text-on-navy-soft">{c.iotDesc}</p>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
              {iotPoints.map((p, i) => (
                <img
                  key={p.text}
                  src={p.img}
                  alt={i === active ? p.alt : ""}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
                />
              ))}
            </div>
          </div>
          <ul className="lg:pt-[34vh] lg:pb-[20vh]">
            {iotPoints.map((p, i) => (
              <li key={p.text} {...bind(i)} className="border-t border-on-navy/15 py-8 lg:py-[14vh]">
                <p
                  className={`text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] transition-colors duration-500 md:text-[28px] ${i === active ? "text-on-navy" : "lg:text-on-navy-soft"}`}
                >
                  {p.text}
                </p>
                <img src={p.img} alt={p.alt} loading="lazy" className="mt-6 aspect-[4/3] w-full rounded-xl object-cover lg:hidden" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ung-dung" className="scroll-mt-32 bg-background py-24 md:py-[120px]">
        <div className="container-bk grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
          <Reveal variant="zoom" className="overflow-hidden rounded-2xl lg:sticky lg:top-32">
            <img src={platform} alt={c.deployImgAlt} className="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <div>
            <Reveal>
              <h2 className="h-section">{c.deployTitle}</h2>
              <p className="lead mt-5">{c.deployLead}</p>
            </Reveal>
            <Reveal delay={80} className="mt-12">
              <h3 className="text-[22px] font-semibold tracking-[-0.01em]">{c.deploySubTitle}</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-muted-foreground">{c.deploySubDesc}</p>
            </Reveal>
            <Rows rows={c.deployRows} />
          </div>
        </div>
      </section>
    </>
  );
}
