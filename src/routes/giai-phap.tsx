import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Database, Network, Workflow, Layers, Sparkles, Search, Settings2, Repeat } from "lucide-react";
import { PageHero, Section } from "@/components/site/Blocks";
import { Reveal, StickySteps } from "@/components/site/Scrolly";
import { useI18n } from "@/lib/i18n";
import aiCore from "@/assets/ai-core.jpg";
import platform from "@/assets/automation-platform.jpg";
import ecosystem from "@/assets/ecosystem.jpg";
import training from "@/assets/training.jpg";
import team from "@/assets/team.jpg";
import iot from "@/assets/iot-devices.jpg";

export const Route = createFileRoute("/giai-phap")({
  head: () => ({
    meta: [
      { title: "Giải pháp cho nhà máy – BKAI" },
      {
        name: "description",
        content:
          "Bốn nhóm giải pháp: chuẩn hóa quy trình, đào tạo đội ngũ, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất.",
      },
      { property: "og:title", content: "Giải pháp cho nhà máy – BKAI" },
      {
        property: "og:description",
        content: "Chuẩn hóa, đào tạo, số hóa dữ liệu và tích hợp AI theo lộ trình ba giai đoạn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Solutions,
});

const PROBLEM_ICONS = [BarChart3, Workflow, Database, Network];
const SOLUTION_IMAGES = [training, team, aiCore, platform];
const STEP_ICONS = [Search, Settings2, Repeat];
const VALUE_ICONS = [Layers, Database, Sparkles];

function Solutions() {
  const { t } = useI18n();
  const s = t.solutions;

  const problems = s.problems.map((item, i) => ({ ...item, icon: PROBLEM_ICONS[i] ?? BarChart3 }));
  const groups = s.groups.map((item, i) => ({
    ...item,
    img: SOLUTION_IMAGES[i] ?? training,
    link: i === 2,
  }));
  const steps = s.steps.map((item, i) => ({ ...item, icon: STEP_ICONS[i] ?? Search }));
  const values = s.values.map((item, i) => ({ ...item, icon: VALUE_ICONS[i] ?? Layers }));

  return (
    <>
      <PageHero
        crumb={s.heroCrumb}
        eyebrow={s.heroEyebrow}
        title={s.heroTitle}
        desc={s.heroDesc}
        image={iot}
      />

      <Section id="thuc-trang">
        <StickySteps
          items={problems}
          aside={() => (
            <div>
              <h2 className="h-section">{s.problemsTitle}</h2>
              <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted-foreground">
                {s.problemsDesc}
              </p>
            </div>
          )}
          renderStep={({ icon: I, t: title, d }, _i, on) => (
            <div className="py-3">
              <div
                className={`group relative flex gap-6 overflow-hidden rounded-2xl border p-7 transition-[transform,box-shadow,background-color,border-color] duration-500 ease-out md:p-8 ${
                  on
                    ? "border-primary/25 bg-white shadow-[0_30px_60px_-32px_rgba(14,35,80,0.55)] lg:-translate-y-1"
                    : "border-border bg-tint/50 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_48px_-30px_rgba(14,35,80,0.45)]"
                }`}
              >
                <span
                  aria-hidden
                  className={`absolute inset-y-6 left-0 w-[3px] rounded-r bg-[linear-gradient(180deg,#7fa6ff,#1f5bff)] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`}
                />
                <div
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${on ? "bg-[linear-gradient(135deg,#4f86ff,#1f5bff)] text-white shadow-[0_8px_20px_-8px_rgba(31,91,255,0.7)]" : "bg-white text-primary ring-1 ring-border"}`}
                >
                  <I size={22} />
                </div>
                <div>
                  <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.015em]">{title}</h3>
                  <p className="mt-3 max-w-[560px] text-[16px] leading-[1.7] text-muted-foreground">{d}</p>
                </div>
              </div>
            </div>
          )}
        />
      </Section>

      <Section id="he-sinh-thai" tone="navy">
        <p className="mb-3.5 text-[12px] font-medium tracking-[0.12em] text-on-navy-soft">{s.ecosystemEyebrow}</p>
        <h2 className="h-section">{s.ecosystemTitle}</h2>
        <p className="mt-4 text-[15px] text-on-navy-soft">{s.ecosystemDesc}</p>
        <img src={ecosystem} alt={s.ecosystemImgAlt} className="my-14 w-full rounded-lg" />
        <div className="flex flex-col gap-10">
          {groups.map((item, i) => (
            <Reveal key={item.n} className="flex flex-col gap-6 md:flex-row">
              <div className="flex items-start gap-4 md:w-[300px]">
                <span className="bg-[linear-gradient(135deg,#9cc0ff_0%,#4f86ff_45%,#1f5bff_100%)] bg-clip-text text-[72px] font-light leading-none text-transparent md:ml-auto md:text-[88px]">
                  {item.n}
                </span>
                <span className="mt-10 hidden h-px w-20 bg-primary md:block" />
              </div>
              <div className={`flex flex-1 flex-col bg-navy md:flex-row ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <div className="flex flex-1 flex-col justify-center p-10">
                  <p className="text-[24px] font-medium">{item.t}</p>
                  <p className="mt-5 text-[15px] leading-[1.65] text-on-navy-soft">{item.d}</p>
                  {item.link && (
                    <Link
                      to="/cong-nghe"
                      hash="iot"
                      className="mt-5 inline-flex items-center gap-2 text-[14px] text-primary hover:underline"
                    >
                      {s.viewIotPlatform} <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
                <img src={item.img} alt={item.t} className="h-[240px] object-cover md:h-auto md:w-1/2" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="quy-trinh" tone="tint">
        <StickySteps
          items={steps}
          aside={(a) => (
            <div>
              <h2 className="h-section">{s.roadmapTitle}</h2>
              <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted-foreground">
                {s.roadmapDesc}
              </p>
              <ol className="relative mt-12 hidden flex-col gap-7 border-l border-border pl-8 lg:flex">
                {steps.map((step, i) => (
                  <li key={step.n} className="relative">
                    <span
                      className={`absolute -left-[37px] top-1 size-3.5 rounded-full border-2 transition-colors ${i <= a ? "border-primary bg-primary" : "border-border bg-tint"}`}
                    />
                    <p
                      className={`text-[12px] font-medium tracking-[0.12em] transition-colors ${i === a ? "text-primary" : "text-muted-foreground"}`}
                    >
                      {step.n}
                    </p>
                    <p
                      className={`mt-1 text-[19px] font-medium transition-colors ${i === a ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {step.t}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}
          renderStep={({ nLabel, t: title, d, items, note }) => (
            <div className="border-t border-border py-12 lg:min-h-[52vh]">
              <p className="text-[14px] text-primary">{nLabel}</p>
              <h3 className="mt-3 text-[26px] font-medium leading-[1.24] tracking-[-0.02em] text-balance">
                {title}
              </h3>
              <p className="mt-4 max-w-[580px] text-[17px] leading-[1.7] text-muted-foreground">{d}</p>
              <ul className="mt-7 max-w-[620px] list-disc space-y-2.5 pl-5 text-[16px] leading-[1.6] marker:text-muted-foreground">
                {items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {note && <p className="mt-6 text-[15px] italic text-muted-foreground">{note}</p>}
            </div>
          )}
        />
      </Section>

      <Section>
        <StickySteps
          items={values}
          aside={(a) => (
            <div>
              <h2 className="h-section">{s.valuesTitle}</h2>
              <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted-foreground">
                {s.valuesDesc}
              </p>
              <div className="mt-12 flex flex-col items-center gap-2" aria-hidden>
                {[...values].reverse().map((v) => {
                  const lvl = values.indexOf(v);
                  return (
                    <div
                      key={v.layer}
                      style={{ width: `${100 - lvl * 19}%` }}
                      className={`flex items-center gap-3 px-4 py-4 transition-colors duration-500 ${lvl === a ? "bg-primary text-on-navy" : lvl < a ? "bg-navy text-on-navy" : "bg-border text-muted-foreground"}`}
                    >
                      <span className="text-[24px] font-medium">{lvl + 1}</span>
                      <span className="text-[13px] leading-[1.45]">{v.layer}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          renderStep={({ t: title, d }) => (
            <div className="border-t border-border py-10 lg:min-h-[40vh]">
              <h3 className="text-[26px] font-medium leading-[1.24] tracking-[-0.02em]">{title}</h3>
              <p className="mt-4 max-w-[580px] text-[17px] leading-[1.7] text-muted-foreground">{d}</p>
            </div>
          )}
        />
      </Section>
    </>
  );
}
