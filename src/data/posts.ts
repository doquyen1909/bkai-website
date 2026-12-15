import ch1 from "@/assets/posts/ch-1.webp";
import ch2 from "@/assets/posts/ch-2.webp";
import ch3 from "@/assets/posts/ch-3.webp";
import ch4 from "@/assets/posts/ch-4.webp";
import mt1 from "@/assets/posts/mt-1.webp";
import mt2 from "@/assets/posts/mt-2.webp";
import mt3 from "@/assets/posts/mt-3.webp";
import mt4 from "@/assets/posts/mt-4.webp";
import fdi1 from "@/assets/posts/fdi-1.webp";
import fdi2 from "@/assets/posts/fdi-2.webp";
import fdi3 from "@/assets/posts/fdi-3.webp";
import fdi4 from "@/assets/posts/fdi-4.webp";
import vuca1 from "@/assets/posts/vuca-1.webp";
import vuca2 from "@/assets/posts/vuca-2.webp";
import vuca3 from "@/assets/posts/vuca-3.webp";
import hdt1 from "@/assets/posts/hdt-1.webp";
import hdt2 from "@/assets/posts/hdt-2.webp";
import hdt3 from "@/assets/posts/hdt-3.webp";
import hdt4 from "@/assets/posts/hdt-4.webp";
import type { Locale } from "@/lib/translations";
import { keepViPhrasesDeep } from "@/lib/vi-wrap";

type PostCopy = {
  title: string;
  excerpt: string;
  intro: string;
  body: string[];
  list?: string[];
  outro: string;
};

export type Post = PostCopy & {
  slug: string;
  date: string; // dd/mm/yyyy
  cover: string;
  images: string[];
  facebook: string;
  featured?: boolean;
  en: PostCopy;
};

export type LocalizedPost = PostCopy & {
  slug: string;
  date: string;
  cover: string;
  images: string[];
  facebook: string;
  featured?: boolean;
};

