import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Scrolly";
import { SplitText } from "@/components/site/SplitText";
import { Minus, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Section, SectionTitle } from "@/components/site/Blocks";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/lien-he")({
  head: () => ({
    meta: [
      { title: "Liên hệ – Đăng ký khảo sát nhà máy | BKAI" },
      {
        name: "description",
        content:
          "Để lại thông tin, kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát trực tiếp tại nhà máy. Hotline (+84) 777 68 58 79.",
      },
      { property: "og:title", content: "Đăng ký khảo sát – BKAI" },
      { property: "og:description", content: "Kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát tại nhà máy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

type Field = "name" | "company" | "phone" | "email" | "note";

const ENDPOINT = import.meta.env["VITE_CONTACT_ENDPOINT"] as string | undefined;

type Status = "idle" | "sending" | "success" | "error";

function Contact() {
  const { t } = useI18n();
  const c = t.contact;

  const fields: {
    name: Field;
    label: string;
    ph: string;
    type?: string;
    multiline?: boolean;
    check: (v: string) => string | null;
  }[] = [
    { name: "name", label: c.fields.name.label, ph: c.fields.name.ph, check: (v) => (v ? null : c.fields.name.err) },
    {
      name: "company",
      label: c.fields.company.label,
      ph: c.fields.company.ph,
      check: (v) => (v ? null : c.fields.company.err),
    },
    {
      name: "phone",
      label: c.fields.phone.label,
      ph: c.fields.phone.ph,
      type: "tel",
      check: (v) => (/^0\d{9}$/.test(v.replace(/[\s.]/g, "")) ? null : c.fields.phone.err),
    },
    {
      name: "email",
      label: c.fields.email.label,
      ph: c.fields.email.ph,
      type: "email",
      check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : c.fields.email.err),
    },
    {
      name: "note",
      label: c.fields.note.label,
      ph: c.fields.note.ph,
      multiline: true,
      check: (v) => (v ? null : c.fields.note.err),
    },
  ];

  const [values, setValues] = useState<Record<Field, string>>({ name: "", company: "", phone: "", email: "", note: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [open, setOpen] = useState<number | null>(null);

  const validate = (name: Field, v: string) => fields.find((f) => f.name === name)!.check(v.trim());

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    for (const f of fields) {
      const err = validate(f.name, values[f.name]);
      if (err) next[f.name] = err;
    }
    setErrors(next);
    const first = fields.find((f) => next[f.name]);
    if (first) {
      document.getElementById(`f-${first.name}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      if (!ENDPOINT) throw new Error("VITE_CONTACT_ENDPOINT is not configured");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      setValues({ name: "", company: "", phone: "", email: "", note: "" });
    } catch (err) {
      console.error("Contact form submission failed:", err);
      setStatus("error");
    }
  }

  const base =
    "w-full rounded-[4px] border px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted-foreground";

  return (
    <>
      <section id="dang-ky-khao-sat" className="scroll-mt-32 bg-navy-deep py-20 text-on-navy md:py-[110px]">
        <div className="container-bk grid gap-16 lg:grid-cols-[480px_1fr] lg:gap-20">
          <div>
            <nav aria-label="Breadcrumb" className="text-[13px] font-light text-on-navy-soft">
              <Link to="/" className="hover:text-on-navy">
                {t.common.home}
              </Link>{" "}
              <span className="mx-1.5">/</span> {c.crumb}
            </nav>
            <h1 className="mt-3.5 text-[40px] font-semibold leading-[1.08] tracking-[-0.025em] text-balance lg:text-[60px]">
              <SplitText text={c.title} staggerMs={16} />
            </h1>
            <p className="lead mt-6 !text-on-navy-soft">{c.desc}</p>
            <div className="mt-7 border-t border-on-navy/15 pt-7">
              <p className="text-[12px] font-medium tracking-[0.12em] text-on-navy-soft">{c.support247}</p>
              <a href="tel:+84777685879" className="mt-3 block text-[16px] font-medium hover:underline">
                (+84) 777 68 58 79
              </a>
              <a href="mailto:contact@bkaitech.vn" className="mt-2.5 block text-[16px] font-medium hover:underline">
                contact@bkaitech.vn
              </a>
            </div>
          </div>

          <Reveal variant="rise" delay={150}>
          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4 rounded-lg bg-card p-8 text-card-foreground md:p-10">
            <p className="h-sub">{c.formTitle}</p>
            <p className="text-body text-muted-foreground">{c.formDesc}</p>
            {fields.map((f) => {
              const err = errors[f.name];
              const cls = `${base} ${err ? "border-red-600 bg-background" : "border-border bg-tint focus:border-primary focus:bg-background"}`;
              const common = {
                id: `f-${f.name}`,
                name: f.name,
                value: values[f.name],
                placeholder: f.ph,
                required: true,
                "aria-invalid": !!err,
                "aria-describedby": err ? `e-${f.name}` : undefined,
                onChange: (e: { target: { value: string } }) => {
                  setValues((v) => ({ ...v, [f.name]: e.target.value }));
                  if (err) setErrors((x) => ({ ...x, [f.name]: validate(f.name, e.target.value) ?? undefined }));
                },
                onBlur: () =>
                  values[f.name] && setErrors((x) => ({ ...x, [f.name]: validate(f.name, values[f.name]) ?? undefined })),
                className: cls,
              };
              return (
                <div key={f.name} className="flex flex-col gap-1.5">
                  <label htmlFor={common.id} className="text-[14px]">
                    {f.label} <span className="text-primary">*</span>
                  </label>
                  {f.multiline ? <textarea rows={4} {...common} /> : <input type={f.type ?? "text"} {...common} />}
                  {err && (
                    <p id={`e-${f.name}`} className="text-[13px] text-red-600">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-1 self-start rounded-full bg-primary px-[22px] py-2.5 text-[14px] font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? c.sending : c.submit}
            </button>
            <div aria-live="polite">
              {status === "success" && (
                <p className="rounded-[4px] border border-green-700/40 bg-green-700/10 px-4 py-3 text-[15px] text-green-800">
                  {c.success}
                </p>
              )}
              {status === "error" && (
                <p className="rounded-[4px] border border-red-600/40 bg-red-600/10 px-4 py-3 text-[15px] text-red-700">
                  {c.error}
                </p>
              )}
            </div>
          </form>
          </Reveal>
        </div>
      </section>

      <Section id="hoi-dap" tone="tint">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-3.5">{c.faqEyebrow}</p>
            <SectionTitle text={c.faqTitle} />
            <p className="lead mt-5 max-w-[420px]">{c.faqDesc}</p>
          </Reveal>
          <Reveal delay={90} className="border-t border-border">
            {c.faq.map(([q, a], i) => {
              const on = open === i;
              const Icon = on ? Minus : Plus;
              return (
                <div key={q} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className={`h-item flex w-full items-center justify-between gap-6 py-6 text-left transition-colors ${on ? "text-primary" : "hover:text-primary"}`}
                  >
                    {q}
                    <Icon size={20} className={`shrink-0 transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
                  </button>
                  <div
                    id={`faq-${i}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <p className="text-body overflow-hidden pr-12 text-muted-foreground">
                      <span className="block pb-6">{a}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </Section>
    </>
  );
}
