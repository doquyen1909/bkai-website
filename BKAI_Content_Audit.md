# BKAI – Content Audit (VI / EN)

Ngày audit: 14/12/2026 · Nhánh: `feat/iot-showcase-redesign` · Chưa chỉnh sửa source code.

## Nguồn đối chiếu

- Website chính thức https://bkaitech.vn/ (bản tiếng Việt, đọc ngày 14/12/2026; site chưa có bản EN).
- `Website_Translate.docx` (thư mục BKAI; không tìm thấy file tên `Website_Translate(1).docx`, đã dùng file này làm tài liệu thuật ngữ).
- Bosch, Siemens, Rockwell Automation, FPT Software: chỉ dùng làm chuẩn văn phong và thuật ngữ ngành, không sao chép nội dung.
- Source: `src/lib/translations.ts` (307 cặp VI/EN), `src/data/posts.ts` (5 bài tin), metadata trong `src/routes/*.tsx`, chữ cố định trong `src/components/site/*`.

## Tóm tắt

- Tổng số mục cần chỉnh: **119**. Chi tiết ở phần B.
- Vấn đề lớn nhất:
  1. Không có SEO metadata cho bản EN; trang EN vẫn trả title và description tiếng Việt.
  2. Thuật ngữ không thống nhất: digitize/digitalize, survey/assessment, deployment/implementation, enterprise/business.
  3. Bản EN tự thêm cam kết hoặc ý không có trong bản VI: SLA, “trusted by”, “proven”, “measurable”, “real metrics”, “Absolutely”.
  4. Chữ cố định chưa dịch: breadcrumb “Trang chủ” ở bản EN, copyright tiếng Anh ở bản VI, aria-label Play/Pause.
  5. Thông báo lỗi form còn theo nhãn trường cũ.
- Quy ước đề xuất: American English; Title Case cho heading, nav và CTA; sentence case cho câu và thông báo; “&” trong heading, “and” trong câu; dấu chấm và phẩy đặt trong ngoặc kép; không dùng dạng viết tắt (don't, you're).

---
## A. Toàn bộ nội dung hiện tại

### Header, điều hướng & thành phần chung

| Key | VI | EN |
|---|---|---|
| `common.home` | Trang chủ | Home |
| `common.bookSurvey` | Đăng ký khảo sát | Book Site Survey |
| `common.viewSolutions` | Xem giải pháp | Explore Solutions |
| `common.readMore` | Đọc bài viết | Read Article |
| `common.backToTop` | Lên đầu trang | Back to top |
| `common.openMenu` | Mở menu | Open menu |
| `common.scrollDown` | Cuộn xuống | Scroll down |
| `common.exploreMore` | Khám phá thêm | Explore more |
| `common.scrollNextAct` | Cuộn xuống cảnh tiếp theo | Scroll to next scene |
| `common.playVideo` | Phát video nền | Play background video |
| `common.pauseVideo` | Tạm dừng video nền | Pause background video |
| `common.addressShort` | Trần Thánh Tông, P. Tân Sơn, TP.HCM | Tran Thanh Tong, Tan Son Ward, HCMC |
| `common.addressFull` | 38/8 Trần Thánh Tông, P. Tân Sơn, TP.HCM | 38/8 Tran Thanh Tong, Tan Son Ward, Ho Chi Minh City |
| `common.companyFull` | Công ty Cổ phần Giải pháp Công nghệ BKAI | BKAI Technology Solutions Joint Stock Company |
| `common.notFoundTitle` | Không tìm thấy trang | Page not found |
| `common.notFoundDesc` | Trang bạn đang tìm không tồn tại hoặc đã được di chuyển. | The page you're looking for doesn't exist or has been moved. |
| `common.goHome` | Về trang chủ | Go home |
| `common.errorTitle` | Không thể tải trang | This page didn't load |
| `common.errorDesc` | Đã có lỗi xảy ra. Bạn có thể thử lại hoặc quay về trang chủ. | Something went wrong on our end. You can try refreshing or head back home. |
| `common.tryAgain` | Thử lại | Try again |
| `common.switchLangLabel` | Chuyển ngôn ngữ sang tiếng Anh | Switch language to Vietnamese |
| `nav.about` | Về BKAI | About BKAI |
| `nav.aboutOverview` | Tổng quan | Overview |
| `nav.aboutJourney` | Hành trình phát triển | Our Journey |
| `nav.aboutValues` | Định hướng phát triển | Development Direction |
| `nav.aboutTeam` | Đội ngũ | Our Team |
| `nav.solutions` | Giải pháp | Solutions |
| `nav.solutionsProblems` | Bài toán vận hành | Operational Challenges |
| `nav.solutionsEcosystem` | Hệ sinh thái giải pháp | Solution Ecosystem |
| `nav.solutionsRoadmap` | Lộ trình triển khai | Implementation Roadmap |
| `nav.tech` | Công nghệ | Technology |
| `nav.techDevices` | Thiết bị công nghiệp | Industrial Devices |
| `nav.techIot` | Nền tảng BKAI-IoT | BKAI-IoT Platform |
| `nav.techDeploy` | Ứng dụng tại nhà máy | Factory Applications |
| `nav.activities` | Hoạt động | Activities |
| `nav.contact` | Liên hệ | Contact |
| `nav.contactSurvey` | Đăng ký khảo sát | Book Site Survey |
| `nav.contactFaq` | Câu hỏi thường gặp | FAQ |

### Footer

| Key | VI | EN |
|---|---|---|
| `footer.aboutTitle` | Về BKAI | About BKAI |
| `footer.intro` | Giới thiệu | Overview |
| `footer.activities` | Hoạt động | Activities |
| `footer.faq` | Câu hỏi thường gặp | FAQ |
| `footer.solutionsTitle` | Giải pháp | Solutions |
| `footer.ecosystem` | Hệ sinh thái giải pháp | Solution Ecosystem |
| `footer.tech` | Công nghệ | Technology |
| `footer.contact` | Liên hệ | Contact |

### Trang chủ (/)

| Key | VI | EN |
|---|---|---|
| `homeSections.overview` | Tổng quan | Overview |
| `homeSections.about` | Về BKAI | About BKAI |
| `homeSections.stats` | Số liệu | Key Figures |
| `homeSections.journey` | Hành trình | Journey |
| `homeSections.values` | Giá trị | Values |
| `homeSections.standards` | Tiêu chuẩn | Standards |
| `homeSections.team` | Đội ngũ | Team |
| `homeSections.clients` | Khách hàng | Clients |
| `homeSections.ariaLabel` | Điều hướng các mục trên trang | Page section navigation |
| `hero.acts[0].code` | 01 | 01 |
| `hero.acts[0].label` | Tổng quan | Overview |
| `hero.acts[1].code` | 02 | 02 |
| `hero.acts[1].label` | AI-Vision | AI-Vision |
| `hero.acts[2].code` | 03 | 03 |
| `hero.acts[2].label` | Thiết bị & IoT | Hardware & IoT |
| `hero.acts[3].code` | 04 | 04 |
| `hero.acts[3].label` | AI-System | AI-System |
| `hero.acts[4].code` | 05 | 05 |
| `hero.acts[4].label` | 3 bước CĐS | 3-Step Process |
| `hero.act0Line1` | Xây dựng nền tảng | Building Smart |
| `hero.act0Line2` | vận hành thông minh | Operations Platforms |
| `hero.act0Desc` | BKAI phát triển giải pháp công nghệ chuyên biệt trên nền tảng quy trình chuẩn hóa, giúp doanh nghiệp kết nối dữ liệu, tháo gỡ điểm nghẽn và nâng cao hiệu quả vận hành. | BKAI develops specialized technology solutions built on standardized business processes, helping businesses connect their data, eliminate operational bottlenecks and improve operational efficiency. |
| `hero.pillarSteps[0].code` | 01 | 01 |
| `hero.pillarSteps[0].line1` | AI-VISION | AI-VISION |
| `hero.pillarSteps[0].line2` | Quality Check | Quality Check |
| `hero.pillarSteps[0].subtitle` | Thị giác máy tính & Kiểm soát chất lượng | Computer Vision & Quality Control |
| `hero.pillarSteps[0].desc` | Kiểm tra ngoại quan, đếm & phân loại sản phẩm tự động chính xác >99.8% | Automated visual inspection, counting & product sorting with >99.8% accuracy |
| `hero.pillarSteps[1].code` | 02 | 02 |
| `hero.pillarSteps[1].line1` | NỀN TẢNG THIẾT BỊ & IOT | HARDWARE & IOT |
| `hero.pillarSteps[1].line2` | TỰ ĐỘNG HÓA | AUTOMATION PLATFORM |
| `hero.pillarSteps[1].subtitle` | *(trống)* | *(trống)* |
| `hero.pillarSteps[1].desc` | Cung cấp thiết bị cảm biến, PLC, IoT & Thiết kế máy tự động theo nhu cầu | Industrial sensors, PLC, IoT hardware & custom automated machine design |
| `hero.pillarSteps[2].code` | 03 | 03 |
| `hero.pillarSteps[2].line1` | HỆ THỐNG AI-SYSTEM | AI-SYSTEM |
| `hero.pillarSteps[2].line2` | & AI AGENTS | & AI AGENTS |
| `hero.pillarSteps[2].subtitle` | Bộ não suy luận đa điểm | Multi-Point Reasoning Brain |
| `hero.pillarSteps[2].desc` | Hệ thống AI Core & Agents tối ưu hiệu suất, dự báo bảo trì và tự động hóa báo cáo | AI Core & Agents to optimize performance, predict maintenance, and automate reporting |
| `hero.act2Eyebrow` | Lộ trình 3 bước | 3-Step Process |
| `hero.act2Line1` | QUY TRÌNH | DIGITAL |
| `hero.act2Line2` | CHUYỂN ĐỔI SỐ | TRANSFORMATION |
| `hero.act2Desc` | Kết nối con người, thiết bị và dữ liệu nhà máy về một nguồn duy nhất để dự báo, cảnh báo và tối ưu hiệu suất liên tục. | Connect people, machines, and factory data into a single source of truth to forecast, alert, and continuously optimize performance. |
| `hero.act2Steps[0].code` | 01 | 01 |
| `hero.act2Steps[0].title` | ĐÁNH GIÁ | ASSESSMENT |
| `hero.act2Steps[0].desc` | Chẩn đoán quy trình | Process Diagnosis |
| `hero.act2Steps[1].code` | 02 | 02 |
| `hero.act2Steps[1].title` | ĐÀO TẠO | TRAINING |
| `hero.act2Steps[1].desc` | Nâng cao năng lực | Capability Building |
| `hero.act2Steps[2].code` | 03 | 03 |
| `hero.act2Steps[2].title` | TƯ VẤN | CONSULTING |
| `hero.act2Steps[2].desc` | Cải tiến & Số hóa | Improvement & Digitization |
| `hero.exploreBkai` | Khám phá BKAI ↓ | Explore BKAI ↓ |
| `hero.chapterAria` | Các phân cảnh giới thiệu | Hero story chapters |
| `about.eyebrow` | VỀ BKAI | ABOUT BKAI |
| `about.title1` | Chuẩn hóa trước, | Standardize first, |
| `about.title2` | số hóa sau | digitalize next |
| `about.lead` | Kết hợp tư vấn cải tiến và giải pháp công nghệ. | Combining process improvement consulting with technology solutions. |
| `about.desc` | BKAI cung cấp các giải pháp toàn diện từ đánh giá, chẩn đoán hoạt động đến đào tạo và tư vấn cải tiến, đồng thời phát triển các giải pháp công nghệ và chuyển đổi số nhằm tối ưu hiệu quả vận hành của doanh nghiệp. | BKAI provides comprehensive solutions ranging from operational assessment and diagnosis to training and continuous improvement consulting, while developing technology and digital transformation solutions to optimize business operational efficiency. |
| `about.cta` | Xem hoạt động | Explore Our Activities |
| `about.trainingAlt` | Buổi đào tạo, tư vấn tại nhà máy | On-site factory training and consulting session |
| `about.stats[0].n` | 2019 | 2019 |
| `about.stats[0].l` | Năm thành lập, tiền thân là SSB | Founded, formerly SSB |
| `about.stats[1].n` | 3–5 | 3–5 |
| `about.stats[1].l` | Ngày chẩn đoán tại xưởng | Days of on-site shop-floor diagnosis |
| `about.stats[2].n` | 12h | 12h |
| `about.stats[2].l` | Phản hồi sự cố sau chuyển giao | Post-handover incident response SLA |
| `about.journeyEyebrow` | CỘT MỐC | MILESTONES |
| `about.journeyTitle1` | Hành trình  | Our  |
| `about.journeyTitle2` | phát triển | Journey |
| `about.milestones[0].year` | 2019 | 2019 |
| `about.milestones[0].title` | Thành lập | Foundation |
| `about.milestones[0].desc` | Tiền thân là Công ty CP Đào tạo và Tư vấn SSB, tập trung đánh giá, đào tạo và tư vấn cải tiến cho doanh nghiệp vừa và nhỏ. | Founded as SSB Training & Consulting JSC, focusing on operational assessment, training, and improvement consulting for SMEs. |
| `about.milestones[1].year` | 2025 | 2025 |
| `about.milestones[1].title` | Tái cấu trúc | Restructuring |
| `about.milestones[1].desc` | Mở rộng hệ sinh thái sản phẩm và dịch vụ tự động hóa tích hợp AI, với phương châm “Tinh gọn – Trí tuệ – Bứt phá”. | Expanded into an AI-integrated automation product and service ecosystem under the motto “Lean – Intelligent – Breakthrough”. |
| `about.milestones[2].year` | 2026 | 2026 |
| `about.milestones[2].title` | Doanh nghiệp FDI Nhật Bản | Japanese FDI Enterprise |
| `about.milestones[2].desc` | Triển khai module đầu tiên của chương trình chuyển đổi số định hướng ứng dụng AI cho một đơn vị gia công cơ khí chính xác Nhật Bản. | Deployed the first module of an AI-oriented digital transformation program for a Japanese precision mechanical machining manufacturer. |
| `about.valuesEyebrow` | VỀ BKAI | ABOUT BKAI |
| `about.valuesTitle1` | Định hướng  | Development  |
| `about.valuesTitle2` | phát triển | Direction |
| `about.visionLabel` | Tầm nhìn | Vision |
| `about.visionDesc` | Phát triển nền tảng chuyển đổi số toàn diện với các công cụ chuyên biệt cho doanh nghiệp. | Build a comprehensive digital transformation platform with specialized tools for businesses. |
| `about.missionLabel` | Sứ mệnh | Mission |
| `about.missionDesc` | Nâng cao năng lực quản trị và sản xuất cho các doanh nghiệp vừa và nhỏ tại Việt Nam. | Enhance management and manufacturing capabilities for small and medium-sized enterprises (SMEs) in Vietnam. |
| `about.coreLabel` | Giá trị cốt lõi | Core Values |
| `about.core1` | Tinh gọn – Trí tuệ –  | Lean – Intelligent –  |
| `about.core2` | Bứt phá | Breakthrough |
| `about.standardsEyebrow` | CAM KẾT | COMMITMENT |
| `about.standardsTitle` | Tiêu chuẩn tuân thủ | Compliance Standards |
| `about.standardsAside` | Ba nhóm tiêu chuẩn chung BKAI áp dụng trong mọi dự án. | Three core standard groups BKAI applies to every engagement. |
| `about.standards[0].t` | An toàn thiết bị | Equipment Safety |
| `about.standards[0].d` | An toàn điện và an toàn thiết bị khi lắp đặt, vận hành. | Electrical and industrial equipment safety throughout installation and operation. |
| `about.standards[1].t` | Bảo mật dữ liệu | Data Security |
| `about.standards[1].d` | Bảo mật và truyền nhận dữ liệu theo yêu cầu của từng doanh nghiệp. | Data protection and secure transmission configured to each enterprise's requirements. |
| `about.standards[2].t` | Đo lường vận hành | Operational Measurement |
| `about.standards[2].d` | Đo lường, đánh giá năng suất, chất lượng và hiệu quả vận hành. | Quantifying productivity, quality, and operational effectiveness with real metrics. |
| `about.teamEyebrow` | ĐỘI NGŨ | OUR TEAM |
| `about.teamTitle1` | Đội ngũ  | Expert  |
| `about.teamTitle2` | chuyên gia | Team |
| `about.teamLead` | Kết hợp kinh nghiệm quản trị và năng lực công nghệ. | Combining management experience with technology capability. |
| `about.teamAlt` | Đội ngũ BKAI | BKAI Team |
| `about.teamGroups[0].t` | Chuyên gia tư vấn | Consulting Experts |
| `about.teamGroups[0].d` | Giàu kinh nghiệm điều hành doanh nghiệp trong nước và FDI. Triển khai đánh giá hiện trạng, đào tạo và tư vấn chuẩn hóa quy trình theo lộ trình thống nhất, đảm bảo chất lượng dự án và khả năng duy trì cải tiến của doanh nghiệp. | Extensive management experience in domestic and foreign-invested enterprises. Our experts conduct current-state assessments, training and process standardization consulting according to a common roadmap, ensuring project quality and the business's ability to sustain improvements. |
| `about.teamGroups[1].t` | Kỹ sư công nghệ | Technology Engineers |
| `about.teamGroups[1].d` | Phối hợp cùng chuyên gia tư vấn phát triển giải pháp chuyên biệt cho từng khách hàng, từ thiết kế máy, tự động hóa đến kết nối dữ liệu và tích hợp AI trên nền tảng quy trình, hạ tầng và dữ liệu đã được chuẩn hóa. | Work closely with consulting experts to develop specialized solutions for each customer, from machine design and automation to data connectivity and AI integration, building on standardized processes, infrastructure and data. |
| `about.clientsTitle1` | Đồng hành cùng  | Trusted by  |
| `about.clientsTitle2` | doanh nghiệp | Manufacturers |