export const POSTS: Post[] = [
  {
    slug: "dong-hanh-chuan-hoa-so-hoa-ai-hoa",
    title: "Đồng hành cùng doanh nghiệp: chuẩn hóa, số hóa và AI hóa",
    date: "17/09/2026",
    excerpt:
      "BKAI kick-off dự án cải tiến cho một doanh nghiệp Dệt – May, đi từ cải tiến quy trình đến số hóa, tự động hóa và AI hóa.",
    cover: ch1,
    intro:
      "BKAI chính thức kick-off dự án cải tiến cho một doanh nghiệp Dệt – May, mở đầu hành trình đồng hành toàn diện: phân tích và cải tiến quy trình, số hóa, tự động hóa rồi AI hóa.",
    body: [
      "Với BKAI, chuyển đổi không bắt đầu từ việc mua thêm công cụ, mà từ quy trình và dữ liệu. Quy trình chuẩn là nền móng, hạ tầng số giúp dữ liệu sẵn sàng, tự động hóa giải phóng nguồn lực và AI từng bước trở thành năng lực hỗ trợ tăng trưởng dài hạn.",
      "Điểm đặc biệt của dự án là nền tảng số hóa và IoT do BKAI chủ động phát triển từ phần cứng đến phần mềm, hướng tới các bài toán thực tế trong nhà máy. Nhờ đó, doanh nghiệp từng bước xây dựng năng lực thu thập và quản trị dữ liệu với mức đầu tư phù hợp hơn, giảm rào cản ban đầu về hạ tầng chuyển đổi số.",
    ],
    outro:
      "BKAI chọn vai trò người đồng hành: cùng doanh nghiệp nhận diện điểm nghẽn, chuẩn hóa cách vận hành, xây nền tảng dữ liệu và đưa công nghệ vào đúng nơi tạo ra giá trị. Chuẩn hóa để vận hành tốt hơn, số hóa để nhìn thấy và kiểm soát tốt hơn, AI hóa để tạo ra năng lực mới.",
    images: [ch2, ch3, ch4],
    facebook: "https://www.facebook.com/share/p/19mBUXT2Qw/",
    en: {
      title: "BKAI Launches an Operational Improvement Project in the Textile and Garment Industry",
      excerpt:
        "BKAI kicked off an operational improvement project for a Textile & Garment manufacturer, progressing from process standardization to digitization, automation, and AI.",
      intro:
        "BKAI officially kicked off an operational improvement engagement for a textile and garment company, launching an end-to-end journey: process analysis and standardization, digitization, automation, and AI integration.",
      body: [
        "At BKAI, transformation never starts by buying another tool—it starts with processes and data. Standardized workflows form the foundation, digital infrastructure makes data ready, automation frees up resources, and AI gradually becomes a long-term growth capability.",
        "A highlight of this project is BKAI's in-house digitization and IoT platform—engineered from hardware to software for real factory-floor problems—helping enterprises build data collection and governance capabilities at an accessible investment level.",
      ],
      outro:
        "BKAI acts as a long-term partner: pinpointing bottlenecks together, standardizing operations, building the data foundation, and placing technology where it delivers measurable impact.",
    },
  },
  {
    slug: "mot-tuan-ket-noi-dong-hanh-kien-tao-gia-tri",
    title: "Một tuần kết nối, đồng hành, kiến tạo giá trị",
    date: "12/09/2026",
    excerpt:
      "Một tuần giao lưu, kết nối đối tác và triển khai tư vấn, đào tạo số hóa, AI hóa cho doanh nghiệp sản xuất và thương mại.",
    cover: mt1,
    intro:
      "Một tuần nhiều năng lượng tại BKAI: giao lưu, kết nối và trao đổi cơ hội hợp tác với nhiều đối tác, đồng thời triển khai các chương trình tư vấn, đào tạo, định hướng số hóa và AI hóa cho doanh nghiệp sản xuất, thương mại.",
    body: [
      "BKAI không chỉ đưa thêm một phần mềm, thiết bị hay công cụ AI vào doanh nghiệp. Chúng tôi bắt đầu từ việc hiểu và chuẩn hóa quy trình thực tế, rồi từng bước xây nền tảng dữ liệu, tự động hóa và AI phù hợp với năng lực vận hành của từng tổ chức, theo triết lý “Quy trình trước, công cụ sau”. Trong mỗi hành trình, BKAI mong muốn giúp doanh nghiệp:",
    ],
    list: [
      "Làm chủ quy trình vận hành và từng bước loại bỏ lãng phí.",
      "Làm chủ dữ liệu, công nghệ, tự động hóa và AI, thay vì phụ thuộc vào các giải pháp rời rạc.",
      "Phát triển năng lực đội ngũ nội bộ để tự vận hành, cải tiến và phát triển sau dự án.",
    ],
    outro:
      "Với BKAI, chuyển đổi số và AI hóa là hành trình đồng hành dài hạn, từ chẩn đoán, chuẩn hóa, triển khai đến duy trì và cải tiến. Giá trị bền vững nhất không phải là công nghệ được bàn giao, mà là năng lực doanh nghiệp làm chủ được sau mỗi hành trình.",
    images: [mt2, mt3, mt4],
    facebook: "https://www.facebook.com/share/p/1BtJczdcBG/",
    en: {
      title: "BKAI Weekly Highlights: Partnerships, Consulting and Training",
      excerpt:
        "A dynamic week of partner exchanges alongside digitization and AI consulting and training programs for manufacturing and trading enterprises.",
      intro:
        "An energetic week at BKAI: connecting with partners on new collaboration opportunities while delivering hands-on consulting, training, and digitization & AI roadmaps for manufacturing and trading businesses.",
      body: [
        "BKAI does more than drop software, devices, or AI tools into an organization. Following our “Process first, tools next” philosophy, we start by understanding and standardizing real operations before building a tailored data, automation, and AI foundation. In every engagement, we help enterprises:",
      ],
      list: [
        "Master operational processes and systematically eliminate waste.",
        "Own their data, technology, automation, and AI instead of relying on fragmented tools.",
        "Build internal team capability to operate, improve, and scale independently after handover.",
      ],
      outro:
        "For BKAI, digital and AI transformation is a long-term partnership—from diagnosis and standardization to deployment and continuous improvement. The most lasting value is not the technology handed over, but the capability your team owns afterward.",
    },
  },
  {
    slug: "dau-moc-dau-tien-cung-doanh-nghiep-fdi-nhat-ban",
    title: "Dấu mốc đầu tiên cùng doanh nghiệp FDI Nhật Bản",
    date: "15/07/2026",
    featured: true,
    excerpt:
      "Module đầu tiên của chương trình chuyển đổi số định hướng AI, triển khai cho một đơn vị gia công cơ khí chính xác Nhật Bản.",
    cover: fdi1,
    intro:
      "Đại diện BKAI cùng đội ngũ chuyên gia (TS. Nguyễn Thị Minh Châu) triển khai module đầu tiên trong chương trình “Chuyển đổi số cho doanh nghiệp định hướng ứng dụng AI” cho một đơn vị gia công cơ khí chính xác đến từ Nhật Bản.",
    body: [
      "Không chỉ hướng dẫn dùng công cụ AI, BKAI tập trung đưa AI trở thành một phần thực chất của quy trình vận hành:",
    ],
    list: [
      "Xây dựng Bản đồ AI theo từng vị trí việc làm.",
      "Người Nhật có Kaizen cho quy trình. BKAI mang Kaizen cho AI: cải tiến liên tục cách nhân sự nhà máy phối hợp làm việc cùng AI.",
      "Tạo giá trị kép: chuẩn hóa quy trình và nâng cao hiệu quả ứng dụng AI.",
      "Phát triển nền tảng AI cho Key Person tại từng phòng ban thông qua KPI chuyên biệt và bộ tiêu chí đánh giá.",
      "Hình thành lộ trình ứng dụng AI phù hợp với đặc thù doanh nghiệp sản xuất.",
    ],
    outro:
      "Chuẩn hóa để AI hiểu quy trình. Ứng dụng AI để quy trình ngày càng tốt hơn. Đây là bước khởi đầu cho hành trình đưa AI từ một công cụ hỗ trợ trở thành năng lực vận hành mới của doanh nghiệp.",
    images: [fdi2, fdi3, fdi4],
    facebook: "https://www.facebook.com/share/p/1XkCdzqgPk/",
    en: {
      title: "AI Transformation Project with a Japanese Manufacturer",
      excerpt:
        "Deploying the first module of BKAI's AI-oriented digital transformation program for a Japanese precision machining company.",
      intro:
        "BKAI representatives alongside our specialist team (Dr. Nguyen Thi Minh Chau) launched the first module of our “AI-Oriented Digital Transformation” program for a Japanese precision machining manufacturer.",
      body: [
        "Rather than teaching isolated AI tools, BKAI focuses on embedding AI directly into day-to-day operational workflows:",
      ],
      list: [
        "Build a role-by-role AI Capability Map across the factory.",
        "Japan has Kaizen for processes; BKAI brings Kaizen for AI—continuously refining how factory personnel collaborate with AI.",
        "Deliver dual value: standardized processes alongside measurable AI productivity.",
        "Equip department key personnel with tailored AI foundations, KPIs, and evaluation criteria.",
        "Establish a practical AI adoption roadmap aligned with manufacturing realities.",
      ],
      outro:
        "Standardize so AI understands the process; apply AI so the process keeps getting better. This marks the first step in turning AI from a side tool into a core operational capability.",
    },
  },
  {
    slug: "hoc-hoi-tu-thuc-tien-ky-nguyen-vuca",
    title: "Học hỏi từ thực tiễn, sẵn sàng trong kỷ nguyên VUCA",
    date: "24/06/2026",
    excerpt:
      "Đội ngũ BKAI tham quan Cụm Gian hàng Nhà máy thông minh Việt Nam 2026 (VSE) để cập nhật xu hướng, kết nối doanh nghiệp và rèn khả năng thích ứng trong kỷ nguyên VUCA.",
    cover: vuca1,
    intro:
      "Đội ngũ BKAI tham quan Triển lãm Quốc tế Ngũ kim và Dụng cụ phụ trợ Việt Nam 2026, đặc biệt là Cụm Gian hàng Nhà máy thông minh Việt Nam 2026 – VSE.",
    body: ["Đây không chỉ là chuyến tham quan công nghệ, mà còn là cơ hội để đội ngũ:"],
    list: [
      "Cập nhật xu hướng nhà máy thông minh, tự động hóa và công nghệ sản xuất.",
      "Trực tiếp quan sát, trao đổi và kết nối với các doanh nghiệp trong ngành.",
      "Mở rộng tư duy, tích lũy trải nghiệm thực tế cho công việc tư vấn và triển khai giải pháp.",
      "Tăng khả năng thích ứng, sáng tạo và vận hành linh hoạt trong bối cảnh VUCA.",
    ],
    outro:
      "BKAI tin rằng phát triển doanh nghiệp bắt đầu từ phát triển con người. Dành thời gian học tập và trải nghiệm là cách công ty xây dựng một đội ngũ không ngừng tiến bộ, sẵn sàng đưa kiến thức mới vào các giải pháp tư vấn quy trình, tự động hóa và AI cho nhà máy.",
    images: [vuca2, vuca3],
    facebook: "https://www.facebook.com/share/p/1bbaXsd5BY/",
    en: {
      title: "BKAI Visits Vietnam Smart Factory Pavilion 2026",
      excerpt:
        "The BKAI team visited the Vietnam Smart Factory Pavilion 2026 (VSE) to track industry trends, connect with manufacturers, and sharpen adaptability in the VUCA era.",
      intro:
        "The BKAI team visited the Vietnam International Hardware & Hand Tools Expo 2026, focusing on the Vietnam Smart Factory Pavilion 2026 (VSE).",
      body: ["More than a technology showcase, the visit gave our team an opportunity to:"],
      list: [
        "Stay current on smart factory, industrial automation, and manufacturing trends.",
        "Observe live demonstrations and exchange insights directly with industry peers.",
        "Gather practical field experience to enrich our consulting and engineering solutions.",
        "Strengthen adaptability, creativity, and agility in a VUCA business landscape.",
      ],
      outro:
        "BKAI believes enterprise growth starts with growing people. Investing in field learning builds a team that continuously evolves and brings fresh insight to every factory consulting, automation, and AI project.",
    },
  },
  {
    slug: "hoat-dong-tuan-cua-bkai",
    title: "Hoạt động tuần của BKAI",
    date: "04/04/2026",
    excerpt:
      "BKAI khảo sát, số hóa dữ liệu máy móc và tư vấn chuẩn hóa quy trình cho doanh nghiệp dệt may, in bao bì và sản xuất than không khói.",
    cover: hdt1,
    intro:
      "Tuần qua, BKAI tiếp tục đẩy mạnh các dự án chuyển đổi số cho doanh nghiệp sản xuất: trực tiếp khảo sát, số hóa dữ liệu máy móc thiết bị và tư vấn chuẩn hóa quy trình vận hành cho doanh nghiệp dệt may, in – bao bì và sản xuất than không khói.",
    body: [
      "Song song, các giải pháp tự động hóa tích hợp AI được nghiên cứu và đề xuất nhằm tăng hiệu suất, tối ưu chi phí và giảm phụ thuộc nhân sự. Các hoạt động triển khai bám sát lộ trình:",
    ],
    list: [
      "Chẩn đoán – Đào tạo, tư vấn – Tối ưu.",
      "Xây dựng nền tảng vận hành bền vững và sẵn sàng chuyển đổi số.",
    ],
    outro:
      "BKAI tiếp tục đồng hành cùng doanh nghiệp sản xuất Việt Nam trên hành trình nâng cao năng lực và tối ưu vận hành.",
    images: [hdt2, hdt3, hdt4],
    facebook: "https://www.facebook.com/share/p/1CAhJV27S1/",
    en: {
      title: "BKAI Weekly Highlights: On-site Consulting and Digitalization",
      excerpt:
        "On-site audits, machine data digitization, and process standardization consulting across textile, printing & packaging, and smokeless charcoal manufacturers.",
      intro:
        "This past week, BKAI advanced multiple manufacturing digital transformation projects—conducting shop-floor audits, digitizing machine data, and advising on process standardization for textile, printing & packaging, and smokeless charcoal producers.",
      body: [
        "In parallel, AI-integrated automation solutions were engineered and proposed to boost throughput, optimize costs, and reduce manual dependency, following our proven roadmap:",
      ],
      list: [
        "Diagnose – Train & Consult – Optimize.",
        "Build a sustainable operating foundation ready for digital transformation.",
      ],
      outro:
        "BKAI remains committed to accompanying Vietnamese manufacturers on their journey toward operational excellence.",
    },
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Ngày hiển thị: VI giữ dd/mm/yyyy, EN dùng kiểu Mỹ "July 15, 2026". */
export function displayDate(date: string, lang: Locale): string {
  if (lang !== "en") return date;
  const [d = 0, m = 1, y = 0] = date.split("/").map(Number);
  return `${EN_MONTHS[m - 1]} ${d}, ${y}`;
}

export function localizePost(post: Post, lang: Locale): LocalizedPost {
  const copy = lang === "en" ? post.en : keepViPhrasesDeep(post);
  return {
    slug: post.slug,
    date: displayDate(post.date, lang),
    cover: post.cover,
    images: post.images,
    facebook: post.facebook,
    ...(post.featured !== undefined ? { featured: post.featured } : {}),
    title: copy.title,
    excerpt: copy.excerpt,
    intro: copy.intro,
    body: copy.body,
    ...(copy.list !== undefined ? { list: copy.list } : {}),
    outro: copy.outro,
  };
}
