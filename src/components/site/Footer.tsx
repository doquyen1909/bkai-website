import { useI18n } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { ArrowUpToLine, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

export function Footer() {
  const { t, lp } = useI18n();
  return (
    <footer className="bg-navy-deep text-on-navy">
      <div className="container-bk flex flex-col gap-12 pt-[72px]">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="flex flex-col gap-6">
            <p className="text-balance text-[22px] font-semibold tracking-[-0.025em] md:text-[28px]">{t.common.companyFull}</p>
            <div className="flex flex-col gap-3.5 text-[16px] font-light text-on-navy-soft">
              <span className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0" />
                <span className="text-balance">{t.common.addressFull}</span>
              </span>
              <a href="tel:+84777685879" className="flex items-center gap-3 hover:text-on-navy">
                <Phone size={18} />
                (+84) 777 68 58 79
              </a>
              <a href="mailto:contact@bkaitech.vn" className="flex items-center gap-3 hover:text-on-navy">
                <Mail size={18} />
                contact@bkaitech.vn
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 sm:flex sm:gap-16 md:gap-20">
            <div className="flex min-w-0 flex-col gap-3.5 sm:w-[168px] sm:shrink-0">
              <p className="mb-1 text-[19px] font-medium">{t.footer.aboutTitle}</p>
              <FLink to={lp("/")} hash="gioi-thieu">
                {t.footer.intro}
              </FLink>
              <FLink to={lp("/hoat-dong")}>{t.footer.activities}</FLink>
              <FLink to={lp("/lien-he")} hash="hoi-dap">
                {t.footer.faq}
              </FLink>
            </div>
            <div className="flex min-w-0 flex-col gap-3.5 sm:w-[184px] sm:shrink-0">
              <p className="mb-1 text-[19px] font-medium">{t.footer.solutionsTitle}</p>
              <FLink to={lp("/giai-phap")} hash="he-sinh-thai">
                {t.footer.ecosystem}
              </FLink>
              <FLink to={lp("/cong-nghe")}>{t.footer.tech}</FLink>
              <FLink to={lp("/lien-he")}>{t.footer.contact}</FLink>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-on-navy/15 pb-[26px] pt-[22px]">
          <p className="text-[13px] font-light text-on-navy-soft">Copyright © 2026 BKAI JSC. All rights reserved.</p>
          <div className="flex gap-3">
            <Social
              href="https://www.facebook.com/p/C%C3%B4ng-Ty-C%E1%BB%95-Ph%E1%BA%A7n-Gi%E1%BA%A3i-Ph%C3%A1p-C%C3%B4ng-Ngh%E1%BB%87-BKAI-61587793390754/"
              label="Facebook"
            >
              <Facebook size={18} />
            </Social>
            <Social href="mailto:contact@bkaitech.vn" label="Email">
              <Mail size={18} />
            </Social>
            <Social href="tel:+84777685879" label="Hotline">
              <Phone size={18} />
            </Social>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FLink({ to, hash, children }: { to: string; hash?: string; children: string }) {
  return (
    <Link to={to} {...(hash ? { hash } : {})} className="text-[15px] font-light text-on-navy-soft hover:text-on-navy">
      {children}
    </Link>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full bg-on-navy/90 text-navy-deep hover:bg-on-navy"
    >
      {children}
    </a>
  );
}

export function BackToTop() {
  const { t, lp } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let prev = false;
    const on = () => {
      const next = window.scrollY > 400;
      if (next !== prev) {
        prev = next;
        setShow(next);
      }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      aria-label={t.common.backToTop}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-[120px] right-0 z-40 flex h-12 w-11 items-center justify-center rounded-l-lg bg-muted-foreground/85 text-primary-foreground transition-opacity ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <ArrowUpToLine size={20} />
    </button>
  );
}