### Giải pháp (/giai-phap)

| Key | VI | EN |
|---|---|---|
| `solutions.heroCrumb` | Giải pháp | Solutions |
| `solutions.heroEyebrow` | GIẢI PHÁP | SOLUTIONS |
| `solutions.heroTitle` | Giải pháp cho nhà máy | Factory Solutions |
| `solutions.heroDesc` | Đánh giá, đào tạo, số hóa và tự động hóa theo đúng năng lực thực tế của từng doanh nghiệp. | Assessment, training, digitization, and automation aligned with each enterprise's real readiness. |
| `solutions.problemsTitle` | Bài toán vận hành | Operational Challenges |
| `solutions.problemsDesc` | Đánh giá hiện trạng vận hành và mức độ sẵn sàng trước khi đầu tư công nghệ. | Assess current operations and readiness before investing in technology. |
| `solutions.problems[0].t` | Hiệu quả đầu tư chưa rõ ràng | Unclear Return on Investment |
| `solutions.problems[0].d` | Phần mềm, thiết bị và AI được sử dụng rời rạc, thiếu số liệu đo lường trước và sau triển khai. Chi phí tăng nhưng hiệu quả chưa được chứng minh. | Software, equipment and AI are used independently, with limited before-and-after performance measurements. Costs rise while effectiveness remains unproven. |
| `solutions.problems[1].t` | Quy trình chưa sẵn sàng | Processes Not Yet Ready |
| `solutions.problems[1].d` | Quy trình phụ thuộc vào kinh nghiệm cá nhân, thao tác thủ công và thiếu thống nhất giữa các phòng ban, làm gia tăng rủi ro khi số hóa. | Processes rely on individual experience and manual tasks, with little consistency across departments, increasing the risks of digitalization. |
| `solutions.problems[2].t` | Hạn chế về dữ liệu và hạ tầng | Data and Infrastructure Limitations |
| `solutions.problems[2].d` | Dữ liệu còn phân tán trên giấy tờ và Excel, thiết bị chưa được kết nối, quy trình chưa chuẩn hóa để tích hợp công nghệ và AI. | Data remains fragmented across paper records and Excel files, equipment is not connected, and processes are not yet standardized for technology and AI integration. |
| `solutions.problems[3].t` | Ứng dụng AI thiếu liên kết | Disconnected AI Applications |
| `solutions.problems[3].d` | Các công cụ AI hoạt động riêng lẻ, gây trùng lặp dữ liệu và chi phí. Báo cáo còn thủ công, thiếu nguồn dữ liệu thống nhất để ra quyết định. | AI tools operate in isolation, duplicating data and costs. Reports are still prepared manually, without a single source of truth for decision-making. |
| `solutions.ecosystemEyebrow` | HỆ SINH THÁI | ECOSYSTEM |
| `solutions.ecosystemTitle` | Giải pháp và dịch vụ | Solutions and Services |
| `solutions.ecosystemDesc` | BKAI cung cấp các giải pháp về chuẩn hóa quy trình vận hành, tự động hóa, số hóa, AI hóa và trang thiết bị công nghiệp. | BKAI provides solutions for operational process standardization, automation, digitalization, AI integration and industrial equipment. |
| `solutions.ecosystemImgAlt` | Hệ sinh thái giải pháp BKAI: nhóm đánh giá – chuẩn hóa quy trình vận hành; nhóm tự động hóa – số hóa – AI hóa; nhóm thương mại và tư vấn trang thiết bị công nghiệp | BKAI solution ecosystem: operational assessment & process standardization, automation – digitization – AI integration, and industrial equipment consulting |
| `solutions.viewIotPlatform` | Xem nền tảng BKAI-IoT | Explore BKAI-IoT Platform |
| `solutions.groups[0].n` | 01 | 01 |
| `solutions.groups[0].t` | Chuẩn hóa và cải tiến quy trình | Process Standardization & Improvement |
| `solutions.groups[0].d` | Khảo sát hiện trạng, xác định dòng công việc và điểm nghẽn để chuẩn hóa quy trình theo năng lực thực tế của doanh nghiệp. Áp dụng PDCA – SDCA gắn với mục tiêu Chất lượng – Chi phí – Tiến độ (QCD), đảm bảo tính khả thi và duy trì cải tiến. | On-site assessments document existing workflows and bottlenecks to standardize processes based on each business's actual capabilities. Improvements follow PDCA – SDCA cycles aligned with Quality, Cost and Delivery (QCD) objectives, keeping them practical and sustainable. |
| `solutions.groups[1].n` | 02 | 02 |
| `solutions.groups[1].t` | Đào tạo đội ngũ | Team Training |
| `solutions.groups[1].d` | Ưu tiên chuẩn hóa quy trình và đào tạo kỹ năng trước khi số hóa, theo nguyên tắc “Quy trình chuẩn đi trước – Công cụ, công nghệ theo sau”. Đào tạo và chuyển giao giúp doanh nghiệp tự làm chủ hệ thống. | Process standardization and skills training come before digitalization, following the principle “Standardize First. Let Technology Follow.” Training and knowledge transfer help businesses manage their systems independently. |
| `solutions.groups[2].n` | 03 | 03 |
| `solutions.groups[2].t` | Số hóa dữ liệu | Data Digitization |
| `solutions.groups[2].d` | Triển khai nền tảng dữ liệu và phần cứng IoT với chi phí hợp lý, giúp ghi nhận dữ liệu tại hiện trường, quản lý tập trung và theo dõi vận hành gần như tức thời. Giảm nhập liệu trùng lặp, phát hiện sớm thất thoát và hỗ trợ ra quyết định. | Data platforms and cost-effective IoT hardware collect data directly on site, centralize management and enable near real-time operational monitoring. This reduces duplicate data entry, detects losses early and supports decision-making. |
| `solutions.groups[3].n` | 04 | 04 |
| `solutions.groups[3].t` | Tích hợp AI | AI Integration |
| `solutions.groups[3].d` | Ứng dụng AI vào dự báo, cảnh báo và tối ưu vận hành trên nền tảng quy trình, hạ tầng và dữ liệu đã chuẩn hóa. Kết nối các ứng dụng thành hệ sinh thái vận hành thống nhất, giúp doanh nghiệp duy trì lợi thế cạnh tranh. | AI is applied to forecasting, early warnings and operational optimization on standardized processes, infrastructure and data. Applications are connected into a unified operational ecosystem that helps businesses maintain their competitive advantage. |
| `solutions.roadmapTitle` | Lộ trình triển khai | Implementation Roadmap |
| `solutions.roadmapDesc` | Lộ trình triển khai gồm ba giai đoạn, từ đánh giá hiện trạng đến chuyển giao và duy trì hệ thống. | The implementation roadmap has three phases, from assessing current operations to handover and system maintenance. |
| `solutions.steps[0].n` | BƯỚC 01 | STEP 01 |
| `solutions.steps[0].nLabel` | Bước 01 | Step 01 |
| `solutions.steps[0].t` | Chẩn đoán vận hành và đào tạo nền tảng AI | Operational Diagnosis & Foundational AI Training |
| `solutions.steps[0].d` | Khảo sát hiện trạng, xác định điểm nghẽn, dữ liệu còn thiếu và mức độ sẵn sàng của doanh nghiệp. | Survey current operations and identify bottlenecks, data gaps and the business's readiness. |
| `solutions.steps[0].items[0]` | Phỏng vấn ban lãnh đạo và các phòng ban liên quan. | Interview management and relevant departments. |
| `solutions.steps[0].items[1]` | Khảo sát dòng công việc, dữ liệu và thiết bị tại hiện trường. | Survey workflows, data and equipment on site. |
| `solutions.steps[0].items[2]` | Xác định chỉ số vận hành ban đầu, điểm nghẽn và mục tiêu cải tiến. | Determine initial operating metrics, bottlenecks and improvement objectives. |
| `solutions.steps[0].items[3]` | Đề xuất phạm vi số hóa theo mức độ ưu tiên. | Propose a digitalization scope by priority. |
| `solutions.steps[0].items[4]` | Đào tạo ứng dụng AI cơ bản cho nhân sự các phòng ban. | Provide basic AI application training for staff across departments. |
| `solutions.steps[0].note` | *(trống)* | *(trống)* |
| `solutions.steps[1].n` | BƯỚC 02 | STEP 02 |
| `solutions.steps[1].nLabel` | Bước 02 | Step 02 |
| `solutions.steps[1].t` | Đào tạo, tư vấn và số hóa | Training, Consulting & Digitalization |
| `solutions.steps[1].d` | Chuẩn hóa quy trình và triển khai số hóa tại các công đoạn được lựa chọn. | Standardize processes and roll out digitalization at selected stages. |
| `solutions.steps[1].items[0]` | Đào tạo và tư vấn chuẩn hóa quy trình vận hành. | Train and consult on operational process standardization. |
| `solutions.steps[1].items[1]` | Thống nhất biểu mẫu, dữ liệu và phương thức ghi nhận. | Unify forms, data and recording methods. |
| `solutions.steps[1].items[2]` | Lắp đặt thiết bị đo tại các điểm cần theo dõi. | Install measurement devices at points that need monitoring. |
| `solutions.steps[1].items[3]` | Triển khai dashboard và công cụ giám sát dữ liệu vận hành. | Deploy dashboards and operational data monitoring tools. |
| `solutions.steps[1].items[4]` | Xây dựng trợ lý AI cho từng phòng ban dựa trên quy trình chuẩn và dữ liệu đã số hóa. | Build an AI assistant for each department based on standardized processes and digitalized data. |
| `solutions.steps[1].note` | Giải pháp | Solutions |
| `solutions.steps[2].n` | BƯỚC 03 | STEP 03 |
| `solutions.steps[2].nLabel` | Bước 03 | Step 03 |
| `solutions.steps[2].t` | Nhân rộng và duy trì hệ thống | System Scaling & Maintenance |
| `solutions.steps[2].d` | Chuyển giao quy trình, dữ liệu và công cụ để doanh nghiệp chủ động duy trì cải tiến. | Hand over processes, data and tools so businesses can sustain improvements on their own. |
| `solutions.steps[2].items[0]` | Chuẩn hóa tài liệu vận hành và hướng dẫn sử dụng hệ thống. | Standardize operating documents and system user guides. |
| `solutions.steps[2].items[1]` | Đào tạo nhân sự nội bộ làm chủ quy trình và công cụ. | Train internal staff to master processes and tools. |
| `solutions.steps[2].items[2]` | Đánh giá định kỳ, cập nhật điểm nghẽn và mở rộng sang các công đoạn phù hợp. | Conduct periodic assessments, review bottlenecks and expand to other suitable stages. |
| `solutions.steps[2].note` | *(trống)* | *(trống)* |
| `solutions.valuesTitle` | Giá trị mang lại | Delivered Value |
| `solutions.valuesDesc` | Tháo gỡ điểm nghẽn, kiểm soát tài nguyên và nâng cao hiệu quả vận hành. | Eliminate bottlenecks, control resources and improve operational efficiency. |
| `solutions.values[0].layer` | Chuẩn hóa quy trình | Process standardization |
| `solutions.values[0].t` | Chuẩn hóa quy trình | Process Standardization |
| `solutions.values[0].d` | Chuẩn hóa luồng công việc, trách nhiệm và tiêu chuẩn đầu ra, tạo nền tảng triển khai công nghệ phù hợp với thực tế vận hành. | Standardize workflows, responsibilities and output standards, laying the foundation for technology that fits real operations. |
| `solutions.values[1].layer` | Hạ tầng số và dữ liệu thông suốt | Seamless digital & data infrastructure |
| `solutions.values[1].t` | Hạ tầng số và dữ liệu thông suốt | Seamless Digital & Data Infrastructure |
| `solutions.values[1].d` | Kết nối thiết bị, cảm biến IoT và phần mềm nghiệp vụ. Tự động ghi nhận dữ liệu sản xuất, chất lượng và tiến độ, giảm sai lệch thông tin. | Connect equipment, IoT sensors and business software. Production, quality and progress data are recorded automatically, reducing information discrepancies. |
| `solutions.values[2].layer` | Hiệu quả từ tự động hóa và AI | Efficiency from automation & AI |
| `solutions.values[2].t` | Hiệu quả từ tự động hóa và AI | Efficiency from Automation & AI |
| `solutions.values[2].d` | Cảnh báo sớm sự cố, tối ưu kế hoạch sản xuất, kiểm soát chất lượng bằng thị giác máy và giảm lãng phí. Hiệu quả được đo lường bằng các chỉ số cụ thể. | Early fault warnings, optimized production planning, machine vision quality control and reduced waste. Results are measured with specific metrics. |

