import logo from "@/assets/bkai-logo.webp";
import flagVn from "@/assets/i18n-flags/i18n-vn.png";
import flagEn from "@/assets/i18n-flags/i18n-en.png";
import { useI18n } from "@/lib/i18n";
import { basePath } from "@/lib/seo";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

type NavItem = { label: string; to: string; hash?: string; children?: { label: string; to: string; hash?: string }[] };

/** Đã ở trang chủ mà bấm anchor/logo thì router không cuộn lại: tự cuộn. */
function scrollToHash(hash?: string) {
  if (typeof window === "undefined" || basePath(window.location.pathname) !== "/") return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  if (!hash) return window.scrollTo({ top: 0, behavior });
  requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior, block: "start" }));
}

export function Logo({ className = "" }: { className?: string }) {
  const { t, lp } = useI18n();
  return (
    <Link to={lp("/")} hash="" className={className} aria-label={`BKAI – ${t.common.home}`} onClick={() => scrollToHash()}>
      <img src={logo} alt="BKAI Technology Solutions" className="h-[50px] w-[96px] object-contain lg:h-[66px] lg:w-[127px] xl:h-[90px] xl:w-[173px] min-[1400px]:h-[102px] min-[1400px]:w-[196px]" />
    </Link>
  );
}

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, altHref, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.common.switchLangLabel}
      className={`inline-flex items-center rounded-full border border-border bg-tint/70 p-0.5 text-[12px] font-medium ${compact ? "gap-0.5" : "gap-1 min-[1400px]:text-[15px]"}`}
    >
      <a
        href={altHref("vi")}
        hrefLang="vi"
        aria-label="VI – Tiếng Việt"
        lang="vi"
        aria-current={lang === "vi" ? "true" : undefined}
        className={`inline-flex w-[52px] items-center justify-center gap-1.5 rounded-full py-0.5 transition-colors ${compact ? "" : "min-[1400px]:w-[66px] min-[1400px]:py-1.5"} ${
          lang === "vi" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <img src={flagVn} alt="" aria-hidden="true" className="size-4 shrink-0 rounded-full object-cover" />
        <span>VI</span>
      </a>
      <a
        href={altHref("en")}
        hrefLang="en"
        aria-label="EN – English"
        lang="en"
        aria-current={lang === "en" ? "true" : undefined}
        className={`inline-flex w-[52px] items-center justify-center gap-1.5 rounded-full py-0.5 transition-colors ${compact ? "" : "min-[1400px]:w-[66px] min-[1400px]:py-1.5"} ${
          lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <img src={flagEn} alt="" aria-hidden="true" className="size-4 shrink-0 rounded-full object-cover" />
        <span>EN</span>
      </a>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const { t, lp } = useI18n();

  const navItems: NavItem[] = [
    {
      label: t.nav.about,
      to: lp("/"),
      hash: "gioi-thieu",
      children: [
        { label: t.nav.aboutOverview, to: lp("/"), hash: "gioi-thieu" },
        { label: t.nav.aboutJourney, to: lp("/"), hash: "hanh-trinh" },
        { label: t.nav.aboutValues, to: lp("/"), hash: "gia-tri" },
        { label: t.nav.aboutTeam, to: lp("/"), hash: "doi-ngu" },
      ],
    },
    {
      label: t.nav.solutions,
      to: lp("/giai-phap"),
      children: [
        { label: t.nav.solutionsProblems, to: lp("/giai-phap"), hash: "thuc-trang" },
        { label: t.nav.solutionsEcosystem, to: lp("/giai-phap"), hash: "he-sinh-thai" },
        { label: t.nav.solutionsRoadmap, to: lp("/giai-phap"), hash: "quy-trinh" },
      ],
    },
    {
      label: t.nav.tech,
      to: lp("/cong-nghe"),
      children: [
        { label: t.nav.techDevices, to: lp("/cong-nghe"), hash: "thiet-bi" },
        { label: t.nav.techIot, to: lp("/cong-nghe"), hash: "iot" },
        { label: t.nav.techDeploy, to: lp("/cong-nghe"), hash: "ung-dung" },
      ],
    },
    { label: t.nav.activities, to: lp("/hoat-dong") },
    {
      label: t.nav.contact,
      to: lp("/lien-he"),
      children: [
        { label: t.nav.contactSurvey, to: lp("/lien-he") },
        { label: t.nav.contactFaq, to: lp("/lien-he"), hash: "hoi-dap" },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background shadow-[0_1px_0_var(--color-border)]">
      <div className="bg-primary text-primary-foreground">
        <div className="container-bk flex items-center justify-between py-2 text-[13px] font-light">
          <div className="flex gap-6">
            <a href="mailto:contact@bkaitech.vn" className="flex min-h-11 items-center gap-1.5 sm:min-h-0">
              <Mail size={14} />
              contact@bkaitech.vn
            </a>
            <span className="hidden items-center gap-1.5 sm:flex">
              <MapPin size={14} />
              {t.common.addressShort}
            </span>
          </div>
          <a href="tel:+84777685879" className="flex min-h-11 items-center gap-1.5 sm:min-h-0">
            <Phone size={14} />
            (+84) 777 68 58 79
          </a>
        </div>
      </div>
      <div className="container-bk flex items-center justify-between py-4 lg:grid lg:py-2 lg:grid-cols-[127px_1fr_auto] xl:grid-cols-[173px_1fr_auto] min-[1400px]:grid-cols-[196px_1fr_auto] lg:items-center lg:gap-2 xl:gap-4">
        <Logo />
        <nav className="hidden items-center justify-center gap-2 lg:flex xl:gap-[18px] min-[1400px]:gap-6">
          {navItems.map((item) => (
            <div key={item.to + (item.hash ?? "")} className="group relative">
              <Link
                to={item.to}
                {...(item.hash ? { hash: item.hash } : {})}
                onClick={() => item.hash && scrollToHash(item.hash)}
                className="flex items-center gap-1.5 whitespace-nowrap py-2.5 text-[14px] transition-colors hover:text-primary xl:text-[16px] min-[1400px]:text-[18px]"
                activeOptions={item.to === lp("/") ? { exact: true, includeHash: true } : {}}
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
                {item.children && <ChevronDown size={14} className="transition-transform group-hover:rotate-180 max-[1279px]:hidden" />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full w-[284px] translate-y-1 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link
                      key={c.to + (c.hash ?? c.label)}
                      to={c.to}
                      {...(c.hash ? { hash: c.hash } : {})}
                      onClick={() => c.to === "/" && scrollToHash(c.hash)}
                      className="flex h-[46px] items-center border-b bg-background px-[18px] text-[15px] last:border-0 hover:bg-tint hover:text-primary"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="hidden items-center justify-end gap-2 lg:flex xl:gap-3">
          <LanguageSwitcher />
          <Link
            to={lp("/lien-he")}
            className="inline-flex items-center min-[1400px]:min-w-[188px] justify-center whitespace-nowrap rounded-full bg-primary px-3.5 py-1.5 text-[13px] text-primary-foreground xl:px-5 xl:py-2 xl:text-[15px] min-[1400px]:min-h-12 min-[1400px]:px-6 min-[1400px]:text-[17px] transition-opacity hover:opacity-90"
          >
            {t.common.bookSurvey}
          </Link>
        </div>
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher compact />
          <button type="button" onClick={() => setOpen(!open)} aria-label={t.common.openMenu} aria-expanded={open} aria-controls="mobile-menu" className="grid size-11 place-items-center">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t lg:hidden">
          <div className="container-bk flex flex-col py-3">
            {navItems.map((item) => {
              const expanded = sub === item.label;
              const subId = `mobile-sub-${item.to.replace(/\W+/g, "") || "home"}`;
              return (
                <div key={item.to + (item.hash ?? "")}>
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      {...(item.hash ? { hash: item.hash } : {})}
                      onClick={() => {
                        setOpen(false);
                        if (item.hash) scrollToHash(item.hash);
                      }}
                      className="flex-1 py-3 text-[15px]"
                      activeOptions={item.to === lp("/") ? { exact: true, includeHash: true } : {}}
                      activeProps={{ className: "text-primary" }}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        onClick={() => setSub(expanded ? null : item.label)}
                        aria-expanded={expanded}
                        aria-controls={subId}
                        aria-label={item.label}
                        className="grid size-11 place-items-center"
                      >
                        <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {item.children && expanded && (
                    <div id={subId} className="mb-2 flex flex-col border-l pl-4">
                      {item.children.map((c) => (
                        <Link
                          key={c.to + (c.hash ?? c.label)}
                          to={c.to}
                          {...(c.hash ? { hash: c.hash } : {})}
                          onClick={() => {
                            setOpen(false);
                            if (c.to === "/" || c.to === "/en") scrollToHash(c.hash);
                          }}
                          className="py-2.5 text-[14px] text-muted-foreground hover:text-primary"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              to={lp("/lien-he")}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-primary px-5 py-2 text-center text-primary-foreground"
            >
              {t.common.bookSurvey}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
