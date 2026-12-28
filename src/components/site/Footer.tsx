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
            {/* Zalo cùng số hotline (+84) 777 68 58 79 */}
            <Social href="https://zalo.me/84777685879" label="Zalo (+84) 777 68 58 79">
              <ZaloIcon size={20} />
            </Social>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Biểu tượng Zalo một màu (lấy từ logo Zalo chính thức: khung bong bóng, chữ là phần rỗng), tô theo currentColor */
function ZaloIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 309.312 309.312" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M88.756,0.977c2.24-0.64,4.58-0.84,6.9-0.91c39.99,0.15,79.98-0.02,119.97,0.05 c10.69,0.13,21.44-0.59,32.05,1.04c14.69,1.12,28.83,7.34,39.76,17.17c13.72,13.11,21.04,31.99,21.27,50.82 c0.01,53.01-0.02,106.06,0.03,159.05c-0.14,0.31-0.41,0.95-0.55,1.27c-14.25,15.94-33.41,26.73-53.44,33.71 c-26.99,9.2-55.9,12.16-84.27,10c-28.37-2.44-56.96-9.85-81.02-25.53c-12.3,5.47-25.87,8.15-39.34,7.04 c-0.48-0.5-0.95-1-1.43-1.5c7.32-7.82,12.73-18.13,12.3-29.07c-0.06-5.1-3.89-8.81-6.19-13.01 c-13.74-23.47-20.22-50.62-21.6-77.62c-1.39-33.16,4.74-67.37,21.56-96.3C63.146,22.737,74.756,10.147,88.756,0.977z M204.436,101.347c0.09,23.97-0.15,47.95,0.11,71.91c1.58,5.59,8.57,2.9,12.77,3.49c-0.07-25.13-0.07-50.27,0-75.4 C213.016,101.347,208.726,101.347,204.436,101.347z M73.196,102.237c-0.02,4.24-0.05,8.49,0.04,12.73 c13.79-0.15,27.59-0.04,41.38-0.06c-13.42,16.95-27.06,33.74-40.54,50.65c-2.68,3.05-2.72,7.29-2.77,11.12 c18.12,0.19,36.25,0,54.38,0.1c2.07-0.02,4.57,0.15,5.95-1.75c2.2-2.94,1.01-6.89,1.28-10.28c-14.49,0-28.98,0.06-43.47-0.03 c13.63-16.98,26.98-34.18,40.62-51.16c2.62-3.16,2.84-7.42,2.98-11.33C113.096,102.087,93.156,102.217,73.196,102.237z M249.246,118.877c-8.54,1.81-16.19,7.52-20.15,15.33c-4.67,8.85-4.36,20.11,0.78,28.71c6.55,11.64,21.67,17.45,34.3,13 c14.87-4.48,23.87-21.97,18.94-36.68C279.186,125.097,263.606,115.667,249.246,118.877z M142.866,129.347 c-9.13,10.82-8.62,28.18,1.23,38.37c9.24,10.52,26.71,12.48,37.83,3.84c0.81,1.82,1.44,4.05,3.48,4.88 c2.91,0.6,5.92,0.25,8.88,0.33c-0.05-18.81-0.03-37.61-0.01-56.41c-4.03,0.02-8.05,0.01-12.08,0.03c0.03,0.94,0.1,2.81,0.13,3.75 c-3.08-1.87-6.27-3.63-9.79-4.52C161.876,116.567,149.776,120.787,142.866,129.347z" />
      <path d="M159.146,131.867c8.36-3.56,18.85,1.18,21.96,9.64c3.21,7.78-0.24,17.51-7.71,21.43 c-8.05,4.62-19.31,1.1-23.31-7.28C145.396,147.057,149.886,135.127,159.146,131.867z" />
      <path d="M249.006,131.617c8.74-3.58,19.59,1.6,22.39,10.58c3.35,9.07-2.36,20.14-11.81,22.4 c-8.28,2.5-17.81-2.48-20.64-10.62C235.526,145.367,240.246,134.707,249.006,131.617z" />
    </svg>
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