### Công nghệ (/cong-nghe)

| Key | VI | EN |
|---|---|---|
| `tech.heroCrumb` | Công nghệ | Technology |
| `tech.heroEyebrow` | CÔNG NGHỆ | TECHNOLOGY |
| `tech.heroTitle` | Công nghệ và thiết bị | Technology & Equipment |
| `tech.heroDesc` | Thiết bị, nền tảng IoT và dữ liệu cho quá trình chuẩn hóa, số hóa và AI hóa. | Industrial hardware, IoT platform, and unified data powering standardization, digitization, and AI. |
| `tech.devicesTitle` | Thiết bị công nghiệp | Industrial Devices |
| `tech.devicesLead` | Cung cấp và tích hợp thiết bị điều khiển, đo đạc, giám sát và kết nối dữ liệu tại hiện trường. | Supply and integration of control, measurement, monitoring and data connectivity devices on the shop floor. |
| `tech.devicesSubTitle` | Thiết bị và linh kiện | Hardware & Components |
| `tech.devicesSubDesc` | Hai nhóm thiết bị được lựa chọn phù hợp với bài toán vận hành của từng doanh nghiệp. | Two device groups, selected to fit each business's operational challenges. |
| `tech.devicesImgAlt` | Bo mạch IoT do BKAI phát triển | IoT circuit board developed by BKAI |
| `tech.deviceRows[0][0]` | Thiết bị điều khiển | Control Devices |
| `tech.deviceRows[0][1]` | PLC, HMI, biến tần, cảm biến, cơ cấu chấp hành và thiết bị truyền nhận dữ liệu hiện trường. | PLCs, HMIs, inverters, sensors, actuators and shop-floor data transmission devices. |
| `tech.deviceRows[1][0]` | Thiết bị số hóa BKAI-IoT | BKAI-IoT Digitization Devices |
| `tech.deviceRows[1][1]` | Gateway, bo mạch IoT chuyên dụng và nền tảng thu thập, đồng bộ dữ liệu đa kênh phục vụ giám sát và quản trị theo thời gian thực. | Gateways, purpose-built IoT boards and a multi-channel data acquisition and synchronization platform for real-time monitoring and management. |
| `tech.iotTitle` | BKAI-IoT | BKAI-IoT |
| `tech.iotDesc` | Nền tảng số hóa dữ liệu tại hiện trường với chi phí hợp lý. | A cost-effective platform for digitizing shop-floor data. |
| `tech.iotPoints[0].text` | Gateway và bo mạch IoT chuyên dụng | Purpose-built gateways and IoT boards |
| `tech.iotPoints[0].alt` | Thiết bị công nghiệp và bo mạch BKAI-IoT | Industrial hardware and BKAI-IoT circuit board |
| `tech.iotPoints[1].text` | Thu thập và đồng bộ dữ liệu đa kênh | Multi-channel data collection and synchronization |
| `tech.iotPoints[1].alt` | Thiết bị công nghiệp và bo mạch BKAI-IoT | Industrial hardware and BKAI-IoT circuit board |
| `tech.iotPoints[2].text` | Giám sát và quản trị tập trung theo thời gian thực | Centralized real-time monitoring and management |
| `tech.iotPoints[2].alt` | Dữ liệu SCADA, MES quy về hệ thống AI Core | SCADA and MES data unified into AI Core |
| `tech.deployTitle` | Triển khai dự án | Project Deployment |
| `tech.deployLead` | Kết hợp tư vấn cải tiến và giải pháp công nghệ trên nền tảng quy trình đã chuẩn hóa. | Combining improvement consulting and technology solutions on a foundation of standardized processes. |
| `tech.deploySubTitle` | *(trống)* | *(trống)* |
| `tech.deploySubDesc` | *(trống)* | *(trống)* |
| `tech.deployImgAlt` | Nền tảng tự động hóa và AI của BKAI | BKAI automation and AI platform |
| `tech.deployRows[0][0]` | Phương thức triển khai | Deployment Approach |
| `tech.deployRows[0][1]` | Thiết kế giải pháp theo hiện trạng và mục tiêu vận hành của từng doanh nghiệp. | Solutions designed around each business's current state and operational goals. |
| `tech.deployRows[1][0]` | Hạng mục triển khai | Deployment Scope |
| `tech.deployRows[1][1]` | Đánh giá, chẩn đoán hiện trạng; đào tạo, tư vấn chuẩn hóa; lắp đặt thiết bị đo, xây dựng dashboard dữ liệu và giải pháp tự động hóa chuyên biệt. | Assessment and diagnosis of current operations; standardization training and consulting; installation of measurement devices, data dashboards and specialized automation solutions. |
| `tech.deployRows[2][0]` | Phạm vi chuyển giao | Handover Scope |
| `tech.deployRows[2][1]` | Bàn giao theo từng giai đoạn, bao gồm quy trình, dữ liệu, hướng dẫn sử dụng và phương án duy trì sau triển khai. | Phased handover covering processes, data, user guides and a post-deployment maintenance plan. |

### Hoạt động (/hoat-dong)

| Key | VI | EN |
|---|---|---|
| `activities.heroCrumb` | Hoạt động | Activities |
| `activities.heroEyebrow` | HOẠT ĐỘNG | ACTIVITIES |
| `activities.heroTitle` | Dấu ấn triển khai | Deployment Highlights |
| `activities.heroDesc` | Dự án, tư vấn, đào tạo và tin tức từ các hoạt động của BKAI cùng doanh nghiệp sản xuất. | Projects, consulting engagements, training workshops, and news from BKAI's work with manufacturers. |
| `activities.featuredEyebrow` | NỔI BẬT | FEATURED |
| `activities.featuredTitle` | Hoạt động nổi bật | Featured Story |
| `activities.listTitle` | Tin tức & Hoạt động | News & Activities |
| `activities.publishedDate` | Ngày đăng: | Published: |
| `activities.photoLabel` | ảnh | photo |
| `activities.viewOnFacebook` | Xem bài gốc trên Facebook | View original post on Facebook |
| `activities.backToActivities` | Quay lại Hoạt động | Back to Activities |
| `activities.relatedTitle` | Bài viết liên quan | Related Articles |

### Liên hệ (/lien-he): form, thông báo hệ thống, FAQ

