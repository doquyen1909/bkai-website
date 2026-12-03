import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, CheckCircle2, Database, Network, Workflow, Layers, Sparkles, Search, Settings2, Repeat } from "lucide-react";
import { PageHero, Section } from "@/components/site/Blocks";
import { Reveal, StickySteps } from "@/components/site/Scrolly";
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
      { name: "description", content: "Bốn nhóm giải pháp: chuẩn hóa quy trình, đào tạo đội ngũ, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất." },
      { property: "og:title", content: "Giải pháp cho nhà máy – BKAI" },
      { property: "og:description", content: "Chuẩn hóa, đào tạo, số hóa dữ liệu và tích hợp AI theo lộ trình ba giai đoạn." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Solutions,
});

const PROBLEMS = [
  { icon: BarChart3, t: "Hiệu quả chưa đo được", d: "Phần mềm, thiết bị, AI dùng rời rạc từng bộ phận, không có số liệu trước – sau. Chi phí tăng mà chưa chứng minh được hiệu quả." },
  { icon: Workflow, t: "Quy trình chưa sẵn sàng", d: "Quy trình còn dựa vào kinh nghiệm và thao tác tay, mỗi phòng hiểu một kiểu. Số hóa lúc này chỉ làm sự lộn xộn nhanh và tốn kém hơn." },
  { icon: Database, t: "Thiếu nền móng dữ liệu", d: "AI cần dữ liệu sạch, hạ tầng kết nối và quy trình chuẩn. Thực tế dữ liệu vẫn nằm trên giấy, Excel và máy chưa kết nối." },
  { icon: Network, t: "AI chưa kết nối với nhau", d: "Mỗi phòng một công cụ AI, dữ liệu và chi phí trùng lặp. Báo cáo vẫn ghép tay, lãnh đạo thiếu một nguồn số liệu chung." },
];
const SOLUTIONS = [
  { n: "01", t: "Chuẩn hóa quy trình", img: training, d: "Khảo sát tại xưởng để mô tả đúng dòng công việc, xác định điểm nghẽn và chuẩn hóa quy trình theo năng lực thật. Cải tiến theo PDCA – SDCA gắn với Chất lượng – Chi phí – Tiến độ (QCD), để quy trình mới khả thi và duy trì được sau khi BKAI rời đi." },
  { n: "02", t: "Đào tạo đội ngũ", img: team, d: "Số hóa quy trình chưa chuẩn chỉ làm sai sót lan nhanh hơn, và hệ thống tốt sẽ bị bỏ không nếu đội ngũ thiếu kỹ năng. BKAI giữ nguyên tắc quy trình đi trước, công cụ theo sau, rồi đào tạo để doanh nghiệp tự làm chủ." },
  { n: "03", t: "Số hóa dữ liệu", img: aiCore, link: true, d: "Nền tảng dữ liệu cùng phần cứng IoT chi phí hợp lý ghi nhận ngay tại hiện trường và đưa về một nguồn. Lãnh đạo nắm tình hình gần như tức thời, giảm nhập liệu trùng lặp, phát hiện thất thoát sớm và quyết định dựa trên số thật." },
  { n: "04", t: "Tích hợp AI", img: platform, d: "AI chỉ tạo giá trị khi nằm trong hệ thống có dữ liệu vận hành. BKAI tích hợp AI trên quy trình, hạ tầng và dữ liệu đã chuẩn hóa thành một hệ sinh thái vận hành thống nhất, giúp doanh nghiệp giữ lợi thế cạnh tranh." },
];
const STEPS = [
  { icon: Search, n: "BƯỚC 01", t: "Chẩn đoán và đào tạo AI nền tảng", d: "Xác định điểm nghẽn, dữ liệu còn thiếu và mức sẵn sàng của doanh nghiệp.", items: ["Phỏng vấn lãnh đạo và các phòng ban", "Khảo sát công việc, dữ liệu, thiết bị tại xưởng", "Xác định baseline, điểm nghẽn, mục tiêu", "Đề xuất phạm vi số hóa theo mức ưu tiên", "Đào tạo ứng dụng AI cơ bản cho nhân sự đa phòng ban"] },
  { icon: Settings2, n: "BƯỚC 02", t: "Chuẩn hóa và số hóa", d: "Lắp thiết bị đo, số hóa công đoạn ưu tiên.", items: ["Đào tạo và tư vấn chuẩn hóa quy trình sản xuất", "Thống nhất biểu mẫu và cách ghi nhận dữ liệu", "Lắp thiết bị đo tại các điểm cần theo dõi", "Triển khai dashboard theo dõi vận hành", "AI trợ lý riêng cho từng phòng ban, dựa trên quy trình chuẩn và dữ liệu đã số hóa"], note: "Có thể tham khảo các công nghệ BKAI tự phát triển, đã triển khai và đóng gói." },
  { icon: Repeat, n: "BƯỚC 03", t: "Nhân rộng và duy trì", d: "Chuyển giao quy trình, dữ liệu, công cụ để doanh nghiệp tự duy trì cải tiến.", items: ["Chuẩn hóa tài liệu và hướng dẫn sử dụng", "Đào tạo nhân sự nội bộ làm chủ hệ thống", "Đánh giá định kỳ, cập nhật điểm nghẽn, mở rộng sang công đoạn phù hợp"] },
];

