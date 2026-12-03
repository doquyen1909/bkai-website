import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Blocks";
import { Reveal, useActiveStep } from "@/components/site/Scrolly";
import iot from "@/assets/iot-devices.jpg";
import iotBoard from "@/assets/iot-board.jpg";
import platform from "@/assets/automation-platform.jpg";
import devices from "@/assets/industrial-devices.jpg";
import aiCore from "@/assets/ai-core.jpg";

export const Route = createFileRoute("/cong-nghe")({
  head: () => ({
    meta: [
      { title: "Công nghệ và thiết bị – BKAI" },
      { name: "description", content: "Thiết bị công nghiệp, nền tảng BKAI-IoT và ứng dụng tại nhà máy cho quá trình chuẩn hóa, số hóa và AI hóa." },
      { property: "og:title", content: "Công nghệ và thiết bị – BKAI" },
      { property: "og:description", content: "Thiết bị, nền tảng IoT và dữ liệu cho nhà máy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tech,
});

/*
 * CONTENT LOCK: mọi chữ trên trang này lấy nguyên từ Figma (page "01 — Website Design",
 * frame "04 — Technology"). Chỉ đổi cách trình bày; muốn sửa chữ phải được BKAI duyệt trên Figma trước.
 */

// Ba ý của "Nền tảng BKAI-IoT" trên Figma; mỗi ý đi kèm một ảnh để cột ảnh đổi theo khi cuộn.
const IOT_POINTS = [
  { text: "Gateway và bo mạch IoT do BKAI phát triển", img: devices, alt: "Thiết bị công nghiệp và bo mạch BKAI-IoT" },
  { text: "Thu thập, đồng bộ dữ liệu từ nhiều kênh", img: devices, alt: "Thiết bị công nghiệp và bo mạch BKAI-IoT" },
  { text: "Giám sát và quản trị tập trung theo thời gian thực", img: aiCore, alt: "Dữ liệu SCADA, MES quy về hệ thống AI Core" },
];

const DEVICE_ROWS: [string, string][] = [
  ["Thiết bị điều khiển", "PLC, HMI, biến tần, cảm biến đo đạc, cơ cấu chấp hành và thiết bị truyền nhận dữ liệu hiện trường."],
  ["Nguyên tắc triển khai", "Chỉ đề xuất thiết bị khi đã rõ điểm đo, mục tiêu quản lý dữ liệu và phương án vận hành sau chuyển giao."],
];

const DEPLOY_ROWS: [string, string][] = [
  ["Gói giải pháp", "Trọn gói từ chẩn đoán, đào tạo, số hóa dữ liệu đến tự động hóa công đoạn."],
  ["Tích hợp tại hiện trường", "Lắp thiết bị đo, bảng giám sát tại nhà máy và chuyển giao vận hành."],
  ["Hạng mục kỹ thuật", "Chẩn đoán, đào tạo – tư vấn chuẩn hóa, lắp thiết bị đo, dashboard dữ liệu và tự động hóa chuyên biệt khi cần."],
  ["Phạm vi chuyển giao", "Bàn giao theo giai đoạn: quy trình, dữ liệu, hướng dẫn sử dụng và phương án duy trì."],
];

/** Mỗi dòng thông tin thành một ô nổi: vạch xanh trên đầu, rê chuột nhấc lên. */
function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-8 grid gap-4">
      {rows.map(([k, v], i) => (
        <Reveal key={k} delay={i * 90}>
          <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-white to-tint/60 p-6 shadow-[0_10px_30px_-24px_rgba(14,35,80,0.4)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_26px_50px_-26px_rgba(14,35,80,0.5)]">
            <span aria-hidden className="absolute inset-x-6 top-0 h-[3px] rounded-b bg-[linear-gradient(90deg,#1f5bff,#7fa6ff)] opacity-70 transition-opacity group-hover:opacity-100" />
            <dt className="text-[17px] font-semibold tracking-[-0.01em]">{k}</dt>
            <dd className="mt-2.5 text-[15px] leading-[1.65] text-muted-foreground">{v}</dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}

function Tech() {
  const { active, bind } = useActiveStep(IOT_POINTS.length);
  return (
    <>
      <PageHero crumb="Công nghệ" eyebrow="CÔNG NGHỆ" title="Công nghệ và thiết bị" desc="Thiết bị, nền tảng IoT và dữ liệu cho quá trình chuẩn hóa, số hóa và AI hóa." image={iot} />

      {/* Thiết bị công nghiệp: chữ bên trái, ảnh lớn tràn mép phải */}
      <section id="thiet-bi" className="scroll-mt-32 bg-background py-24 md:py-[120px]">
        <div className="container-bk grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="h-section">Thiết bị công nghiệp</h2>
              <p className="lead mt-5">Thiết bị điều khiển, đo đạc, truyền nhận dữ liệu và hiển thị tại hiện trường để số hóa những công đoạn cần theo dõi.</p>
            </Reveal>
            <Reveal delay={80} className="mt-12">
              <h3 className="text-[22px] font-semibold tracking-[-0.01em]">Thiết bị và linh kiện</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-muted-foreground">Hai nhóm: thiết bị điều khiển, đo đạc, giám sát tại hiện trường và thiết bị số hóa BKAI-IoT, chọn theo bài toán vận hành thực tế.</p>
            </Reveal>
            <Rows rows={DEVICE_ROWS} />
          </div>
          <Reveal variant="clip" className="lg:-mr-[calc((100vw-min(100vw,1440px))/2+clamp(20px,8.33vw,120px))]">
            <img src={iotBoard} alt="Bo mạch IoT do BKAI phát triển" className="aspect-[4/3] w-full rounded-l-2xl object-cover lg:aspect-auto lg:h-[600px]" />
          </Reveal>
        </div>
      </section>

      {/* Nền tảng BKAI-IoT: ảnh đứng yên bên trái, đổi theo từng ý khi cuộn */}
      <section id="iot" className="scroll-mt-24 bg-navy-deep text-on-navy">
        <div className="container-bk grid gap-12 py-24 md:py-[120px] lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="h-section">Nền tảng BKAI-IoT</h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-[1.65] text-on-navy-soft">Bộ gateway, bo mạch IoT chuyên dụng và nền tảng thu thập, đồng bộ dữ liệu đa kênh, phục vụ giám sát và quản trị tập trung theo thời gian thực.</p>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
              {IOT_POINTS.map((p, i) => (
                <img
                  key={p.text}
                  src={p.img}
                  alt={i === active ? p.alt : ""}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
                />
              ))}
            </div>
          </div>
          <ul className="lg:pt-[34vh] lg:pb-[20vh]">
            {IOT_POINTS.map((p, i) => (
              <li key={p.text} {...bind(i)} className="border-t border-on-navy/15 py-8 lg:py-[14vh]">
                <p className={`text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] transition-colors duration-500 md:text-[28px] ${i === active ? "text-on-navy" : "lg:text-on-navy-soft"}`}>{p.text}</p>
                <img src={p.img} alt={p.alt} loading="lazy" className="mt-6 aspect-[4/3] w-full rounded-xl object-cover lg:hidden" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ứng dụng tại nhà máy: ảnh bên trái đứng yên, nội dung bên phải */}
      <section id="ung-dung" className="scroll-mt-32 bg-background py-24 md:py-[120px]">
        <div className="container-bk grid items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
          <Reveal variant="zoom" className="overflow-hidden rounded-2xl lg:sticky lg:top-32">
            <img src={platform} alt="Nền tảng tự động hóa và AI của BKAI" className="aspect-[4/3] w-full object-cover" />
          </Reveal>
          <div>
            <Reveal>
              <h2 className="h-section">Ứng dụng tại nhà máy</h2>
              <p className="lead mt-5">Kết hợp tư vấn cải tiến với giải pháp công nghệ, để công cụ luôn chạy trên quy trình đã chuẩn hóa.</p>
            </Reveal>
            <Reveal delay={80} className="mt-12">
              <h3 className="text-[22px] font-semibold tracking-[-0.01em]">Hình thức triển khai</h3>
              <p className="mt-3 text-[16px] leading-[1.65] text-muted-foreground">Cách BKAI đưa thiết bị và nền tảng vào vận hành thực tế.</p>
            </Reveal>
            <Rows rows={DEPLOY_ROWS} />
          </div>
        </div>
      </section>

      {/* Hình ảnh */}
    </>
  );
}