| Key | VI | EN |
|---|---|---|
| `contact.crumb` | Liên hệ | Contact |
| `contact.title` | Đăng ký khảo sát | Book a Site Survey |
| `contact.desc` | Đội ngũ BKAI sẽ liên hệ tư vấn và thống nhất lịch khảo sát với Quý doanh nghiệp. | The BKAI team will contact you to consult and agree on a survey schedule with your business. |
| `contact.support247` | TƯ VẤN 24/7 | 24/7 CONSULTATION |
| `contact.formTitle` | Thông tin đăng ký | Registration Details |
| `contact.formDesc` | Vui lòng cung cấp thông tin liên hệ và nhu cầu hỗ trợ. | Please provide your contact details and support needs. |
| `contact.submit` | Gửi yêu cầu | Submit Request |
| `contact.sending` | Đang gửi… | Sending… |
| `contact.success` | Cảm ơn quý khách! BKAI đã nhận được yêu cầu tư vấn và sẽ liên hệ lại trong thời gian sớm nhất. | Thank you! BKAI has received your consultation request and will get back to you shortly. |
| `contact.error` | Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline (+84) 777 68 58 79. | Unable to submit your request right now. Please try again or call (+84) 777 68 58 79. |
| `contact.fields.name.label` | Họ và tên | Full Name |
| `contact.fields.name.ph` | Nhập họ và tên | Enter your full name |
| `contact.fields.name.err` | Vui lòng điền họ và tên. | Please enter your full name. |
| `contact.fields.company.label` | Tên doanh nghiệp | Company Name |
| `contact.fields.company.ph` | Nhập tên doanh nghiệp | Enter your company name |
| `contact.fields.company.err` | Vui lòng điền tên doanh nghiệp. | Please enter your company or factory name. |
| `contact.fields.phone.label` | Số điện thoại | Phone Number |
| `contact.fields.phone.ph` | Nhập số điện thoại | Enter your phone number |
| `contact.fields.phone.err` | Số điện thoại không hợp lệ (yêu cầu số điện thoại Việt Nam gồm 10 chữ số). | Invalid phone number (please enter a valid 10-digit Vietnam phone number). |
| `contact.fields.email.label` | Email doanh nghiệp | Business Email |
| `contact.fields.email.ph` | Nhập địa chỉ email | Enter your email address |
| `contact.fields.email.err` | Địa chỉ Email không đúng định dạng. | Please enter a valid email address. |
| `contact.fields.note.label` | Nội dung cần tư vấn | Consultation Request |
| `contact.fields.note.ph` | Mô tả nhu cầu hoặc vấn đề doanh nghiệp cần hỗ trợ. | Describe your needs or the issues your business needs support with. |
| `contact.fields.note.err` | Vui lòng nhập nội dung mô tả tình trạng. | Please describe your current operational challenge. |
| `contact.faqEyebrow` | HỎI ĐÁP | FAQ |
| `contact.faqTitle` | Câu hỏi thường gặp | Frequently Asked Questions |
| `contact.faqDesc` | Chưa thấy câu trả lời? Gửi yêu cầu qua biểu mẫu phía trên. | Didn't find your answer? Send us a message using the form above. |
| `contact.faq[0][0]` | BKAI hỗ trợ những ngành nào? | Which industries does BKAI support? |
| `contact.faq[0][1]` | Gia công cơ khí, in – bao bì, dệt may – da giày, thực phẩm và các ngành sản xuất khác. | Precision mechanical machining, printing & packaging, textiles & footwear, food processing, and other manufacturing sectors. |
| `contact.faq[1][0]` | Thời gian triển khai bao lâu? | How long does implementation take? |
| `contact.faq[1][1]` | Đánh giá, chẩn đoán hiện trạng mất khoảng 3–5 ngày. Đào tạo, tư vấn triển khai trong 3–12 tháng, tùy kết quả khảo sát và nguyện vọng của doanh nghiệp. | On-site assessment and diagnosis typically take 3–5 days. Training, consulting, and full deployment span 3–12 months depending on audit findings and scope. |
| `contact.faq[2][0]` | Dữ liệu được bảo mật như thế nào? | How is enterprise data secured? |
| `contact.faq[2][1]` | BKAI kiểm soát an toàn thông tin bằng phân quyền truy cập, quản lý luồng dữ liệu và cấu hình truyền nhận dữ liệu theo yêu cầu bảo mật của từng doanh nghiệp. | BKAI enforces information security through role-based access control, data-flow governance, and transmission configurations tailored to each enterprise's security policy. |
| `contact.faq[3][0]` | Hệ thống có thể mở rộng không? | Can the system scale as our factory grows? |
| `contact.faq[3][1]` | Hoàn toàn có thể. Thiết bị chuẩn công nghiệp và nền tảng do BKAI tự phát triển cho phép mở rộng linh hoạt theo quy mô máy móc, dây chuyền và nhu cầu quản trị. | Absolutely. Industrial-grade hardware and BKAI's in-house platform scale flexibly with additional machines, production lines, and management needs. |
| `contact.faq[4][0]` | BKAI hỗ trợ thế nào sau chuyển giao? | What support does BKAI provide after handover? |
| `contact.faq[4][1]` | Hỗ trợ kỹ thuật trực tiếp qua hotline (+84) 777 68 58 79, cam kết phản hồi và khắc phục sự cố trong vòng 12 giờ. BKAI đồng hành bảo hành hệ thống lâu dài. | Direct technical support via hotline (+84) 777 68 58 79 with a committed 12-hour incident response and resolution SLA, backed by long-term system warranty. |

### Page title & SEO metadata (chỉ có tiếng Việt, dùng chung cho cả hai bản)

| Trang | Title | Description | og:description |
|---|---|---|---|
| Mặc định (__root) | BKAI – Giải pháp công nghệ cho nhà máy | BKAI chuẩn hóa quy trình, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất. | (như description) |
| Trang chủ | BKAI – Xây dựng nền tảng vận hành thông minh | BKAI phát triển giải pháp công nghệ chuyên biệt trên nền quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất gỡ điểm nghẽn vận hành. | Chuẩn hóa quy trình, số hóa dữ liệu và tích hợp AI cho nhà máy. |
| Giải pháp | Giải pháp cho nhà máy – BKAI | Bốn nhóm giải pháp: chuẩn hóa quy trình, đào tạo đội ngũ, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất. | Chuẩn hóa, đào tạo, số hóa dữ liệu và tích hợp AI theo lộ trình ba giai đoạn. |
| Công nghệ | Công nghệ và thiết bị – BKAI | Thiết bị công nghiệp, nền tảng BKAI-IoT và ứng dụng tại nhà máy cho quá trình chuẩn hóa, số hóa và AI hóa. | Thiết bị, nền tảng IoT và dữ liệu cho nhà máy. |
| Hoạt động | Hoạt động – Dấu ấn triển khai của BKAI | Dự án, tư vấn, đào tạo và tin tức từ các hoạt động của BKAI cùng doanh nghiệp sản xuất. | Tin tức và hoạt động mới nhất của BKAI. |
| Bài viết | (tiêu đề bài, theo ngôn ngữ) | (trích dẫn bài) | (trích dẫn bài) |
| Liên hệ | Liên hệ – Đăng ký khảo sát nhà máy \| BKAI | Để lại thông tin, kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát trực tiếp tại nhà máy. Hotline (+84) 777 68 58 79. | Kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát tại nhà máy. |

### Chữ cố định trong component (không qua file dịch)

| Vị trí | Nội dung (hiện giống nhau ở VI và EN) |
|---|---|
| Blocks.tsx – breadcrumb PageHero | Trang chủ |
| Footer.tsx – copyright | Copyright © 2026 BKAI JSC. All rights reserved. |
| Header.tsx – alt logo | BKAI Technology Solutions |
| IotShowcase.tsx – aria-label nút | Play / Pause |
| AboutSections.tsx – alt logo khách hàng | NAWA Precision, Daeha Cable VN, Nhất Thống, Nam Đô Luxta, Thiên Thanh Bình, VSM Việt Sơn Mechanical, Nguyên Phúc, ONTOPS, Khatra, Đăng Gia, *Logo đối tác*, Camlamonline, Huyền Vy Hydroponic, F20, ANPUR Premium, VATEC Renewable Energy, Techhomes Home Solutions, Changchang Farm |

### Tin tức (src/data/posts.ts)

#### Bài 1 · 17/09/2026 · `dong-hanh-chuan-hoa-so-hoa-ai-hoa`

| Phần | VI | EN |
|---|---|---|
| title | Đồng hành cùng doanh nghiệp: chuẩn hóa, số hóa và AI hóa | Partnering with Manufacturers: Standardize, Digitize, and Integrate AI |
| excerpt | BKAI kick-off dự án cải tiến cho một doanh nghiệp Dệt – May, đi từ cải tiến quy trình đến số hóa, tự động hóa và AI hóa. | BKAI kicked off an operational improvement project for a Textile & Garment manufacturer, progressing from process standardization to digitization, automation, and AI. |
| intro | BKAI chính thức kick-off dự án cải tiến cho một doanh nghiệp Dệt – May, mở đầu hành trình đồng hành toàn diện: phân tích và cải tiến quy trình, số hóa, tự động hóa rồi AI hóa. | BKAI officially kicked off an operational improvement engagement for a Textile & Garment enterprise, launching an end-to-end journey: process analysis and standardization, digitization, automation, and AI integration. |
| body 1 | Với BKAI, chuyển đổi không bắt đầu từ việc mua thêm công cụ, mà từ quy trình và dữ liệu. Quy trình chuẩn là nền móng, hạ tầng số giúp dữ liệu sẵn sàng, tự động hóa giải phóng nguồn lực và AI từng bước trở thành năng lực hỗ trợ tăng trưởng dài hạn. | At BKAI, transformation never starts by buying another tool—it starts with processes and data. Standardized workflows form the foundation, digital infrastructure makes data ready, automation frees up resources, and AI gradually becomes a long-term growth capability. |
| body 2 | Điểm đặc biệt của dự án là nền tảng số hóa và IoT do BKAI chủ động phát triển từ phần cứng đến phần mềm, hướng tới các bài toán thực tế trong nhà máy. Nhờ đó, doanh nghiệp từng bước xây dựng năng lực thu thập và quản trị dữ liệu với mức đầu tư phù hợp hơn, giảm rào cản ban đầu về hạ tầng chuyển đổi số. | A highlight of this project is BKAI's in-house digitization and IoT platform—engineered from hardware to software for real factory-floor problems—helping enterprises build data collection and governance capabilities at an accessible investment level. |
| outro | BKAI chọn vai trò người đồng hành: cùng doanh nghiệp nhận diện điểm nghẽn, chuẩn hóa cách vận hành, xây nền tảng dữ liệu và đưa công nghệ vào đúng nơi tạo ra giá trị. Chuẩn hóa để vận hành tốt hơn, số hóa để nhìn thấy và kiểm soát tốt hơn, AI hóa để tạo ra năng lực mới. | BKAI acts as a long-term partner: pinpointing bottlenecks together, standardizing operations, building the data foundation, and placing technology where it delivers measurable impact. |

#### Bài 2 · 12/09/2026 · `mot-tuan-ket-noi-dong-hanh-kien-tao-gia-tri`

| Phần | VI | EN |
|---|---|---|
| title | Một tuần kết nối, đồng hành, kiến tạo giá trị | A Week of Connection, Partnership, and Value Creation |
| excerpt | Một tuần giao lưu, kết nối đối tác và triển khai tư vấn, đào tạo số hóa, AI hóa cho doanh nghiệp sản xuất và thương mại. | A dynamic week of partner exchanges alongside digitization and AI consulting and training programs for manufacturing and trading enterprises. |
| intro | Một tuần nhiều năng lượng tại BKAI: giao lưu, kết nối và trao đổi cơ hội hợp tác với nhiều đối tác, đồng thời triển khai các chương trình tư vấn, đào tạo, định hướng số hóa và AI hóa cho doanh nghiệp sản xuất, thương mại. | An energetic week at BKAI: connecting with partners on new collaboration opportunities while delivering hands-on consulting, training, and digitization & AI roadmaps for manufacturing and trading businesses. |
| body 1 | BKAI không chỉ đưa thêm một phần mềm, thiết bị hay công cụ AI vào doanh nghiệp. Chúng tôi bắt đầu từ việc hiểu và chuẩn hóa quy trình thực tế, rồi từng bước xây nền tảng dữ liệu, tự động hóa và AI phù hợp với năng lực vận hành của từng tổ chức, theo triết lý “Quy trình trước, công cụ sau”. Trong mỗi hành trình, BKAI mong muốn giúp doanh nghiệp: | BKAI does more than drop software, devices, or AI tools into an organization. Following our “Process first, tools next” philosophy, we start by understanding and standardizing real operations before building a tailored data, automation, and AI foundation. In every engagement, we help enterprises: |
| list 1 | Làm chủ quy trình vận hành và từng bước loại bỏ lãng phí. | Master operational processes and systematically eliminate waste. |
| list 2 | Làm chủ dữ liệu, công nghệ, tự động hóa và AI, thay vì phụ thuộc vào các giải pháp rời rạc. | Own their data, technology, automation, and AI instead of relying on fragmented tools. |
| list 3 | Phát triển năng lực đội ngũ nội bộ để tự vận hành, cải tiến và phát triển sau dự án. | Build internal team capability to operate, improve, and scale independently after handover. |
| outro | Với BKAI, chuyển đổi số và AI hóa là hành trình đồng hành dài hạn, từ chẩn đoán, chuẩn hóa, triển khai đến duy trì và cải tiến. Giá trị bền vững nhất không phải là công nghệ được bàn giao, mà là năng lực doanh nghiệp làm chủ được sau mỗi hành trình. | For BKAI, digital and AI transformation is a long-term partnership—from diagnosis and standardization to deployment and continuous improvement. The most lasting value is not the technology handed over, but the capability your team owns afterward. |

#### Bài 3 · 15/07/2026 · `dau-moc-dau-tien-cung-doanh-nghiep-fdi-nhat-ban`

