import logo from "@/assets/bkai-logo.png";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

type NavItem = { label: string; to: string; children?: { label: string; to: string; hash?: string }[] };

export const NAV: NavItem[] = [
  { label: "Về BKAI", to: "/ve-bkai", children: [
    { label: "Tổng quan", to: "/ve-bkai" },
    { label: "Giá trị định hướng", to: "/ve-bkai", hash: "gia-tri" },
    { label: "Đội ngũ", to: "/ve-bkai", hash: "doi-ngu" },
  ] },
  { label: "Giải pháp", to: "/giai-phap", children: [
    { label: "Bài toán vận hành", to: "/giai-phap", hash: "thuc-trang" },
    { label: "Hệ sinh thái giải pháp", to: "/giai-phap", hash: "he-sinh-thai" },
    { label: "Lộ trình triển khai", to: "/giai-phap", hash: "quy-trinh" },
  ] },
  { label: "Công nghệ", to: "/cong-nghe", children: [
    { label: "Thiết bị công nghiệp", to: "/cong-nghe", hash: "thiet-bi" },
    { label: "Nền tảng BKAI-IoT", to: "/cong-nghe", hash: "iot" },
    { label: "Ứng dụng tại nhà máy", to: "/cong-nghe", hash: "ung-dung" },
  ] },
  { label: "Hoạt động", to: "/hoat-dong" },
  { label: "Liên hệ", to: "/lien-he", children: [
    { label: "Đăng ký khảo sát", to: "/lien-he" },
    { label: "Câu hỏi thường gặp", to: "/lien-he", hash: "hoi-dap" },
  ] },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={className} aria-label="BKAI – Trang chủ">
      <img src={logo} alt="BKAI Technology Solutions" className="h-[50px] w-[96px] object-contain" />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background shadow-[0_1px_0_var(--color-border)]">
      <div className="bg-primary text-primary-foreground">
        <div className="container-bk flex items-center justify-between py-2 text-[13px] font-light">
          <div className="flex gap-6">
            <a href="mailto:contact@bkaitech.vn" className="flex items-center gap-1.5"><Mail size={14} />contact@bkaitech.vn</a>
            <span className="hidden items-center gap-1.5 sm:flex"><MapPin size={14} />Trần Thánh Tông, P. Tân Sơn, TP.HCM</span>
          </div>
          <a href="tel:+84777685879" className="flex items-center gap-1.5"><Phone size={14} />(+84) 777 68 58 79</a>
        </div>
      </div>
      <div className="container-bk flex items-center justify-between py-4">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                to={item.to}
                className="flex items-center gap-1.5 py-2.5 text-[15px] transition-colors hover:text-primary"
                activeProps={{ className: "text-primary underline underline-offset-4" }}
              >
                {item.label}
                {item.children && <ChevronDown size={12} className="transition-transform group-hover:rotate-180" />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full w-[260px] translate-y-1 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link key={c.label} to={c.to} {...(c.hash ? { hash: c.hash } : {})} className="flex h-[46px] items-center border-b bg-background px-[18px] text-[15px] last:border-0 hover:bg-tint hover:text-primary">
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link to="/lien-he" className="hidden rounded-full bg-primary px-[22px] py-1.5 text-[15px] text-primary-foreground transition-opacity hover:opacity-90 lg:inline-flex">
          Đăng ký khảo sát
        </Link>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Mở menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t lg:hidden">
          <div className="container-bk flex flex-col py-3">
            {NAV.map((item) => (
              <Link key={item.label} to={item.to} onClick={() => setOpen(false)} className="py-3 text-[15px]" activeProps={{ className: "text-primary" }}>
                {item.label}
              </Link>
            ))}
            <Link to="/lien-he" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-primary px-5 py-2 text-center text-primary-foreground">Đăng ký khảo sát</Link>
          </div>
        </div>
      )}
    </header>
  );
}
