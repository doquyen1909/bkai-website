import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import hero from "@/assets/hero-bkai.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BKAI – Xây dựng nền tảng vận hành thông minh" },
      { name: "description", content: "BKAI phát triển giải pháp công nghệ chuyên biệt trên nền quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất gỡ điểm nghẽn vận hành." },
      { property: "og:title", content: "BKAI – Xây dựng nền tảng vận hành thông minh" },
      { property: "og:description", content: "Chuẩn hóa quy trình, số hóa dữ liệu và tích hợp AI cho nhà máy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STATS: [string, string][] = [
  ["2019", "Năm thành lập, tiền thân là SSB"],
  ["3–5", "Ngày chẩn đoán tại xưởng"],
  ["12h", "Phản hồi sự cố sau chuyển giao"],
];

/** Đếm phần số đầu tiên từ thấp lên đúng giá trị (giữ nguyên phần chữ, ví dụ "12h", "3–5"). */
function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? Number(m[1]) : 0;
  const from = target > 1000 ? target - 30 : 0;
  const [n, setN] = useState(m ? from : target);
  useEffect(() => {
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(target);
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1200);
      setN(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  if (!m) return <>{value}</>;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden>{n}{m[2]}</span>
    </>
  );
}

function Index() {
  return (
    <section className="bg-background pb-12">
      <div className="container-bk flex flex-col lg:flex-row">
        <div className="relative min-h-[560px] flex-1 overflow-hidden lg:flex-[816]">
          <img src={hero} alt="Kỹ sư BKAI làm việc tại xưởng" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="absolute inset-0 bg-hero-fade" />
          <div className="relative flex h-full min-h-[560px] flex-col justify-center gap-5 p-8 text-on-navy md:p-12">
            <h1 className="text-[40px] font-medium leading-[1.08] tracking-[-0.035em] md:text-[64px]">
              Xây dựng nền tảng<br />vận hành thông minh
            </h1>
            <p className="max-w-[520px] text-[16px] leading-[1.65]">
              BKAI làm giải pháp công nghệ riêng trên nền quy trình đã <span className="whitespace-nowrap">chuẩn hóa,</span> giúp <span className="whitespace-nowrap">doanh nghiệp</span> sản xuất gom <span className="whitespace-nowrap">dữ liệu</span> rời rạc và gỡ <span className="whitespace-nowrap">điểm nghẽn</span> <span className="whitespace-nowrap">vận hành.</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/lien-he" className="rounded-full bg-background px-[22px] py-3 text-[14px] font-medium text-foreground hover:bg-accent">Đăng ký khảo sát</Link>
              <Link to="/giai-phap" className="rounded-full border border-on-navy/50 px-[22px] py-3 text-[14px] font-medium hover:bg-on-navy/10">Xem giải pháp</Link>
            </div>
          </div>
        </div>
        {/* Bảng số liệu: nền có chiều sâu (ánh xanh góc trên), số gradient, số đếm lên khi tải */}
        <div className="relative isolate flex flex-col overflow-hidden px-10 pb-10 pt-8 text-on-navy shadow-[0_30px_60px_-30px_rgba(6,19,46,0.7)] lg:-my-6 lg:flex-[384] lg:rounded-r-2xl">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(110%_70%_at_100%_0%,rgba(31,91,255,0.45),transparent_60%),radial-gradient(80%_60%_at_0%_100%,rgba(31,91,255,0.18),transparent_70%),linear-gradient(180deg,#0e2350_0%,#06132e_100%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:32px_32px]" />
          {STATS.map(([n, l], i) => (
            <div
              key={n}
              style={{ animationDelay: `${150 + i * 150}ms` }}
              className="group flex flex-col gap-2 border-b sm:flex-row sm:items-center sm:gap-5 border-on-navy/10 py-7 animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700 last:border-0"
            >
              <p className="w-[104px] shrink-0 bg-[linear-gradient(135deg,#ffffff_20%,#9cc0ff_100%)] bg-clip-text text-[44px] font-semibold leading-none tracking-[-0.03em] text-transparent md:w-[132px] md:text-[56px]">
                <CountUp value={n} />
              </p>
              <p className="text-[15px] leading-[1.6] text-on-navy-soft transition-colors group-hover:text-on-navy">{l}</p>
            </div>
          ))}
          <div className="flex-1" />
          <p className="mt-6 flex items-center gap-3 text-[12px] font-medium tracking-[0.12em] text-on-navy-soft">
            <span className="h-px w-8 bg-primary" />
            TINH GỌN · TRÍ TUỆ · BỨT PHÁ
          </p>
        </div>
      </div>
    </section>
  );
}