| Phần | VI | EN |
|---|---|---|
| title | Dấu mốc đầu tiên cùng doanh nghiệp FDI Nhật Bản | First Milestone with a Japanese FDI Precision Manufacturer |
| excerpt | Module đầu tiên của chương trình chuyển đổi số định hướng AI, triển khai cho một đơn vị gia công cơ khí chính xác Nhật Bản. | Deploying the first module of BKAI's AI-oriented digital transformation program for a Japanese precision mechanical machining enterprise. |
| intro | Đại diện BKAI cùng đội ngũ chuyên gia (TS. Nguyễn Thị Minh Châu) triển khai module đầu tiên trong chương trình “Chuyển đổi số cho doanh nghiệp định hướng ứng dụng AI” cho một đơn vị gia công cơ khí chính xác đến từ Nhật Bản. | BKAI representatives alongside our specialist team (Dr. Nguyen Thi Minh Chau) launched the first module of our “AI-Oriented Digital Transformation” program for a Japanese precision mechanical machining manufacturer. |
| body 1 | Không chỉ hướng dẫn dùng công cụ AI, BKAI tập trung đưa AI trở thành một phần thực chất của quy trình vận hành: | Rather than teaching isolated AI tools, BKAI focuses on embedding AI directly into day-to-day operational workflows: |
| list 1 | Xây dựng Bản đồ AI theo từng vị trí việc làm. | Build a role-by-role AI Capability Map across the factory. |
| list 2 | Người Nhật có Kaizen cho quy trình. BKAI mang Kaizen cho AI: cải tiến liên tục cách nhân sự nhà máy phối hợp làm việc cùng AI. | Japan has Kaizen for processes; BKAI brings Kaizen for AI—continuously refining how factory personnel collaborate with AI. |
| list 3 | Tạo giá trị kép: chuẩn hóa quy trình và nâng cao hiệu quả ứng dụng AI. | Deliver dual value: standardized processes alongside measurable AI productivity. |
| list 4 | Phát triển nền tảng AI cho Key Person tại từng phòng ban thông qua KPI chuyên biệt và bộ tiêu chí đánh giá. | Equip department Key Persons with tailored AI foundations, KPIs, and evaluation criteria. |
| list 5 | Hình thành lộ trình ứng dụng AI phù hợp với đặc thù doanh nghiệp sản xuất. | Establish a practical AI adoption roadmap aligned with manufacturing realities. |
| outro | Chuẩn hóa để AI hiểu quy trình. Ứng dụng AI để quy trình ngày càng tốt hơn. Đây là bước khởi đầu cho hành trình đưa AI từ một công cụ hỗ trợ trở thành năng lực vận hành mới của doanh nghiệp. | Standardize so AI understands the process; apply AI so the process keeps getting better. This marks the first step in turning AI from a side tool into a core operational capability. |

#### Bài 4 · 24/06/2026 · `hoc-hoi-tu-thuc-tien-ky-nguyen-vuca`

| Phần | VI | EN |
|---|---|---|
| title | Học hỏi từ thực tiễn, sẵn sàng trong kỷ nguyên VUCA | Learning from Practice, Ready for the VUCA Era |
| excerpt | Đội ngũ BKAI tham quan Cụm Gian hàng Nhà máy thông minh Việt Nam 2026 (VSE) để cập nhật xu hướng, kết nối doanh nghiệp và rèn khả năng thích ứng trong kỷ nguyên VUCA. | The BKAI team visited the Vietnam Smart Factory Pavilion 2026 (VSE) to track industry trends, connect with manufacturers, and sharpen adaptability in the VUCA era. |
| intro | Đội ngũ BKAI tham quan Triển lãm Quốc tế Ngũ kim và Dụng cụ phụ trợ Việt Nam 2026, đặc biệt là Cụm Gian hàng Nhà máy thông minh Việt Nam 2026 – VSE. | The BKAI team visited the Vietnam International Hardware & Hand Tools Expo 2026, focusing on the Vietnam Smart Factory Pavilion 2026 (VSE). |
| body 1 | Đây không chỉ là chuyến tham quan công nghệ, mà còn là cơ hội để đội ngũ: | More than a technology showcase, the visit gave our team an opportunity to: |
| list 1 | Cập nhật xu hướng nhà máy thông minh, tự động hóa và công nghệ sản xuất. | Stay current on smart factory, industrial automation, and manufacturing trends. |
| list 2 | Trực tiếp quan sát, trao đổi và kết nối với các doanh nghiệp trong ngành. | Observe live demonstrations and exchange insights directly with industry peers. |
| list 3 | Mở rộng tư duy, tích lũy trải nghiệm thực tế cho công việc tư vấn và triển khai giải pháp. | Gather practical field experience to enrich our consulting and engineering solutions. |
| list 4 | Tăng khả năng thích ứng, sáng tạo và vận hành linh hoạt trong bối cảnh VUCA. | Strengthen adaptability, creativity, and agility in a VUCA business landscape. |
| outro | BKAI tin rằng phát triển doanh nghiệp bắt đầu từ phát triển con người. Dành thời gian học tập và trải nghiệm là cách công ty xây dựng một đội ngũ không ngừng tiến bộ, sẵn sàng đưa kiến thức mới vào các giải pháp tư vấn quy trình, tự động hóa và AI cho nhà máy. | BKAI believes enterprise growth starts with growing people. Investing in field learning builds a team that continuously evolves and brings fresh insight to every factory consulting, automation, and AI project. |

#### Bài 5 · 04/04/2026 · `hoat-dong-tuan-cua-bkai`

| Phần | VI | EN |
|---|---|---|
| title | Hoạt động tuần của BKAI | BKAI Weekly Field Highlights |
| excerpt | BKAI khảo sát, số hóa dữ liệu máy móc và tư vấn chuẩn hóa quy trình cho doanh nghiệp dệt may, in bao bì và sản xuất than không khói. | On-site audits, machine data digitization, and process standardization consulting across textile, printing & packaging, and smokeless charcoal manufacturers. |
| intro | Tuần qua, BKAI tiếp tục đẩy mạnh các dự án chuyển đổi số cho doanh nghiệp sản xuất: trực tiếp khảo sát, số hóa dữ liệu máy móc thiết bị và tư vấn chuẩn hóa quy trình vận hành cho doanh nghiệp dệt may, in – bao bì và sản xuất than không khói. | This past week, BKAI advanced multiple manufacturing digital transformation projects—conducting shop-floor audits, digitizing machine data, and advising on process standardization for textile, printing & packaging, and smokeless charcoal producers. |
| body 1 | Song song, các giải pháp tự động hóa tích hợp AI được nghiên cứu và đề xuất nhằm tăng hiệu suất, tối ưu chi phí và giảm phụ thuộc nhân sự. Các hoạt động triển khai bám sát lộ trình: | In parallel, AI-integrated automation solutions were engineered and proposed to boost throughput, optimize costs, and reduce manual dependency, following our proven roadmap: |
| list 1 | Chẩn đoán – Đào tạo, tư vấn – Tối ưu. | Diagnose – Train & Consult – Optimize. |
| list 2 | Xây dựng nền tảng vận hành bền vững và sẵn sàng chuyển đổi số. | Build a sustainable operating foundation ready for digital transformation. |
| outro | BKAI tiếp tục đồng hành cùng doanh nghiệp sản xuất Việt Nam trên hành trình nâng cao năng lực và tối ưu vận hành. | BKAI remains committed to accompanying Vietnamese manufacturers on their journey toward operational excellence. |

---
## B. Bảng đề xuất chỉnh sửa

Ký hiệu: “=” nghĩa là giữ nguyên bản hiện tại; “—” nghĩa là không áp dụng.

