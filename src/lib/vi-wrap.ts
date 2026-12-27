/**
 * Giữ các cụm từ tiếng Việt có liên kết nghĩa nằm cùng một dòng khi trình duyệt ngắt dòng
 * (ví dụ không để "doanh / nghiệp", "quy / trình", "chuyển đổi / số").
 *
 * Chỉ thay khoảng trắng BÊN TRONG các cụm có trong danh sách dưới đây bằng khoảng trắng không ngắt (U+00A0),
 * lúc nạp nội dung — không sửa file nội dung, không chèn ngắt dòng cứng, chữ hiển thị giữ nguyên.
 * Chạy giống hệt nhau ở server và trình duyệt nên không gây lệch hydration.
 *
 * Muốn thêm cụm mới: thêm vào PHRASES (viết thường, cách nhau bằng 1 dấu cách).
 */
const PHRASES = [
  // 3+ âm tiết (đặt trước để khớp cụm dài trước)
  "chuyển đổi số",
  "vừa và nhỏ",
  "thời gian thực",
  "trí tuệ nhân tạo",
  "tân sơn",
  "trần thánh tông",
  "việt nam",
  "nhật bản",
  // 2 âm tiết
  "an toàn",
  "bảo mật",
  "bảo trì",
  "báo cáo",
  "bứt phá",
  "cải tiến",
  "cảm biến",
  "chất lượng",
  "chẩn đoán",
  "chuẩn hóa",
  "chuyên gia",
  "chuyên biệt",
  "chuyển giao",
  "công cụ",
  "công đoạn",
  "công nghệ",
  "công nghiệp",
  "công ty",
  "cổ phần",
  "dự án",
  "dữ liệu",
  "đào tạo",
  "đánh giá",
  "điểm nghẽn",
  "đo lường",
  "đội ngũ",
  "giải pháp",
  "giám sát",
  "hạ tầng",
  "hệ sinh thái",
  "hệ thống",
  "hiện trạng",
  "hiện trường",
  "hiệu quả",
  "hiệu suất",
  "hoạt động",
  "khách hàng",
  "khảo sát",
  "kết nối",
  "lãnh đạo",
  "liên hệ",
  "lộ trình",
  "máy móc",
  "mục tiêu",
  "năng lực",
  "năng suất",
  "nền tảng",
  "nhà máy",
  "nhân sự",
  "phần mềm",
  "phát triển",
  "phòng ban",
  "quản lý",
  "quản trị",
  "quy trình",
  "sản phẩm",
  "sản xuất",
  "số hóa",
  "tiêu chuẩn",
  "tinh gọn",
  "tối ưu",
  "trí tuệ",
  "tự động",
  "tự động hóa",
  "tư vấn",
  "thiết bị",
  "thông minh",
  "thực tế",
  "triển khai",
  "vận hành",
  "doanh nghiệp",
  "ưu tiên",
  "sẵn sàng",
  "thực tiễn",
  "nông nghiệp",
  "nông sản",
  "thủy canh",
  "tảo xoắn",
  "phần cứng",
  "ngoại quan",
  "hư hỏng",
  "cán bộ",
  "AI hóa",
  "phương án",
  "nhu cầu",
  "biểu mẫu",
  "yêu cầu",
  "câu trả lời",
  "phía trên",
].sort((a, b) => b.split(" ").length - a.split(" ").length);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERN = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:${PHRASES.map((p) => escape(p).replace(/ /g, "[ ]")).join("|")})(?![\\p{L}\\p{N}])`,
  "giu",
);

/** Nối các cụm từ trong một chuỗi bằng khoảng trắng không ngắt. */
export function keepViPhrases(text: string): string {
  return text.replace(PATTERN, (m) => m.replace(/ /g, " "));
}

/** Áp dụng keepViPhrases cho mọi chuỗi trong một object/array lồng nhau (giữ nguyên cấu trúc & kiểu). */
export function keepViPhrasesDeep<T>(value: T): T {
  if (typeof value === "string") return keepViPhrases(value) as T;
  if (Array.isArray(value)) return value.map((v) => keepViPhrasesDeep(v)) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = keepViPhrasesDeep(v);
    return out as T;
  }
  return value;
}
