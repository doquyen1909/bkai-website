import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Section } from "@/components/site/Blocks";

export const Route = createFileRoute("/lien-he")({
  head: () => ({
    meta: [
      { title: "Liên hệ – Đăng ký khảo sát nhà máy | BKAI" },
      { name: "description", content: "Để lại thông tin, kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát trực tiếp tại nhà máy. Hotline (+84) 777 68 58 79." },
      { property: "og:title", content: "Đăng ký khảo sát – BKAI" },
      { property: "og:description", content: "Kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát tại nhà máy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

type Field = "name" | "company" | "phone" | "email" | "note";

// Nhãn, placeholder và thông báo lỗi lấy theo biểu mẫu trên bkaitech.vn.
const FIELDS: { name: Field; label: string; ph: string; type?: string; multiline?: boolean; check: (v: string) => string | null }[] = [
  { name: "name", label: "Họ và tên", ph: "Ví dụ: Nguyễn Văn A", check: (v) => (v ? null : "Vui lòng điền họ và tên.") },
  { name: "company", label: "Doanh nghiệp / Nhà máy", ph: "Ví dụ: Nhà máy Cơ khí BKAI", check: (v) => (v ? null : "Vui lòng điền tên doanh nghiệp.") },
  {
    name: "phone", label: "Số điện thoại", ph: "Ví dụ: 0987654321", type: "tel",
    check: (v) => (/^0\d{9}$/.test(v.replace(/[\s.]/g, "")) ? null : "Số điện thoại không hợp lệ (yêu cầu số điện thoại Việt Nam gồm 10 chữ số)."),
  },
  {
    name: "email", label: "Email doanh nghiệp", ph: "Ví dụ: contact@bkaitech.vn", type: "email",
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "Địa chỉ Email không đúng định dạng."),
  },
  {
    name: "note", label: "Tình trạng vận hành cần chẩn đoán", multiline: true,
    ph: "Ví dụ: Dữ liệu sản xuất ghi tay chưa tập trung, lỗi dừng máy chưa rõ nguyên nhân...",
    check: (v) => (v ? null : "Vui lòng nhập nội dung mô tả tình trạng."),
  },
];

// Câu trả lời theo phần Hỏi đáp trên bkaitech.vn.
const FAQ: [string, string][] = [
  ["BKAI hỗ trợ những ngành nào?", "Gia công cơ khí, in – bao bì, dệt may – da giày, thực phẩm và các ngành sản xuất khác."],
  ["Thời gian triển khai bao lâu?", "Đánh giá, chẩn đoán hiện trạng mất khoảng 3–5 ngày. Đào tạo, tư vấn triển khai trong 3–12 tháng, tùy kết quả khảo sát và nguyện vọng của doanh nghiệp."],
  ["Dữ liệu được bảo mật như thế nào?", "BKAI kiểm soát an toàn thông tin bằng phân quyền truy cập, quản lý luồng dữ liệu và cấu hình truyền nhận dữ liệu theo yêu cầu bảo mật của từng doanh nghiệp."],
  ["Hệ thống có thể mở rộng không?", "Hoàn toàn có thể. Thiết bị chuẩn công nghiệp và nền tảng do BKAI tự phát triển cho phép mở rộng linh hoạt theo quy mô máy móc, dây chuyền và nhu cầu quản trị."],
  ["BKAI hỗ trợ thế nào sau chuyển giao?", "Hỗ trợ kỹ thuật trực tiếp qua hotline (+84) 777 68 58 79, cam kết phản hồi và khắc phục sự cố trong vòng 12 giờ. BKAI đồng hành bảo hành hệ thống lâu dài."],
];

// Địa chỉ API nhận form. Chưa cấu hình thì form báo lỗi thay vì giả vờ gửi thành công.
const ENDPOINT = import.meta.env["VITE_CONTACT_ENDPOINT"] as string | undefined;

type Status = "idle" | "sending" | "success" | "error";

function Contact() {
  const [values, setValues] = useState<Record<Field, string>>({ name: "", company: "", phone: "", email: "", note: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [open, setOpen] = useState<number | null>(null);

  const validate = (name: Field, v: string) => FIELDS.find((f) => f.name === name)!.check(v.trim());

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    for (const f of FIELDS) {
      const err = validate(f.name, values[f.name]);
      if (err) next[f.name] = err;
    }
    setErrors(next);
    const first = FIELDS.find((f) => next[f.name]);
    if (first) {
      document.getElementById(`f-${first.name}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      if (!ENDPOINT) throw new Error("VITE_CONTACT_ENDPOINT chưa được cấu hình");
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      setValues({ name: "", company: "", phone: "", email: "", note: "" });
    } catch (err) {
      console.error("Gửi form liên hệ thất bại:", err);
      setStatus("error");
    }
  }

  const base = "w-full rounded-[4px] border px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted-foreground";

  return (
    <>
      <section id="dang-ky-khao-sat" className="scroll-mt-32 bg-navy-deep py-20 text-on-navy md:py-[110px]">
        <div className="container-bk grid gap-16 lg:grid-cols-[480px_1fr] lg:gap-20">
          <div>
            <nav aria-label="Breadcrumb" className="text-[13px] font-light text-on-navy-soft">
              <Link to="/" className="hover:text-on-navy">Trang chủ</Link> <span className="mx-1.5">/</span> Liên hệ
            </nav>
            <h1 className="mt-3.5 text-[40px] font-medium tracking-[-0.03em]">Đăng ký khảo sát</h1>
            <p className="mt-7 text-[15px] leading-[1.65] text-on-navy-soft">Để lại thông tin, kỹ sư BKAI sẽ liên hệ để hẹn lịch khảo sát trực tiếp tại nhà máy.</p>
            <div className="mt-7 border-t border-on-navy/15 pt-7">
              <p className="text-[12px] font-medium tracking-[0.12em] text-on-navy-soft">TƯ VẤN 24/7</p>
              <a href="tel:+84777685879" className="mt-3 block text-[16px] font-medium hover:underline">Hotline (+84) 777 68 58 79</a>
              <a href="mailto:contact@bkaitech.vn" className="mt-2.5 block text-[16px] font-medium hover:underline">contact@bkaitech.vn</a>
            </div>
          </div>

          <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4 rounded-[4px] bg-card p-8 text-card-foreground">
            <p className="text-[19px] font-medium">Thông tin yêu cầu</p>
            <p className="text-[14px] text-muted-foreground">Mô tả ngắn điểm nghẽn bạn đang gặp để kỹ sư chuẩn bị trước buổi khảo sát.</p>
            {FIELDS.map((f) => {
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
                onBlur: () => values[f.name] && setErrors((x) => ({ ...x, [f.name]: validate(f.name, values[f.name]) ?? undefined })),
                className: cls,
              };
              return (
                <div key={f.name} className="flex flex-col gap-1.5">
                  <label htmlFor={common.id} className="text-[14px]">
                    {f.label} <span className="text-primary">*</span>
                  </label>
                  {f.multiline ? <textarea rows={4} {...common} /> : <input type={f.type ?? "text"} {...common} />}
                  {err && <p id={`e-${f.name}`} className="text-[13px] text-red-600">{err}</p>}
                </div>
              );
            })}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-1 self-start rounded-full bg-primary px-[22px] py-2.5 text-[14px] font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? "Đang gửi…" : "Gửi yêu cầu"}
            </button>
            <div aria-live="polite">
              {status === "success" && (
                <p className="rounded-[4px] border border-green-700/40 bg-green-700/10 px-4 py-3 text-[15px] text-green-800">
                  Cảm ơn quý khách! BKAI đã nhận được yêu cầu tư vấn và sẽ liên hệ lại trong thời gian sớm nhất.
                </p>
              )}
              {status === "error" && (
                <p className="rounded-[4px] border border-red-600/40 bg-red-600/10 px-4 py-3 text-[15px] text-red-700">
                  Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline (+84) 777 68 58 79.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      <Section id="hoi-dap" tone="tint">
        <div className="grid gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-3.5">HỎI ĐÁP</p>
            <h2 className="h-section">Câu hỏi thường gặp</h2>
            <p className="mt-6 max-w-[300px] text-[15px] leading-[1.65] text-muted-foreground">Chưa thấy câu trả lời? Gửi yêu cầu qua biểu mẫu phía trên.</p>
          </div>
          <div className="border-t border-border">
            {FAQ.map(([q, a], i) => {
              const on = open === i;
              const Icon = on ? Minus : Plus;
              return (
                <div key={q} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className={`flex w-full items-center justify-between gap-6 py-6 text-left text-[19px] font-medium transition-colors ${on ? "text-primary" : "hover:text-primary"}`}
                  >
                    {q}
                    <Icon size={20} className="shrink-0" />
                  </button>
                  {on && (
                    <p id={`faq-${i}`} className="pb-6 pr-12 text-[15px] leading-[1.65] text-muted-foreground">
                      {a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Section>
    </>
  );
}
