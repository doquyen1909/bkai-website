import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, Gem, ShieldCheck, Lock, Gauge, Target, Briefcase, Cpu } from "lucide-react";
import { PageHero, Section, SectionHead } from "@/components/site/Blocks";
import { Reveal, StickySteps } from "@/components/site/Scrolly";
import team from "@/assets/team.jpg";
import training from "@/assets/training.jpg";
import fdi from "@/assets/fdi-cover.jpg";
import nawa from "@/assets/clients/client-nawa.png";
import daeha from "@/assets/clients/client-daeha-cable.png";
import nhatthong from "@/assets/clients/client-nhat-thong.png";
import luxta from "@/assets/clients/client-nam-do-luxta.png";
import ttb from "@/assets/clients/client-thien-thanh-binh.png";
import vsm from "@/assets/clients/client-vsm.png";
import nguyenphuc from "@/assets/clients/client-nguyen-phuc.png";
import ontops from "@/assets/clients/client-ontops.png";

export const Route = createFileRoute("/ve-bkai")({
  head: () => ({
    meta: [
      { title: "Về BKAI – Từ chuẩn hóa đến AI hóa" },
      { name: "description", content: "Câu chuyện, hành trình phát triển, giá trị định hướng và đội ngũ chuyên gia của BKAI." },
      { property: "og:title", content: "Về BKAI – Từ chuẩn hóa đến AI hóa" },
      { property: "og:description", content: "Câu chuyện, giá trị định hướng và đội ngũ chuyên gia của BKAI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const MILESTONES = [
  { year: "2019", title: "Thành lập", desc: "Tiền thân là Công ty CP Đào tạo và Tư vấn SSB, tập trung đánh giá, đào tạo và tư vấn cải tiến cho doanh nghiệp vừa và nhỏ." },
  { year: "2025", title: "Tái cấu trúc", desc: "Mở rộng hệ sinh thái sản phẩm và dịch vụ tự động hóa tích hợp AI, với phương châm “Tinh gọn – Trí tuệ – Bứt phá”." },
  { year: "2026", title: "Doanh nghiệp FDI Nhật Bản", desc: "Triển khai module đầu tiên của chương trình chuyển đổi số định hướng ứng dụng AI cho một đơn vị gia công cơ khí chính xác Nhật Bản.", img: fdi },
] as { year: string; title: string; desc: string; img?: string }[];
const CLIENTS = [
  { src: nawa, alt: "NAWA Precision" },
  { src: daeha, alt: "Daeha Cable VN" },
  { src: nhatthong, alt: "Nhất Thống" },
  { src: luxta, alt: "Nam Đô Luxta" },
  { src: ttb, alt: "Thiên Thanh Bình" },
  { src: vsm, alt: "VSM Việt Sơn Mechanical" },
  { src: nguyenphuc, alt: "Nguyên Phúc" },
  { src: ontops, alt: "ONTOPS" },
];

function About() {
  return (
    <>
      <PageHero crumb="Về BKAI" eyebrow="VỀ BKAI" title="Từ chuẩn hóa đến AI hóa" desc="Đơn vị tư vấn và công nghệ đồng hành cùng doanh nghiệp sản xuất vừa và nhỏ trong chuẩn hóa, số hóa và AI hóa vận hành." image={team} />

      {/* Câu chuyện BKAI: chữ bên trái, ảnh lớn bên phải, không khung nền */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow mb-4">CÂU CHUYỆN BKAI</p>
            <h2 className="h-section"><span className="whitespace-nowrap">Chuẩn hóa trước,</span> <span className="whitespace-nowrap">số hóa sau</span></h2>
            <p className="lead mt-6 text-foreground">BKAI bắt đầu từ quy trình thực tế tại nhà máy, rồi mới đưa công nghệ vào.</p>
            <p className="mt-5 text-[16px] leading-[1.7] text-muted-foreground">BKAI đánh giá, chẩn đoán hoạt động, đào tạo và tư vấn cải tiến để doanh nghiệp vận hành hiệu quả hơn, đồng thời phát triển công nghệ chuyển đổi số dành riêng cho sản xuất.</p>
            <Link to="/hoat-dong" className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-primary">
              Xem hoạt động <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
          <Reveal variant="zoom" className="overflow-hidden rounded-2xl">
            <img src={training} alt="Buổi đào tạo, tư vấn tại nhà máy" className="aspect-[4/3] w-full object-cover" />
          </Reveal>
        </div>
      </Section>

      {/* Hành trình phát triển: năm lớn đứng yên bên trái, đổi theo mốc đang đọc */}
      <Section tone="tint">
        <StickySteps
          items={MILESTONES}
          aside={(a) => (
            <div>
              <p className="eyebrow mb-4">CỘT MỐC</p>
              <h2 className="h-section">Hành trình phát triển</h2>
              <p key={MILESTONES[a]!.year} className="text-gradient mt-10 hidden animate-in fade-in slide-in-from-bottom-3 text-[120px] font-semibold leading-none tracking-[-0.04em] duration-500 lg:block">
                {MILESTONES[a]!.year}
              </p>
              <ol className="mt-10 hidden gap-6 lg:flex">
                {MILESTONES.map((x, i) => (
                  <li key={x.year} className="flex items-center gap-2 text-[15px]">
                    <span className={`size-2.5 rounded-full transition-colors duration-500 ${i <= a ? "bg-primary" : "bg-border"}`} />
                    <span className={i === a ? "font-semibold text-foreground" : "text-muted-foreground"}>{x.year}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          renderStep={(x) => (
            <div className="border-t border-border py-12 lg:flex lg:min-h-[60vh] lg:flex-col lg:justify-center">
              <p className="text-gradient text-[40px] font-semibold leading-none lg:hidden">{x.year}</p>
              <h3 className="mt-4 text-[26px] font-semibold leading-[1.25] tracking-[-0.015em] lg:mt-0">{x.title}</h3>
              <p className="mt-3 max-w-[560px] text-[17px] leading-[1.7] text-muted-foreground">{x.desc}</p>
              {x.img && (
                <Reveal variant="zoom" className="mt-8 overflow-hidden rounded-2xl">
                  <img src={x.img} alt={x.title} className="aspect-[16/10] w-full object-cover" />
                </Reveal>
              )}
            </div>
          )}
        />
      </Section>

      <Section id="gia-tri">
        <SectionHead eyebrow="VỀ BKAI" title="Giá trị định hướng" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Eye, t: "Tầm nhìn", d: "Phát triển nền tảng chuyển đổi số toàn diện, chuyên biệt cho doanh nghiệp sản xuất." },
            { icon: Target, t: "Sứ mệnh", d: "Nâng cao năng lực quản trị và sản xuất cho doanh nghiệp vừa và nhỏ tại Việt Nam." },
            { icon: Gem, t: "Giá trị cốt lõi", d: "Tinh gọn – Trí tuệ – Bứt phá", dark: true },
          ].map(({ icon: I, t, d, dark }, i) => (
            <Reveal key={t} delay={i * 100}>
              <div
                className={`relative isolate h-full overflow-hidden rounded-2xl px-8 py-9 transition-[transform,box-shadow] duration-300 ease-out hover:z-10 hover:-translate-y-2 hover:scale-[1.03] ${
                  dark
                    ? "text-on-navy shadow-[0_24px_48px_-24px_rgba(6,19,46,0.6)] hover:shadow-[0_32px_60px_-24px_rgba(6,19,46,0.7)]"
                    : "border border-border bg-gradient-to-b from-white to-tint hover:shadow-[0_24px_48px_-28px_rgba(14,35,80,0.35)]"
                }`}
              >
                {dark && <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(31,91,255,0.5),transparent_60%),linear-gradient(180deg,#0e2350,#06132e)]" />}
                <div className={`flex size-[52px] items-center justify-center rounded-xl ${dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-[linear-gradient(135deg,#4f86ff,#1f5bff)] text-white shadow-[0_8px_20px_-8px_rgba(31,91,255,0.7)]"}`}><I size={24} /></div>
                <p className="mt-6 text-[24px] font-semibold tracking-[-0.01em]">{t}</p>
                <p className={`mt-3 text-[16px] leading-[1.65] ${dark ? "text-on-navy-soft" : "text-muted-foreground"}`}>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="bg-background pb-20 md:pb-[110px]">
        <div className="container-bk">
          <SectionHead eyebrow="CAM KẾT" title="Tiêu chuẩn tuân thủ" aside="Ba nhóm tiêu chuẩn chung BKAI áp dụng trong mọi dự án." />
          <Reveal className="relative isolate grid rounded-2xl text-on-navy shadow-[0_30px_60px_-30px_rgba(6,19,46,0.6)] md:grid-cols-3">
            <div aria-hidden className="absolute inset-0 -z-10 rounded-2xl bg-[radial-gradient(60%_120%_at_0%_0%,rgba(31,91,255,0.35),transparent_60%),radial-gradient(50%_100%_at_100%_100%,rgba(31,91,255,0.25),transparent_60%),linear-gradient(180deg,#0e2350,#06132e)]" />
            {[
              { icon: ShieldCheck, t: "An toàn thiết bị", d: "An toàn điện và an toàn thiết bị khi lắp đặt, vận hành." },
              { icon: Lock, t: "Bảo mật dữ liệu", d: "Bảo mật và truyền nhận dữ liệu theo yêu cầu của từng doanh nghiệp." },
              { icon: Gauge, t: "Đo lường vận hành", d: "Đo lường, đánh giá năng suất, chất lượng và hiệu quả vận hành." },
            ].map(({ icon: I, t, d }) => (
              <div key={t} className="group relative border-on-navy/10 px-8 py-10 transition-[transform,background-color,box-shadow] duration-300 ease-out hover:z-10 hover:-translate-y-2 hover:scale-[1.03] hover:rounded-2xl hover:bg-[#13306b] hover:shadow-[0_28px_50px_-20px_rgba(0,0,0,0.6)] md:border-r md:last:border-0">
                <I size={28} className="text-[#7fa6ff] transition-transform duration-300 group-hover:-translate-y-0.5" />
                <p className="mt-4 text-[20px] font-semibold">{t}</p>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-on-navy-soft">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Section id="doi-ngu" tone="tint">
        {/* Đội ngũ: ảnh lớn bên trái (đứng yên khi cuộn), tiêu đề + 2 vai trò bên phải */}
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal variant="zoom" className="relative overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(14,35,80,0.5)] lg:sticky lg:top-32">
            <img src={team} alt="Đội ngũ BKAI" className="aspect-[4/5] w-full object-cover object-top" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#06132e]/70 to-transparent" />
          </Reveal>
          <div className="lg:py-6">
            <Reveal>
              <p className="eyebrow mb-4">ĐỘI NGŨ</p>
              <h2 className="h-section">Đội ngũ chuyên gia</h2>
              <p className="mt-5 text-[22px] font-medium leading-[1.45] tracking-[-0.01em] text-balance">Kết hợp chuyên môn vận hành và năng lực công nghệ.</p>
            </Reveal>
            <div className="mt-10 flex flex-col gap-5">
              {[
                { icon: Briefcase, t: "Chuyên gia tư vấn", d: "Nhiều năm điều hành tại doanh nghiệp trong nước và FDI. Đánh giá, đào tạo và tư vấn theo một lộ trình chung để giữ chất lượng đồng đều giữa các dự án, rồi chuyển giao cách duy trì cải tiến cho đội nội bộ." },
                { icon: Cpu, t: "Kỹ sư công nghệ", d: "Phối hợp với chuyên gia tư vấn để phát triển giải pháp công nghệ riêng cho từng khách hàng: thiết kế máy, tự động hóa, kết nối dữ liệu và tích hợp AI trên nền quy trình đã chuẩn hóa." },
              ].map(({ icon: I, t, d }, i) => (
                <Reveal key={t} delay={i * 120}>
                  <div className="group flex gap-5 rounded-2xl border border-border bg-gradient-to-b from-white to-white/70 p-7 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-26px_rgba(14,35,80,0.45)]">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#4f86ff,#1f5bff)] text-white shadow-[0_8px_20px_-8px_rgba(31,91,255,0.7)] transition-transform duration-300 group-hover:scale-105">
                      <I size={22} />
                    </div>
                    <div>
                      <p className="text-[20px] font-semibold tracking-[-0.01em]">{t}</p>
                      <p className="mt-2 text-[16px] leading-[1.65] text-muted-foreground">{d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <section className="bg-background py-20 md:py-[110px]">
        <div className="container-bk">
          <Reveal>
            <h2 className="h-section text-center">Đồng hành cùng doanh nghiệp</h2>
          </Reveal>
          {/* Rê chuột tới logo nào, logo đó nổi lên; các logo còn lại lùi nhẹ */}
          <div className="group/logos mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {CLIENTS.map((c, i) => (
              <Reveal key={c.alt} delay={i * 60} className="relative hover:z-10">
              <div
                className="flex h-32 items-center justify-center rounded-2xl border border-border bg-gradient-to-b from-white to-tint p-6 shadow-[0_10px_30px_-22px_rgba(14,35,80,0.35)] transition-[transform,box-shadow,opacity] duration-300 ease-out group-hover/logos:opacity-55 hover:z-10 hover:-translate-y-2 hover:scale-105 hover:!opacity-100 hover:border-primary/30 hover:shadow-[0_28px_50px_-22px_rgba(14,35,80,0.5)]"
              >
                <img src={c.src} alt={c.alt} loading="lazy" className="max-h-16 max-w-[160px] object-contain" />
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
