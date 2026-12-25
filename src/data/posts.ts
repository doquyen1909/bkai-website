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
import nn2 from "@/assets/posts/nn-2.webp";
import nn3 from "@/assets/posts/nn-3.webp";
import nn4 from "@/assets/posts/nn-4.webp";
import nn6 from "@/assets/posts/nn-6.webp";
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
    slug: "mo-rong-iot-ai-nong-nghiep-cong-nghe-cao",
    title: "Mở rộng giải pháp IoT và AI từ nhà máy đến nông nghiệp công nghệ cao",
    date: "12/12/2026",
    excerpt:
      "BKAI khảo sát thực tế hai doanh nghiệp trồng rau thủy canh và nuôi trồng tảo xoắn, đưa nền tảng IoT và AI từ nhà máy sang nông nghiệp công nghệ cao.",
    cover: nn2,
    intro:
      "Đội ngũ kỹ thuật BKAI đã khảo sát thực tế tại hai doanh nghiệp hoạt động trong lĩnh vực trồng rau thủy canh, sản xuất nông sản và nuôi trồng, sản xuất tảo xoắn.",
    body: ["Chuyến khảo sát hướng đến xây dựng lộ trình chuyển đổi số toàn diện cho doanh nghiệp thông qua:"],
    list: [
      "Chuẩn hóa quy trình vận hành và xây dựng hệ thống thông tin quản lý.",
      "Ứng dụng nền tảng IoT để thu thập dữ liệu quan trắc môi trường, giám sát và điều khiển hệ thống nuôi trồng.",
      "Tích hợp AI để phân tích dữ liệu, xác định điều kiện nuôi trồng tối ưu, hướng đến nâng cao năng suất và chất lượng sản phẩm.",
    ],
    outro:
      "Chuyến khảo sát mở rộng phạm vi ứng dụng hệ sinh thái công nghệ do BKAI phát triển, từ thiết bị phần cứng IoT đến phần mềm tích hợp AI, từ sản xuất công nghiệp sang nông nghiệp và nuôi trồng thủy sinh công nghệ cao. Dù là nhà máy hay trang trại, BKAI giữ triết lý “Process First, Tools Follow”: quy trình vận hành bài bản, hệ thống thông tin quản lý khoa học và số hóa dữ liệu có chọn lọc là nền tảng để công nghệ và AI phát huy giá trị.",
    images: [nn3, nn4, nn6],
    facebook: "https://www.facebook.com/share/p/19vCQGWiXA/",
    en: {
      title: "Extending IoT and AI Solutions from Factories to High-Tech Agriculture",
      excerpt:
        "BKAI conducted on-site assessments at two businesses engaged in hydroponic vegetable farming and spirulina cultivation, extending its IoT and AI platform from manufacturing to high-tech agriculture.",
      intro:
        "BKAI's engineering team conducted on-site assessments at two businesses engaged in hydroponic vegetable farming, agricultural production, and spirulina cultivation and production.",
      body: ["The assessments aim to build a comprehensive digital transformation roadmap for each business through:"],
      list: [
        "Standardizing operational processes and building a management information system.",
        "Applying the IoT platform to collect environmental monitoring data and to monitor and control cultivation systems.",
        "Integrating AI to analyze data and identify optimal growing conditions, with the aim of improving productivity and product quality.",
      ],
      outro:
        "The assessments extend the application of BKAI's in-house technology ecosystem, from IoT hardware to AI-integrated software, and from industrial manufacturing to high-tech agriculture and aquaculture. Whether on a factory floor or a farm, BKAI follows the principle “Process First, Tools Follow”: well-structured operational processes, a sound management information system and selective data digitalization form the foundation that allows technology and AI to deliver value.",
    },
  },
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
      title: "Supporting Businesses through Standardization, Digitalization and AI Integration",
      excerpt:
        "BKAI launched an operational improvement project for a textile and garment manufacturer, progressing from process improvement to digitalization, automation and AI integration.",
      intro:
        "BKAI officially launched an operational improvement project for a textile and garment manufacturer, beginning a comprehensive partnership that covers process analysis and improvement, digitalization, automation and AI integration.",
      body: [
        "For BKAI, transformation does not begin with purchasing more tools; it begins with processes and data. Standardized processes form the foundation, digital infrastructure makes data ready for use, automation frees up resources, and AI gradually becomes a capability that supports long-term growth.",
        "A distinctive feature of the project is the digitalization and IoT platform developed in-house by BKAI, from hardware to software, to address practical challenges in the factory. This allows the business to build data collection and data management capabilities step by step with a more suitable level of investment, lowering the initial barriers to digital transformation infrastructure.",
      ],
      outro:
        "BKAI takes the role of a long-term partner: working with each business to identify bottlenecks, standardize operations, build a data foundation and apply technology where it creates value. Standardization improves operations. Digitalization enhances visibility and control. AI integration builds new operational capabilities.",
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
      title: "A Week of Collaboration and Value Creation",
      excerpt:
        "A week of partner engagement, consulting and training on digitalization and AI integration for manufacturing and trading enterprises.",
      intro:
        "An eventful week at BKAI: engaging with partners to discuss collaboration opportunities, while delivering consulting, training and guidance on digitalization and AI integration for manufacturing and trading enterprises.",
      body: ["BKAI does more than introduce another software system, device or AI tool into a business. Guided by the philosophy “Process First, Tools Follow”, BKAI begins by understanding and standardizing actual processes, then progressively builds data foundations, automation and AI suited to each organization's operational capabilities. In each engagement, BKAI aims to help businesses:"],
      list: [
        "Take ownership of operational processes and progressively eliminate waste.",
        "Take ownership of data, technology, automation and AI rather than relying on fragmented solutions.",
        "Develop internal teams' capabilities to operate, improve and grow independently after the project.",
      ],
      outro:
        "For BKAI, digital transformation and AI integration are a long-term partnership, from diagnosis and standardization to implementation, maintenance and improvement. The most lasting value is not the technology handed over, but the capabilities each business masters after every engagement.",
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
      title: "First Project Milestone with a Japanese FDI Enterprise",
      excerpt:
        "BKAI implemented the first module of a digital transformation program focused on AI integration for a Japanese precision machining company.",
      intro:
        "BKAI representatives and the expert team (Dr. Nguyen Thi Minh Chau) implemented the first module of the program “AI-Oriented Digital Transformation for Businesses” for a Japanese precision machining company.",
      body: ["Beyond guidance on using AI tools, BKAI focuses on making AI an integral part of operational processes:"],
      list: [
        "Building an AI Map for each job position.",
        "The Japanese have Kaizen for processes. BKAI brings Kaizen to AI: continuously improving how factory personnel work alongside AI.",
        "Creating dual value: standardizing processes and improving the effectiveness of AI applications.",
        "Developing AI foundations for Key Persons in each department through dedicated KPIs and evaluation criteria.",
        "Establishing an AI application roadmap suited to the specific characteristics of manufacturing businesses.",
      ],
      outro:
        "Standardize so AI understands the process. Apply AI so the process keeps improving. This is the first step in turning AI from a supporting tool into a new operational capability for the business.",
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
      title: "Learning from Practice, Preparing for the VUCA Era",
      excerpt:
        "The BKAI team visited the Vietnam Smart Factory Pavilion 2026 (VSE) to explore industry trends, connect with businesses and strengthen adaptability in the VUCA era.",
      intro:
        "The BKAI team visited the Vietnam International Hardware and Hand Tools Expo 2026, with a particular focus on the Vietnam Smart Factory Pavilion 2026 (VSE).",
      body: ["The visit was more than a technology tour; it was also an opportunity for the team to:"],
      list: [
        "Keep up with trends in smart factories, automation and manufacturing technology.",
        "Observe, exchange views and connect directly with businesses in the industry.",
        "Broaden perspectives and gain practical experience for consulting and solution implementation.",
        "Strengthen adaptability, creativity and operational flexibility in the VUCA context.",
      ],
      outro:
        "BKAI believes that business development begins with people development. Dedicating time to learning and hands-on experience is how the company builds a team that keeps improving and is ready to apply new knowledge to process consulting, automation and AI solutions for factories.",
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
        "BKAI conducted on-site assessments, machine data digitalization and process standardization consulting for textile, printing and packaging, and smokeless charcoal manufacturers.",
      intro:
        "Over the past week, BKAI continued to advance digital transformation projects for manufacturers, conducting on-site assessments, digitalizing machine and equipment data, and providing operational process standardization consulting for textile and garment, printing and packaging, and smokeless charcoal manufacturers.",
      body: ["In parallel, AI-integrated automation solutions were researched and proposed to improve operational efficiency, optimize costs and reduce dependence on personnel. Implementation activities follow the roadmap:"],
      list: [
        "Diagnosis – Training and Consulting – Optimization.",
        "Building a sustainable operational foundation ready for digital transformation.",
      ],
      outro:
        "BKAI continues to support Vietnamese manufacturers in strengthening capabilities and optimizing operations.",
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