| # | Page/Section | Current VI | Current EN | Issue | Suggested VI | Suggested EN | Reason |
|---|---|---|---|---|---|---|---|
| 1 | Toàn site / Thuật ngữ | số hóa | digitize / digitization (hero, Giải pháp, Công nghệ, tin tức) xen lẫn digitalize / digitalization | Dùng lẫn hai từ cho cùng một khái niệm | = | digitalize / digitalization (dùng thống nhất) | Website_Translate dùng nhất quán “Digitalization” (Data Digitalization, AI Integration). Trong B2B, digitalization chỉ việc số hóa quy trình vận hành, sát nghĩa “số hóa” của BKAI hơn digitization (chuyển dữ liệu sang dạng số). |
| 2 | Toàn site / Thuật ngữ | khảo sát (hiện trạng, tại nhà máy) | survey / site survey | “Survey” trong tiếng Anh B2B dễ hiểu là phiếu khảo sát hoặc đo đạc địa hình | = | on-site assessment / assess | Website_Translate dịch “khảo sát” là “on-site assessment”, “conducts on-site assessments”. Đây cũng là cách Bosch và Siemens gọi hoạt động đánh giá hiện trạng nhà máy. |
| 3 | Toàn site / Thuật ngữ | doanh nghiệp | enterprise / business / manufacturer (dùng lẫn) | Một khái niệm có ba từ EN | = | business(es); chỉ dùng manufacturer(s) khi VI nói rõ “doanh nghiệp sản xuất” | Website_Translate dùng “businesses” xuyên suốt. “Enterprise” chỉ giữ trong các cụm cố định như “foreign-invested enterprises”, “enterprise information systems”. |
| 4 | Toàn site / Thuật ngữ | triển khai (dự án) | deployment / implementation (dùng lẫn) | Hai từ cho cùng một khái niệm | = | implementation (dự án, lộ trình); chỉ dùng deploy cho phần mềm hoặc dashboard | Website_Translate dùng “Implementation Roadmap”, “projects implemented by BKAI”, “after implementation”. |
| 5 | Toàn site / Quy ước viết hoa | — | Heading, nút và nav dùng lẫn Title Case (“Book Site Survey”) với sentence case (“Back to top”, “Go home”, “Explore more”) | Không nhất quán | — | Title Case cho heading, nav, CTA, nhãn nút và tiêu đề mục. Sentence case cho câu mô tả, aria-label, thông báo hệ thống và lỗi form | Website_Translate dùng Title Case cho heading và CTA (“Request a Consultation”, “Back to Top”). |
| 6 | Toàn site / Quy ước dấu | — | “&” và “and” dùng lẫn trong heading (Solutions and Services, Technology & Equipment) | Không nhất quán | — | Dùng “&” trong heading và nhãn ngắn; dùng “and” trong câu văn | Thống nhất theo Website_Translate (Solutions & Services, Training, Consulting & Digitalization). |
| 7 | Toàn site / Số điện thoại | (+84) 777 68 58 79 | (+84) 777 68 58 79 | Định dạng EN khác tài liệu thuật ngữ | = | +84 777 68 58 79 | Website_Translate dùng “+84 777 68 58 79” cho bản EN. Đây là định dạng E.164 quen thuộc với khách quốc tế. |
| 8 | Toàn site / Địa chỉ | 38/8 Trần Thánh Tông, P. Tân Sơn, TP.HCM | 38/8 Tran Thanh Tong, Tan Son Ward, Ho Chi Minh City (bản rút gọn: …, HCMC) | Thiếu “Street” và “Vietnam” so với tài liệu thuật ngữ | = | 38/8 Tran Thanh Tong Street, Tan Son Ward, Ho Chi Minh City, Vietnam (bản rút gọn: Tran Thanh Tong Street, Tan Son Ward, Ho Chi Minh City) | Theo đúng Website_Translate. “HCMC” là viết tắt không trang trọng. |
| 9 | Toàn site / Hardcode | Trang chủ (breadcrumb trong PageHero) | Trang chủ (vẫn hiện tiếng Việt ở trang EN) | Chữ cố định trong Blocks.tsx, không đi qua bản dịch | Trang chủ | Home | Bản EN hiện tiếng Việt. Cần dùng t.common.home như trang Liên hệ và trang bài viết đã làm. |
| 10 | Toàn site / Hardcode | Copyright © 2026 BKAI JSC. All rights reserved. | = | Footer bản VI hiện tiếng Anh | Bản quyền © 2026 Công ty Cổ phần Giải pháp Công nghệ BKAI. | Copyright © 2026 BKAI Technology Solutions JSC. All rights reserved. | Đồng bộ ngôn ngữ với trang. Dùng tên pháp nhân đầy đủ theo Website_Translate. |
| 11 | Toàn site / Hardcode | aria-label “Play” / “Pause” (IotShowcase) | Play / Pause | Nhãn cho trình đọc màn hình chỉ có tiếng Anh | Phát / Tạm dừng | Play / Pause | Bản VI đọc nhãn tiếng Anh. |
| 12 | Toàn site / Hardcode | alt “Logo đối tác” (logo Sun Leaf) | Logo đối tác (hiện ở EN) | Alt chung chung và chưa dịch | Logo [tên doanh nghiệp] | [Company name] logo | Cần BKAI xác nhận tên doanh nghiệp. |
| 13 | SEO / Toàn site | Title và description của mọi trang chỉ có tiếng Việt | Không có (trang EN dùng meta tiếng Việt) | Thiếu metadata EN | = | Bổ sung title và description EN cho từng trang (đề xuất ở các dòng dưới) | Trang EN đang trả về title và description tiếng Việt. Điều này ảnh hưởng SEO và cách link hiện khi chia sẻ. |
| 14 | SEO / Trang chủ (title) | BKAI – Xây dựng nền tảng vận hành thông minh | — | Thiếu bản EN | = | BKAI – Building a Smart Operational Foundation | Theo Website_Translate: “smart operational foundation”. |
| 15 | SEO / Trang chủ (description) | BKAI phát triển giải pháp công nghệ chuyên biệt trên nền quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất gỡ điểm nghẽn vận hành. | — | Thiếu bản EN; “gỡ” là văn nói | BKAI phát triển giải pháp công nghệ chuyên biệt trên nền tảng quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất tháo gỡ điểm nghẽn vận hành. | BKAI develops specialized technology solutions built on standardized processes, helping manufacturers address operational bottlenecks. | Bám theo câu mở đầu của bkaitech.vn. |
| 16 | SEO / Mặc định (__root) | BKAI – Giải pháp công nghệ cho nhà máy / BKAI chuẩn hóa quy trình, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất. | — | Thiếu bản EN | = | BKAI – Technology Solutions for Factories / BKAI standardizes processes, digitalizes data and integrates AI for manufacturing businesses. | Đồng bộ thuật ngữ. |
| 17 | SEO / Giải pháp | Giải pháp cho nhà máy – BKAI / Bốn nhóm giải pháp: chuẩn hóa quy trình, đào tạo đội ngũ, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất. | — | Thiếu bản EN | = | Factory Solutions – BKAI / Four solution areas for manufacturers: process standardization, team training, data digitalization and AI integration. |  |
| 18 | SEO / Công nghệ (description) | Thiết bị công nghiệp, nền tảng BKAI-IoT và ứng dụng tại nhà máy cho quá trình chuẩn hóa, số hóa và AI hóa. | — | Còn nhắc “ứng dụng tại nhà máy”, tên mục đã đổi thành “Triển khai dự án”; thiếu bản EN | Thiết bị công nghiệp, nền tảng BKAI-IoT và triển khai dự án cho quá trình chuẩn hóa, số hóa và AI hóa. | Industrial equipment, the BKAI-IoT platform and project implementation for standardization, digitalization and AI integration. | Khớp với nội dung trang hiện tại. |
| 19 | SEO / Hoạt động | Hoạt động – Dấu ấn triển khai của BKAI | — | Thiếu bản EN | = | Activities – BKAI Project Highlights |  |
| 20 | SEO / Liên hệ (description) | Để lại thông tin, kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát trực tiếp tại nhà máy. Hotline (+84) 777 68 58 79. | — | Còn là câu dẫn cũ, không khớp nội dung trang đã chốt; thiếu bản EN | Đội ngũ BKAI sẽ liên hệ tư vấn và thống nhất lịch khảo sát với Quý doanh nghiệp. Hotline (+84) 777 68 58 79. | The BKAI team will contact you to discuss your needs and schedule an on-site assessment. Hotline +84 777 68 58 79. | Khớp với câu dẫn đã chốt của trang Liên hệ. |
| 21 | SEO / Liên hệ (og:description) | Kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát tại nhà máy. | — | Không khớp nội dung đã chốt | Đội ngũ BKAI sẽ liên hệ tư vấn và thống nhất lịch khảo sát với Quý doanh nghiệp. | The BKAI team will contact you to schedule an on-site assessment. |  |
| 22 | Header / CTA | Đăng ký khảo sát | Book Site Survey | Thiếu mạo từ; “survey” không đúng thuật ngữ; khác tiêu đề trang Liên hệ (“Book a Site Survey”) | = | Request an Assessment | Website_Translate dùng “Request a Consultation”, “Submit an Online Assessment Request”. Thống nhất một CTA cho header, nav và trang Liên hệ. |
| 23 | Nav / Liên hệ | Liên hệ | Contact | Khác tài liệu thuật ngữ | = | Contact Us | Website_Translate: “Contact Us”. |
| 24 | Nav / Câu hỏi thường gặp | Câu hỏi thường gặp | FAQ | Khác tài liệu thuật ngữ | = | FAQs | Website_Translate: “FAQs”. |
| 25 | Nav / Định hướng phát triển | Định hướng phát triển | Development Direction | Cách nói chưa tự nhiên trong corporate English | = | Strategic Direction | “Strategic direction” là cách gọi chuẩn cho mục Tầm nhìn, Sứ mệnh, Giá trị cốt lõi. |
| 26 | Nav / Thiết bị công nghiệp | Thiết bị công nghiệp | Industrial Devices | Khác tài liệu thuật ngữ | = | Industrial Equipment | Website_Translate: “Industrial Equipment”. Siemens và Rockwell cũng dùng “equipment” cho nhóm này. |
| 27 | Nav / Công nghệ – mục 3 | Ứng dụng tại nhà máy | Factory Applications | Tên nav không khớp tên mục đã đổi (“Triển khai dự án”) | Triển khai dự án | Project Implementation | Nav phải trùng với heading của mục mà nó dẫn tới. |
| 28 | Nav / Công nghệ – mục 2 | Nền tảng BKAI-IoT | BKAI-IoT Platform | Tên nav khác heading (heading hiện là “BKAI-IoT”) | = | = | Có thể giữ. Nav dài hơn giúp rõ nghĩa, chỉ ghi nhận để thống nhất. |
| 29 | Common / Lên đầu trang | Lên đầu trang | Back to top | Viết hoa không theo quy ước | = | Back to Top | Website_Translate: “Back to Top”. |
| 30 | Common / Khám phá thêm | Khám phá thêm | Explore more | Viết hoa không theo quy ước | = | Explore More | Quy ước Title Case cho nhãn nút. |
| 31 | Common / Về trang chủ | Về trang chủ | Go home | Văn nói, viết thường | = | Back to Home | Văn phong trang trọng. |
| 32 | Common / 404 | Không tìm thấy trang / Trang bạn đang tìm không tồn tại hoặc đã được di chuyển. | Page not found / The page you're looking for doesn't exist or has been moved. | Viết tắt (you're, doesn't) không hợp văn phong corporate | = | Page Not Found / The page you are looking for does not exist or has been moved. | Văn phong B2B không dùng dạng viết tắt. |
| 33 | Common / Lỗi tải trang | Không thể tải trang / Đã có lỗi xảy ra. Bạn có thể thử lại hoặc quay về trang chủ. | This page didn't load / Something went wrong on our end. You can try refreshing or head back home. | Văn nói, viết tắt, lệch giọng so với bản VI | = | Unable to Load Page / An error has occurred. Please try again or return to the homepage. | Tương đương nghĩa với bản VI, trang trọng hơn. |
| 34 | Trang chủ / Hero – cảnh 1 (tiêu đề) | Xây dựng nền tảng / vận hành thông minh | Building Smart / Operations Platforms | “Platforms” làm lệch nghĩa: VI nói nền tảng vận hành (foundation), không phải sản phẩm nền tảng | = | Building a Smart / Operational Foundation | Website_Translate: “build a smart operational foundation”. |
| 35 | Trang chủ / Hero – cảnh 1 (mô tả) | …giúp doanh nghiệp kết nối dữ liệu, tháo gỡ điểm nghẽn và nâng cao hiệu quả vận hành. | …eliminate operational bottlenecks and improve operational efficiency. | “Eliminate” mạnh hơn “tháo gỡ”; lặp “operational” | = | BKAI develops specialized technology solutions built on standardized processes, helping businesses connect their data, address operational bottlenecks and improve efficiency. | Không tăng mức cam kết so với bản VI. Website_Translate dùng “address”. |
| 36 | Trang chủ / Hero – AI-Vision | Kiểm tra ngoại quan, đếm & phân loại sản phẩm tự động chính xác >99.8% | …with >99.8% accuracy | Số liệu hiệu năng không có trên bkaitech.vn và Website_Translate; bản VI dùng dấu chấm thập phân | Kiểm tra ngoại quan, đếm và phân loại sản phẩm tự động (cần BKAI xác nhận số liệu 99,8% trước khi giữ) | Automated visual inspection, product counting and sorting (retain “>99.8% accuracy” only if verified) | Không đưa cam kết hoặc năng lực chưa được xác nhận. Tiếng Việt dùng dấu phẩy thập phân. |
| 37 | Trang chủ / Hero – Thiết bị & IoT (mô tả) | Cung cấp thiết bị cảm biến, PLC, IoT & Thiết kế máy tự động theo nhu cầu | Industrial sensors, PLC, IoT hardware & custom automated machine design | VI viết hoa giữa câu (“Thiết kế”); EN thiếu số nhiều (PLC → PLCs) | Cung cấp cảm biến, PLC, thiết bị IoT và thiết kế máy tự động theo nhu cầu | Industrial sensors, PLCs, IoT devices and custom automated machine design | Chuẩn chính tả; Website_Translate: “Automated Machine Design, Control Circuits & IoT”. |
| 38 | Trang chủ / Hero – AI-System (phụ đề) | Bộ não suy luận đa điểm | Multi-Point Reasoning Brain | Cách diễn đạt mang tính marketing, không có trong nguồn chính thức; EN dịch từng chữ | Hệ thống AI Core trung tâm | Centralized AI Core System | Website_Translate dùng “AI Core System”. Tránh ẩn dụ khó hiểu với khách B2B. |
| 39 | Trang chủ / Hero – AI-System (mô tả) | Hệ thống AI Core & Agents tối ưu hiệu suất, dự báo bảo trì và tự động hóa báo cáo | AI Core & Agents to optimize performance, predict maintenance, and automate reporting | “Predict maintenance” sai kết hợp từ | = | AI Core and AI Agents that optimize performance, enable predictive maintenance and automate reporting | Thuật ngữ chuẩn trong ngành là “predictive maintenance”. |
| 40 | Trang chủ / Hero – nhãn cảnh 5 | 3 bước CĐS | 3-Step Process | VI dùng viết tắt “CĐS”, người đọc khó hiểu | 3 bước chuyển đổi số | 3-Step Process | Tránh viết tắt nội bộ. |
| 41 | Trang chủ / Hero – cảnh 5 (mô tả) | Kết nối con người, thiết bị và dữ liệu nhà máy về một nguồn duy nhất để dự báo, cảnh báo và tối ưu hiệu suất liên tục. | …to forecast, alert, and continuously optimize performance. | “Alert” dùng như động từ không tân ngữ, đọc gượng | = | Connect people, machines and factory data into a single source of truth for forecasting, early warnings and continuous performance optimization. | Website_Translate: “forecasting, early warnings, and optimization”. |
| 42 | Trang chủ / Hero – bước 03 | Cải tiến & Số hóa | Improvement & Digitization | Thuật ngữ | = | Improvement & Digitalization | Thống nhất “digitalization”. |
| 43 | Trang chủ / Về BKAI (tiêu đề) | Chuẩn hóa trước, số hóa sau | Standardize first, digitalize next | Heading chưa Title Case | = | Standardize First, Digitalize Next | Quy ước viết hoa heading. |
| 44 | Trang chủ / Về BKAI – số liệu | Ngày chẩn đoán tại xưởng | Days of on-site shop-floor diagnosis | Lặp nghĩa (on-site và shop-floor) | = | Days of on-site diagnosis | Gọn, không lặp. |
| 45 | Trang chủ / Về BKAI – số liệu | Phản hồi sự cố sau chuyển giao | Post-handover incident response SLA | “SLA” thêm tính ràng buộc hợp đồng mà bản VI không nói | = | Post-handover incident response time | Không thêm cam kết. Website_Translate: “responding to and resolving technical issues within 12 hours”. |
| 46 | Trang chủ / Về BKAI – số liệu | Năm thành lập, tiền thân là SSB | Founded, formerly SSB | Câu cụt | = | Year founded (formerly SSB) | Rõ nghĩa hơn. |
| 47 | Trang chủ / Hành trình 2019 | Tiền thân là Công ty CP Đào tạo và Tư vấn SSB, tập trung đánh giá, đào tạo và tư vấn cải tiến cho doanh nghiệp vừa và nhỏ. | Founded as SSB Training & Consulting JSC, focusing on… | Tên pháp nhân khác tài liệu thuật ngữ (“&” thay “and”) | = | Formerly SSB Training and Consulting JSC, focusing on operational assessment, training and improvement consulting for SMEs. | Website_Translate: “formerly SSB Training and Consulting JSC”. |
| 48 | Trang chủ / Hành trình 2025 | …với phương châm “Tinh gọn – Trí tuệ – Bứt phá”. | …under the motto “Lean – Intelligent – Breakthrough”. | “Motto” không trang trọng; dấu câu nên theo kiểu Mỹ | = | Expanded into an ecosystem of AI-integrated automation products and services, guided by the philosophy “Lean – Intelligent – Breakthrough.” | Website_Translate: “core philosophy”. Kiểu Mỹ đặt dấu chấm trong ngoặc kép. |
| 49 | Trang chủ / Hành trình 2026 | …cho một đơn vị gia công cơ khí chính xác Nhật Bản. | …for a Japanese precision mechanical machining manufacturer. | “Mechanical machining” lặp nghĩa | = | …for a Japanese precision machining company. | Thuật ngữ ngành: “precision machining”. |
| 50 | Trang chủ / Định hướng phát triển | Định hướng phát triển | Development Direction | Như mục nav | = | Strategic Direction | Đồng bộ với nav. |
| 51 | Trang chủ / Tiêu chuẩn – Đo lường | Đo lường, đánh giá năng suất, chất lượng và hiệu quả vận hành. | Quantifying productivity, quality, and operational effectiveness with real metrics. | EN thêm ý “with real metrics” không có trong VI | = | Measurement and evaluation of productivity, quality and operational performance. | Website_Translate: “Productivity, Quality, and Operational Performance Measurement”. |
| 52 | Trang chủ / Tiêu chuẩn – Bảo mật | Bảo mật và truyền nhận dữ liệu theo yêu cầu của từng doanh nghiệp. | Data protection and secure transmission configured to each enterprise's requirements. | “Enterprise” chưa thống nhất | = | Data security and data communication configured to each business's requirements. | Website_Translate: “Data Security and Communication Standards”. |
| 53 | Trang chủ / Tiêu chuẩn – chú thích (không còn hiển thị) | Ba nhóm tiêu chuẩn chung BKAI áp dụng trong mọi dự án. | Three core standard groups BKAI applies to every engagement. | Key còn trong file dịch nhưng đã gỡ khỏi giao diện | (xóa key) | (xóa key) | Dọn nội dung thừa, tránh dịch nhầm về sau. |
| 54 | Trang chủ / Đội ngũ – Chuyên gia tư vấn | Giàu kinh nghiệm điều hành doanh nghiệp trong nước và FDI. … | Extensive management experience in domestic and foreign-invested enterprises. Our experts conduct… | Câu đầu EN thiếu chủ ngữ | = | Our consultants bring extensive management experience from domestic and foreign-invested enterprises. They conduct current-state assessments, training and process standardization consulting according to a common roadmap, ensuring project quality and the business's ability to sustain improvements. | Câu hoàn chỉnh, đúng nghĩa VI. |
| 55 | Trang chủ / Khách hàng (tiêu đề) | Đồng hành cùng doanh nghiệp | Trusted by Manufacturers | EN thêm khẳng định “trusted” và thu hẹp thành “manufacturers” (logo gồm cả nông trại, năng lượng, thương mại) | = | Partnering with Businesses | Không thêm thông tin marketing. Website_Translate: “has worked alongside … businesses”. |
| 56 | Trang chủ / Nhãn mục (thanh điều hướng mục) | Khách hàng | Clients | Khác tài liệu thuật ngữ | = | Customers | Website_Translate: “Our Customers”. |
| 57 | Trang chủ / Nhãn mục | Giá trị | Values | Mục đã đổi tên thành “Định hướng phát triển” | Định hướng | Direction | Khớp với tiêu đề mục. |
| 58 | Giải pháp / Hero (mô tả) | Đánh giá, đào tạo, số hóa và tự động hóa theo đúng năng lực thực tế của từng doanh nghiệp. | Assessment, training, digitization, and automation aligned with each enterprise's real readiness. | “Real readiness” không đúng nghĩa “năng lực thực tế”; thuật ngữ | = | Assessment, training, digitalization and automation tailored to each business's actual capabilities. | Website_Translate: “tailored to each business's actual capabilities”. |
| 59 | Giải pháp / Bài toán vận hành (mô tả) | Đánh giá hiện trạng vận hành và mức độ sẵn sàng trước khi đầu tư công nghệ. | Assess current operations and readiness before investing in technology. | EN là câu mệnh lệnh, VI là cụm danh từ mô tả | = | Assessing current operations and readiness before investing in technology. | Giữ cùng loại câu với bản VI. |
| 60 | Giải pháp / Hệ sinh thái (alt ảnh) | …nhóm thương mại và tư vấn trang thiết bị công nghiệp | …and industrial equipment consulting | EN bỏ mất “thương mại”; dùng “digitization” | = | BKAI solution ecosystem: operational assessment & process standardization; automation, digitalization & AI integration; industrial equipment supply & consulting | Website_Translate: “Industrial Equipment Supply & Consulting”. |
| 61 | Giải pháp / Hệ sinh thái (tiêu đề) | Giải pháp và dịch vụ | Solutions and Services | Quy ước “&” | = | Solutions & Services | Website_Translate. |
| 62 | Giải pháp / Link IoT | Xem nền tảng BKAI-IoT | Explore BKAI-IoT Platform | Thiếu mạo từ | = | Explore the BKAI-IoT Platform | Ngữ pháp. |
| 63 | Giải pháp / Nhóm 03 (tiêu đề) | Số hóa dữ liệu | Data Digitization | Thuật ngữ | = | Data Digitalization | Website_Translate: “Production & Equipment Data Digitalization”. |
| 64 | Giải pháp / Lộ trình – Bước 01 (tiêu đề) | Chẩn đoán vận hành và đào tạo nền tảng AI | Operational Diagnosis & Foundational AI Training | Khác tài liệu thuật ngữ | = | Operational Diagnosis & AI Fundamentals Training | Website_Translate: “AI Fundamentals Training”. |
| 65 | Giải pháp / Lộ trình – Bước 01 (mô tả) | Khảo sát hiện trạng, xác định điểm nghẽn, dữ liệu còn thiếu và mức độ sẵn sàng của doanh nghiệp. | Survey current operations and identify bottlenecks, data gaps and the business's readiness. | “Survey” sai thuật ngữ | = | Assess current operations to identify bottlenecks, data gaps and the business's readiness. | Website_Translate: “conducts on-site assessments”. |
| 66 | Giải pháp / Lộ trình – Bước 01 (ý 2) | Khảo sát dòng công việc, dữ liệu và thiết bị tại hiện trường. | Survey workflows, data and equipment on site. | Thuật ngữ | = | Assess workflows, data and equipment on site. | Website_Translate. |
| 67 | Giải pháp / Lộ trình – Bước 01 (ý 3) | Xác định chỉ số vận hành ban đầu, điểm nghẽn và mục tiêu cải tiến. | Determine initial operating metrics, bottlenecks and improvement objectives. | “Initial operating metrics” chưa phải thuật ngữ chuẩn | = | Establish operational baselines, identify bottlenecks and define improvement objectives. | Website_Translate dùng “operational baselines”. |
| 68 | Giải pháp / Lộ trình – Bước 01 (ý 4) | Đề xuất phạm vi số hóa theo mức độ ưu tiên. | Propose a digitalization scope by priority. | Diễn đạt gượng | = | Recommend a prioritized digitalization scope. | Tự nhiên hơn; Website_Translate dùng “Recommend”. |
| 69 | Giải pháp / Lộ trình – Bước 02 (ý 1) | Đào tạo và tư vấn chuẩn hóa quy trình vận hành. | Train and consult on operational process standardization. | “Consult on” trong câu mệnh lệnh không tự nhiên | = | Provide training and consulting on operational process standardization. | Website_Translate. |
| 70 | Giải pháp / Lộ trình – Bước 02 (ý 2) | Thống nhất biểu mẫu, dữ liệu và phương thức ghi nhận. | Unify forms, data and recording methods. | Diễn đạt gượng | = | Establish standardized forms, data and recording methods. | Website_Translate. |
| 71 | Giải pháp / Lộ trình – Bước 02 (ý 3) | Lắp đặt thiết bị đo tại các điểm cần theo dõi. | Install measurement devices at points that need monitoring. | Bê cấu trúc câu tiếng Việt | = | Install measurement devices at designated monitoring points. | Website_Translate. |
| 72 | Giải pháp / Lộ trình – Bước 02 (link) | Giải pháp | Solutions | Nhãn link là “Giải pháp” nhưng link dẫn sang trang Công nghệ (/cong-nghe) | Công nghệ (hoặc giữ “Giải pháp” nếu đổi link) | Technology | Nhãn nên khớp với trang đích. Nhãn “Giải pháp” do người dùng đã chốt, nên chỉ ghi nhận để quyết định. |
| 73 | Giải pháp / Lộ trình – Bước 03 (tiêu đề) | Nhân rộng và duy trì hệ thống | System Scaling & Maintenance | Khác tài liệu thuật ngữ | = | System Expansion & Ongoing Management | Website_Translate. |
| 74 | Giải pháp / Lộ trình – Bước 03 (ý 2) | Đào tạo nhân sự nội bộ làm chủ quy trình và công cụ. | Train internal staff to master processes and tools. | “Master” mang nghĩa thành thạo; VI là “làm chủ” (tự vận hành) | = | Train internal teams to independently manage processes and tools. | Website_Translate. |
| 75 | Giải pháp / Giá trị mang lại (tiêu đề) | Giá trị mang lại | Delivered Value | Cách nói chưa tự nhiên | = | Business Benefits | Website_Translate: “Business Benefits”. |
| 76 | Giải pháp / Giá trị – nhãn lớp | Chuẩn hóa quy trình / Hạ tầng số và dữ liệu thông suốt / Hiệu quả từ tự động hóa và AI | Process standardization / Seamless digital & data infrastructure / Efficiency from automation & AI | Nhãn viết thường, khác với tiêu đề cùng nội dung (Title Case) | = | Process Standardization / Seamless Digital & Data Infrastructure / Efficiency from Automation & AI | Quy ước viết hoa. |
| 77 | Giải pháp / Giá trị – Hạ tầng số | …Tự động ghi nhận dữ liệu sản xuất, chất lượng và tiến độ… | …Production, quality and progress data… | “Progress” chưa đúng thuật ngữ cho “tiến độ” sản xuất | = | …Production, quality and schedule data are recorded automatically, reducing data inconsistencies. | Website_Translate: “Production, quality, and schedule data”. |
| 78 | Công nghệ / Hero (mô tả) | Thiết bị, nền tảng IoT và dữ liệu cho quá trình chuẩn hóa, số hóa và AI hóa. | Industrial hardware, IoT platform, and unified data powering standardization, digitization, and AI. | EN thêm “unified”, “powering”; thuật ngữ | = | Equipment, IoT platforms and data for standardization, digitalization and AI integration. | Tương đương nghĩa, không thêm ý. |
| 79 | Công nghệ / Thiết bị công nghiệp (tiêu đề) | Thiết bị công nghiệp | Industrial Devices | Khác tài liệu thuật ngữ | = | Industrial Equipment | Website_Translate. |
| 80 | Công nghệ / Thiết bị công nghiệp (câu dẫn) | Cung cấp và tích hợp thiết bị điều khiển, đo đạc, giám sát và kết nối dữ liệu tại hiện trường. | Supply and integration of control, measurement, monitoring and data connectivity devices on the shop floor. | Cụm danh từ dài, đọc nặng | = | Supplying and integrating control, measurement, monitoring and data connectivity equipment on site. | Website_Translate: “supplies and integrates … on-site”. |
| 81 | Công nghệ / Thiết bị và linh kiện | Thiết bị và linh kiện | Hardware & Components | Khác tài liệu thuật ngữ | = | Equipment & Components | Website_Translate: “System Control Equipment & Components”. |
| 82 | Công nghệ / Thiết bị điều khiển | Thiết bị điều khiển / PLC, HMI, biến tần, cảm biến, cơ cấu chấp hành… | Control Devices / PLCs, HMIs, inverters, sensors, actuators… | “Inverters” dễ hiểu nhầm là inverter điện mặt trời | = | Control Equipment / PLCs, HMIs, variable frequency drives (VFDs), sensors, actuators and on-site data transmission devices. | Siemens và Rockwell gọi biến tần là “drives / VFDs”. |
| 83 | Công nghệ / Thiết bị số hóa BKAI-IoT | Thiết bị số hóa BKAI-IoT | BKAI-IoT Digitization Devices | Thuật ngữ | = | BKAI-IoT Digitalization Devices | Website_Translate: “BKAI-IoT Platform Digitalization Devices”. |
| 84 | Công nghệ / BKAI-IoT (câu dẫn) | Nền tảng số hóa dữ liệu tại hiện trường với chi phí hợp lý. | A cost-effective platform for digitizing shop-floor data. | Thuật ngữ | = | A cost-effective platform for on-site data digitalization. | Thống nhất “digitalization”, “on-site”. |
| 85 | Công nghệ / BKAI-IoT (alt ảnh 2) | Thiết bị công nghiệp và bo mạch BKAI-IoT | Industrial hardware and BKAI-IoT circuit board | Alt trùng alt ảnh 1, không mô tả đúng ảnh hiển thị | Mô tả đúng nội dung ảnh (cần đối chiếu ảnh đang dùng) | Describe the actual image | Alt phải mô tả đúng ảnh để hỗ trợ trình đọc màn hình và SEO. |
| 86 | Công nghệ / Triển khai dự án (tiêu đề) | Triển khai dự án | Project Deployment | Thuật ngữ | = | Project Implementation | Website_Translate: “projects implemented”. |
| 87 | Công nghệ / Triển khai dự án (câu dẫn) | Kết hợp tư vấn cải tiến và giải pháp công nghệ trên nền tảng quy trình đã chuẩn hóa. | Combining improvement consulting and technology solutions on a foundation of standardized processes. | Gần đúng; nên dùng thuật ngữ đầy đủ | = | Combining process improvement consulting with technology solutions built on standardized processes. | Website_Translate: “process improvement consulting”. |
| 88 | Công nghệ / Triển khai – mục 01 | Phương thức triển khai | Deployment Approach | Thuật ngữ | = | Implementation Approach | Thống nhất “implementation”. |
| 89 | Công nghệ / Triển khai – mục 02 | Hạng mục triển khai | Deployment Scope | Dễ lẫn với “Handover Scope”; “hạng mục” là các đầu việc | = | Project Activities | Website_Translate: “Typical Project Activities”. |
| 90 | Công nghệ / Triển khai – mục 02 (mô tả) | Đánh giá, chẩn đoán hiện trạng; đào tạo, tư vấn chuẩn hóa; lắp đặt thiết bị đo, xây dựng dashboard dữ liệu và giải pháp tự động hóa chuyên biệt. | Assessment and diagnosis of current operations; standardization training and consulting; installation of measurement devices, data dashboards and specialized automation solutions. | “Installation of … data dashboards” sai kết hợp (dashboard được xây dựng, không lắp đặt) | = | Assessment and diagnosis of current operations; standardization training and consulting; installation of measurement devices; development of data dashboards and specialized automation solutions. | Giữ đúng cấu trúc ý của bản VI. |
| 91 | Công nghệ / Triển khai – mục 03 (mô tả) | …phương án duy trì sau triển khai. | …a post-deployment maintenance plan. | Thuật ngữ | = | Phased handover covering processes, data, user guides and a post-implementation maintenance plan. | Thống nhất “implementation”. |
| 92 | Hoạt động / Hero (tiêu đề) | Dấu ấn triển khai | Deployment Highlights | Thuật ngữ | = | Project Highlights | Thống nhất “implementation”; “project” rõ nghĩa hơn. |
| 93 | Hoạt động / Nổi bật | Hoạt động nổi bật | Featured Story | Lệch nghĩa (VI là hoạt động) | = | Featured Activity | Tương đương nghĩa. |
| 94 | Hoạt động / Nhãn số ảnh | ảnh | photo | EN không có số nhiều (ví dụ “3 photo”) | = | photo / photos (theo số lượng) | Ngữ pháp; cần xử lý số nhiều trong code. |
| 95 | Liên hệ / Tiêu đề | Đăng ký khảo sát | Book a Site Survey | Thuật ngữ; khác CTA header | = | Request an On-site Assessment | Thống nhất với CTA; Website_Translate. |
| 96 | Liên hệ / Câu dẫn | Đội ngũ BKAI sẽ liên hệ tư vấn và thống nhất lịch khảo sát với Quý doanh nghiệp. | The BKAI team will contact you to consult and agree on a survey schedule with your business. | “Consult” dùng như nội động từ không tự nhiên; “survey” | = | The BKAI team will contact you to discuss your needs and schedule an on-site assessment. | Website_Translate: “contact them to schedule an on-site assessment”. |
| 97 | Liên hệ / Thông báo thành công | Cảm ơn quý khách! BKAI đã nhận được yêu cầu tư vấn… | Thank you! BKAI has received your consultation request… | VI viết thường “quý khách” trong khi nơi khác viết “Quý doanh nghiệp” | Cảm ơn Quý khách. BKAI đã nhận được yêu cầu tư vấn và sẽ liên hệ lại trong thời gian sớm nhất. | Thank you. BKAI has received your consultation request and will contact you shortly. | Thống nhất cách xưng hô; giọng trang trọng. |
| 98 | Liên hệ / Thông báo lỗi | Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline (+84) 777 68 58 79. | Unable to submit your request right now. Please try again or call (+84) 777 68 58 79. | “hotline” viết thường; định dạng số EN | Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi Hotline (+84) 777 68 58 79. | Your request could not be submitted. Please try again or call +84 777 68 58 79. | Thống nhất viết hoa và định dạng số. |
| 99 | Liên hệ / Lỗi – Tên doanh nghiệp | Vui lòng điền tên doanh nghiệp. | Please enter your company or factory name. | EN còn “or factory” theo nhãn cũ | Vui lòng nhập tên doanh nghiệp. | Please enter your company name. | Khớp nhãn mới; thống nhất động từ “nhập” với placeholder. |
| 100 | Liên hệ / Lỗi – Họ và tên | Vui lòng điền họ và tên. | Please enter your full name. | VI dùng “điền”, placeholder dùng “Nhập” | Vui lòng nhập họ và tên. | = | Thống nhất động từ. |
| 101 | Liên hệ / Lỗi – Số điện thoại | Số điện thoại không hợp lệ (yêu cầu số điện thoại Việt Nam gồm 10 chữ số). | Invalid phone number (please enter a valid 10-digit Vietnam phone number). | “Vietnam phone number” sai tính từ | = | Invalid phone number. Please enter a valid 10-digit Vietnamese phone number. | Ngữ pháp (Vietnamese). |
| 102 | Liên hệ / Lỗi – Email | Địa chỉ Email không đúng định dạng. | Please enter a valid email address. | VI viết hoa “Email” giữa câu | Địa chỉ email không đúng định dạng. | = | Chính tả. |
| 103 | Liên hệ / Lỗi – Nội dung cần tư vấn | Vui lòng nhập nội dung mô tả tình trạng. | Please describe your current operational challenge. | Cả hai còn theo nhãn cũ (“tình trạng vận hành”), không khớp nhãn mới “Nội dung cần tư vấn” | Vui lòng nhập nội dung cần tư vấn. | Please enter your consultation request. | Khớp với nhãn đã chốt. |
| 104 | Liên hệ / FAQ (mô tả) | Chưa thấy câu trả lời? Gửi yêu cầu qua biểu mẫu phía trên. | Didn't find your answer? Send us a message using the form above. | Viết tắt; “message” khác “yêu cầu” | = | Can't find your answer? Submit a request using the form above. | Tương đương nghĩa với VI. |
| 105 | Liên hệ / FAQ 1 – Ngành | Gia công cơ khí, in – bao bì, dệt may – da giày, thực phẩm và các ngành sản xuất khác. | Precision mechanical machining, printing & packaging, textiles & footwear, food processing… | EN thêm “Precision”, bỏ “garments” | = | Mechanical processing, printing and packaging, textiles, garments and footwear, food processing and other manufacturing industries. | Website_Translate; không thêm năng lực. |
| 106 | Liên hệ / FAQ 2 – Thời gian | …tùy kết quả khảo sát và nguyện vọng của doanh nghiệp. | …Training, consulting, and full deployment span 3–12 months depending on audit findings and scope. | EN thêm “full deployment”; “audit” khác “khảo sát”; “scope” khác “nguyện vọng” | = | Operational assessment and diagnosis typically take 3–5 days. Training and consulting are carried out over 3–12 months, depending on the assessment findings and each business's requirements. | Website_Translate; tương đương nghĩa. |
| 107 | Liên hệ / FAQ 3 – Bảo mật (câu hỏi) | Dữ liệu được bảo mật như thế nào? | How is enterprise data secured? | Thêm “enterprise” | = | How is data secured? | Tương đương nghĩa. |
| 108 | Liên hệ / FAQ 3 – Bảo mật (trả lời) | BKAI kiểm soát an toàn thông tin bằng phân quyền truy cập, quản lý luồng dữ liệu… | …role-based access control, data-flow governance, and transmission configurations tailored to each enterprise's security policy. | EN thêm chi tiết kỹ thuật (“role-based”, “governance”) không có trong VI | = | BKAI manages information security through access control, data flow management and data communication configurations tailored to each business's security requirements. | Website_Translate; không thêm năng lực. |
| 109 | Liên hệ / FAQ 4 – Mở rộng | Hệ thống có thể mở rộng không? / Hoàn toàn có thể. … | Can the system scale as our factory grows? / Absolutely. … | EN thêm “as our factory grows”; “Absolutely” mang giọng quảng cáo | = | Can the system be expanded? / Yes. BKAI's industrial-grade equipment and in-house platforms allow flexible expansion based on machinery, production lines and management requirements. | Website_Translate: “Yes. … enable flexible system expansion”. |
| 110 | Liên hệ / FAQ 5 – Sau chuyển giao | …cam kết phản hồi và khắc phục sự cố trong vòng 12 giờ. BKAI đồng hành bảo hành hệ thống lâu dài. | …with a committed 12-hour incident response and resolution SLA, backed by long-term system warranty. | “SLA” biến lời cam kết thành điều khoản hợp đồng; thiếu mạo từ | = | BKAI provides direct technical support via the hotline at +84 777 68 58 79 and commits to responding to and resolving incidents within 12 hours, with long-term warranty support for its systems. | Website_Translate; không mở rộng cam kết. |
| 111 | Tin tức / Bài 1 – trích dẫn và mở bài (VI) | BKAI kick-off dự án cải tiến… | — | VI dùng từ tiếng Anh “kick-off” | BKAI khởi động dự án cải tiến… | = | Văn bản tiếng Việt chính thức nên hạn chế từ mượn khi đã có từ tương đương. |
| 112 | Tin tức / Bài 1 – kết bài | …Chuẩn hóa để vận hành tốt hơn, số hóa để nhìn thấy và kiểm soát tốt hơn, AI hóa để tạo ra năng lực mới. | …placing technology where it delivers measurable impact. | EN bỏ câu cuối của VI; thêm “measurable impact” | = | …and placing technology where it creates value. Standardize to operate better, digitalize to see and control better, and integrate AI to build new capabilities. | Đảm bảo tương đương nghĩa, không thêm cam kết. |
| 113 | Tin tức / Bài 2 – mở bài | …triển khai các chương trình tư vấn, đào tạo, định hướng số hóa và AI hóa… | …delivering hands-on consulting, training, and digitization & AI roadmaps… | EN thêm “hands-on”; thuật ngữ | = | …delivering consulting, training and digitalization and AI orientation programs for manufacturing and trading businesses. | Không thêm tính từ quảng cáo. |
| 114 | Tin tức / Bài 3 – ý 3 | Tạo giá trị kép: chuẩn hóa quy trình và nâng cao hiệu quả ứng dụng AI. | Deliver dual value: standardized processes alongside measurable AI productivity. | EN thêm “measurable”, đổi nghĩa | = | Create dual value: standardized processes and more effective use of AI. | Tương đương nghĩa. |
| 115 | Tin tức / Bài 3 – ý 4 | Phát triển nền tảng AI cho Key Person tại từng phòng ban thông qua KPI chuyên biệt và bộ tiêu chí đánh giá. | Equip department Key Persons with tailored AI foundations, KPIs, and evaluation criteria. | Đổi cấu trúc ý (KPI là công cụ, không phải thứ được trang bị) | = | Develop AI capabilities for Key Persons in each department through dedicated KPIs and evaluation criteria. | Tương đương nghĩa. |
| 116 | Tin tức / Bài 4 – ý 2 | Trực tiếp quan sát, trao đổi và kết nối với các doanh nghiệp trong ngành. | Observe live demonstrations and exchange insights directly with industry peers. | EN thêm “live demonstrations” | = | Observe, exchange insights and connect directly with businesses in the industry. | Không thêm thông tin. |
| 117 | Tin tức / Bài 5 – thân bài | …Các hoạt động triển khai bám sát lộ trình: | …following our proven roadmap: | EN thêm “proven” (khẳng định chưa kiểm chứng) | = | …following the roadmap: | Không thêm thông tin marketing. |
| 118 | Tin tức / Bài 5 – kết bài | BKAI tiếp tục đồng hành cùng doanh nghiệp sản xuất Việt Nam trên hành trình nâng cao năng lực và tối ưu vận hành. | BKAI remains committed to accompanying Vietnamese manufacturers on their journey toward operational excellence. | “Operational excellence” là khái niệm khác; “accompanying” dịch từng chữ | = | BKAI continues to partner with Vietnamese manufacturers on their journey to build capabilities and optimize operations. | Tương đương nghĩa, văn phong B2B. |
| 119 | Tin tức / Thuật ngữ chung | số hóa | digitize / digitization (cả 5 bài) | Thuật ngữ | = | digitalize / digitalization | Thống nhất toàn site. |

## C. Cần BKAI xác nhận trước khi sửa

- Số liệu “>99.8%” (hero AI-Vision): không có trên bkaitech.vn và trong tài liệu thuật ngữ.
- Tên doanh nghiệp của logo đang để alt “Logo đối tác”.
- CTA chính dùng một tên thống nhất cho header, nav và trang Liên hệ (đề xuất: “Request an Assessment”).
- Nhãn link “Giải pháp” ở Lộ trình bước 02 đang dẫn sang trang Công nghệ.
- “TƯ VẤN 24/7” và “12 giờ”: khớp bkaitech.vn, giữ nguyên, nhưng bản EN không nên gọi là SLA.
- Thêm SEO metadata EN cần sửa code ở các route (thêm head theo ngôn ngữ).

## D. Phạm vi chưa kiểm tra được

- Không mở được các site tham chiếu (Bosch, Siemens, Rockwell, FPT) trong phiên này. Phần văn phong dựa trên thuật ngữ ngành phổ biến của các hãng này.
- Nội dung ảnh (chữ nằm trong hình) chưa được audit.
- Thông báo mặc định của trình duyệt (validation HTML5) không thuộc nội dung site.
