import { Link } from "@tanstack/react-router";
import { SplitText } from "@/components/site/SplitText";
import { useI18n } from "@/lib/i18n";

/**
 * Tiêu đề section kiểu trang chủ: chữ hiện dần từng ký tự, nửa sau tô màu gradient nhấn.
 * Phần nhấn = nửa cuối các từ (ví dụ "Bài toán | vận hành"); tiêu đề 1 từ thì không nhấn.
 */
export function SectionTitle({ text, className = "" }: { text: string; className?: string }) {
  const words = text.trim().split(/[\s\u00a0]+/);
  const n = Math.floor(words.length / 2);
  // Cắt theo vị trí ký tự để giữ nguyên loại khoảng trắng (thường / không ngắt) của chuỗi gốc
  let cut = text.length;
  if (n > 0) {
    const re = /[\s\u00a0]+/g;
    const gaps: number[] = [];
    let m: RegExpExecArray | null;
    while ((m = re.exec(text.trim()))) gaps.push(m.index + m[0].length);
    cut = gaps[gaps.length - n] ?? text.length;
  }
  const head = text.trim().slice(0, cut);
  const tail = text.trim().slice(cut);
  return (
    <h2 className={`h-section ${className}`}>
      <SplitText text={head} staggerMs={16} />
      {tail && <SplitText text={tail} staggerMs={16} baseDelayMs={120} charClassName="gradient-ramp-light" />}
    </h2>
  );
}

/**
 * Khối đầu trang con đã được bỏ theo yêu cầu (không mang thêm thông tin).
 * Giữ lại một h1 ẩn để trang vẫn có tiêu đề cho SEO và trình đọc màn hình.
 */
export function PageHero({ title }: { crumb: string; eyebrow: string; title: string; desc: string; image: string }) {
  return <h1 className="sr-only">{title}</h1>;
}

export function PageHeroLegacy({ crumb, eyebrow, title, desc, image }: { crumb: string; eyebrow: string; title: string; desc: string; image: string }) {
  const { t, lp } = useI18n();
  return (
    <section className="relative overflow-hidden bg-navy-deep text-on-navy">
      <div className="container-bk relative z-10 py-20 md:py-24">
        <div className="md:max-w-[58%]">
        <p className="mb-4 text-[13px] font-light text-on-navy-soft">
          <Link to={lp("/")} className="hover:text-on-navy">{t.common.home}</Link> <span className="mx-1.5">/</span> {crumb}
        </p>
        {/* eyebrow trùng ý với breadcrumb nên không hiển thị; giữ prop để không đổi API */}
        <span hidden>{eyebrow}</span>
        <h1 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.025em] text-balance lg:text-[60px]">{title}</h1>
        <p className="mt-6 max-w-[540px] text-[17px] leading-[1.6] text-on-navy-soft">{desc}</p>
        </div>
      </div>
      <img src={image} alt="" className="absolute inset-y-0 right-0 hidden h-full w-[34%] object-cover md:block" />
    </section>
  );
}

export function SectionHead({ eyebrow, title, aside, center }: { eyebrow?: string; title: string; aside?: string; center?: boolean }) {
  if (center) {
    return (
      <div className="mb-12 text-center">
        {eyebrow && <p className="eyebrow mb-3.5">{eyebrow}</p>}
        <SectionTitle text={title} />
        {aside && <p className="mt-4 text-[15px] text-muted-foreground">{aside}</p>}
      </div>
    );
  }
  return (
    <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="md:max-w-[760px]">
        {eyebrow && <p className="eyebrow mb-3.5">{eyebrow}</p>}
        <SectionTitle text={title} />
      </div>
      {aside && <p className="text-[15px] leading-[1.65] text-muted-foreground md:max-w-[440px]">{aside}</p>}
    </div>
  );
}

export function Section({ id, tone = "light", children }: { id?: string; tone?: "light" | "tint" | "navy"; children: React.ReactNode }) {
  const bg = tone === "tint" ? "bg-tint" : tone === "navy" ? "bg-navy-deep text-on-navy" : "bg-background";
  return (
    <section id={id} className={`${bg} scroll-mt-32 py-20 md:py-[110px]`}>
      <div className="container-bk">{children}</div>
    </section>
  );
}