const VALUES = [
  { icon: Layers, layer: "Chuẩn hóa quy trình", t: "Chuẩn hóa đi trước", d: "Rà soát luồng việc, rõ trách nhiệm và chuẩn đầu ra từng công đoạn, để phần mềm theo đúng cách xưởng vận hành." },
  { icon: Database, layer: "Hạ tầng số và dữ liệu thông suốt", t: "Dữ liệu thông suốt", d: "Thiết bị, cảm biến IoT, hệ điều khiển và phần mềm nghiệp vụ nối về một nền tảng. Số liệu sản xuất, chất lượng, tiến độ được ghi tự động, không còn báo cáo tay lệch nhau." },
  { icon: Sparkles, layer: "Tự động hóa và AI tạo giá trị đo đếm được", t: "AI tạo giá trị đo được", d: "Cảnh báo sớm sự cố, tối ưu kế hoạch sản xuất, kiểm soát chất lượng bằng thị giác máy, giảm thời gian chờ và lãng phí. Hiệu quả đo bằng chỉ số thật, không theo cảm nhận." },
];

function Solutions() {
  return (
    <>
      <PageHero crumb="Giải pháp" eyebrow="GIẢI PHÁP" title="Giải pháp cho nhà máy" desc="Đánh giá, đào tạo, số hóa và tự động hóa theo đúng năng lực thực tế của từng doanh nghiệp." image={iot} />

      <Section id="thuc-trang">
        <StickySteps
          items={PROBLEMS}
          aside={() => (
            <div>
              <h2 className="h-section">Bài toán vận hành</h2>
              <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted-foreground">Trước khi đầu tư thêm công nghệ, doanh nghiệp cần biết mình đang ở đâu.</p>
            </div>
          )}
          renderStep={({ icon: I, t, d }, _i, on) => (
            <div className="py-3">
              <div
                className={`group relative flex gap-6 overflow-hidden rounded-2xl border p-7 transition-[transform,box-shadow,background-color,border-color] duration-500 ease-out md:p-8 ${
                  on
                    ? "border-primary/25 bg-white shadow-[0_30px_60px_-32px_rgba(14,35,80,0.55)] lg:-translate-y-1"
                    : "border-border bg-tint/50 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_48px_-30px_rgba(14,35,80,0.45)]"
                }`}
              >
                <span aria-hidden className={`absolute inset-y-6 left-0 w-[3px] rounded-r bg-[linear-gradient(180deg,#7fa6ff,#1f5bff)] transition-opacity duration-500 ${on ? "opacity-100" : "opacity-0"}`} />
                <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${on ? "bg-[linear-gradient(135deg,#4f86ff,#1f5bff)] text-white shadow-[0_8px_20px_-8px_rgba(31,91,255,0.7)]" : "bg-white text-primary ring-1 ring-border"}`}>
                  <I size={22} />
                </div>
                <div>
                  <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.015em]">{t}</h3>
                  <p className="mt-3 max-w-[560px] text-[16px] leading-[1.7] text-muted-foreground">{d}</p>
                </div>
              </div>
            </div>
          )}
        />
      </Section>

      <Section id="he-sinh-thai" tone="navy">
        <p className="mb-3.5 text-[12px] font-medium tracking-[0.12em] text-on-navy-soft">HỆ SINH THÁI</p>
        <h2 className="h-section">Bốn nhóm giải pháp</h2>
        <p className="mt-4 text-[15px] text-on-navy-soft">Bốn nhóm giải pháp dùng chung nền quy trình và dữ liệu, có thể triển khai riêng lẻ hoặc kết hợp với nhau.</p>
        <img
          src={ecosystem}
          alt="Hệ sinh thái giải pháp BKAI: nhóm đánh giá – chuẩn hóa quy trình vận hành; nhóm tự động hóa – số hóa – AI hóa; nhóm thương mại và tư vấn trang thiết bị công nghiệp"
          className="my-14 w-full rounded-lg"
        />
        <div className="flex flex-col gap-10">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.n} className="flex flex-col gap-6 md:flex-row">
              <div className="flex items-start gap-4 md:w-[300px]">
                <span className="bg-[linear-gradient(135deg,#9cc0ff_0%,#4f86ff_45%,#1f5bff_100%)] bg-clip-text text-[72px] font-light leading-none text-transparent md:ml-auto md:text-[88px]">{s.n}</span>
                <span className="mt-10 hidden h-px w-20 bg-primary md:block" />
              </div>
              <div className={`flex flex-1 flex-col bg-navy md:flex-row ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <div className="flex flex-1 flex-col justify-center p-10">
                  <p className="text-[24px] font-medium">{s.t}</p>
                  <p className="mt-5 text-[15px] leading-[1.65] text-on-navy-soft">{s.d}</p>
                  {s.link && (
                    <Link to="/cong-nghe" hash="iot" className="mt-5 inline-flex items-center gap-2 text-[14px] text-primary hover:underline">Xem nền tảng BKAI-IoT <ArrowRight size={16} /></Link>
                  )}
                </div>
                <img src={s.img} alt={s.t} className="h-[240px] object-cover md:h-auto md:w-1/2" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="quy-trinh" tone="tint">
        <StickySteps
          items={STEPS}
          aside={(a) => (
            <div>
              <h2 className="h-section">Lộ trình triển khai</h2>
              <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted-foreground">Ba giai đoạn: chẩn đoán hiện trạng, chuẩn hóa kết hợp số hóa, rồi nhân rộng và duy trì.</p>
              <ol className="relative mt-12 hidden flex-col gap-7 border-l border-border pl-8 lg:flex">
                {STEPS.map((s, i) => (
                  <li key={s.n} className="relative">
                    <span className={`absolute -left-[37px] top-1 size-3.5 rounded-full border-2 transition-colors ${i <= a ? "border-primary bg-primary" : "border-border bg-tint"}`} />
                    <p className={`text-[12px] font-medium tracking-[0.12em] transition-colors ${i === a ? "text-primary" : "text-muted-foreground"}`}>{s.n}</p>
                    <p className={`mt-1 text-[19px] font-medium transition-colors ${i === a ? "text-foreground" : "text-muted-foreground"}`}>{s.t}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
          renderStep={({ n, t, d, items, note }) => (
            <div className="border-t border-border py-12 lg:min-h-[52vh]">
              <p className="text-[14px] text-primary">{n.replace("BƯỚC", "Bước")}</p>
              <h3 className="mt-3 text-[26px] font-medium leading-[1.24] tracking-[-0.02em] text-balance">{t}</h3>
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
          items={VALUES}
          aside={(a) => (
            <div>
              <h2 className="h-section">Giá trị mang lại</h2>
              <p className="mt-5 max-w-[420px] text-[16px] leading-[1.65] text-muted-foreground">Chuẩn hóa quy trình đi cùng tích hợp công nghệ giúp gỡ điểm nghẽn và kiểm soát tài nguyên chặt chẽ hơn.</p>
              {/* Tháp 3 tầng: tầng đang đọc sáng lên, các tầng dưới đã "xây" giữ màu */}
              <div className="mt-12 flex flex-col items-center gap-2" aria-hidden>
                {[...VALUES].reverse().map((v) => {
                  const lvl = VALUES.indexOf(v);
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
          renderStep={({ t, d }, i) => (
            <div className="border-t border-border py-10 lg:min-h-[40vh]">
              <h3 className="text-[26px] font-medium leading-[1.24] tracking-[-0.02em]">{t}</h3>
              <p className="mt-4 max-w-[580px] text-[17px] leading-[1.7] text-muted-foreground">{d}</p>
            </div>
          )}
        />
      </Section>
    </>
  );
}
