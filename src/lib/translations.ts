export type Locale = "vi" | "en";

export const TRANSLATIONS = {
  vi: {
    common: {
      home: "Trang chủ",
      bookSurvey: "Đăng ký khảo sát",
      viewSolutions: "Xem giải pháp",
      readMore: "Đọc bài viết",
      backToTop: "Lên đầu trang",
      openMenu: "Mở menu",
      scrollDown: "Cuộn xuống",
      scrollNextAct: "Cuộn xuống cảnh tiếp theo",
      playVideo: "Phát video nền",
      pauseVideo: "Tạm dừng video nền",
      addressShort: "Trần Thánh Tông, P. Tân Sơn, TP.HCM",
      addressFull: "38/8 Trần Thánh Tông, P. Tân Sơn, TP.HCM",
      companyFull: "Công ty Cổ phần Giải pháp Công nghệ BKAI",
      notFoundTitle: "Không tìm thấy trang",
      notFoundDesc: "Trang bạn đang tìm không tồn tại hoặc đã được di chuyển.",
      goHome: "Về trang chủ",
      errorTitle: "Không thể tải trang",
      errorDesc: "Đã có lỗi xảy ra. Bạn có thể thử lại hoặc quay về trang chủ.",
      tryAgain: "Thử lại",
      switchLangLabel: "Chuyển ngôn ngữ sang tiếng Anh",
    },
    nav: {
      about: "Về BKAI",
      aboutOverview: "Tổng quan",
      aboutJourney: "Hành trình phát triển",
      aboutValues: "Giá trị định hướng",
      aboutTeam: "Đội ngũ",
      solutions: "Giải pháp",
      solutionsProblems: "Bài toán vận hành",
      solutionsEcosystem: "Hệ sinh thái giải pháp",
      solutionsRoadmap: "Lộ trình triển khai",
      tech: "Công nghệ",
      techDevices: "Thiết bị công nghiệp",
      techIot: "Nền tảng BKAI-IoT",
      techDeploy: "Ứng dụng tại nhà máy",
      activities: "Hoạt động",
      contact: "Liên hệ",
      contactSurvey: "Đăng ký khảo sát",
      contactFaq: "Câu hỏi thường gặp",
    },
    footer: {
      aboutTitle: "Về BKAI",
      intro: "Giới thiệu",
      activities: "Hoạt động",
      faq: "Câu hỏi thường gặp",
      solutionsTitle: "Giải pháp",
      ecosystem: "Hệ sinh thái giải pháp",
      tech: "Công nghệ",
      contact: "Liên hệ",
    },
    homeSections: {
      overview: "Tổng quan",
      about: "Về BKAI",
      stats: "Số liệu",
      journey: "Hành trình",
      values: "Giá trị",
      standards: "Tiêu chuẩn",
      team: "Đội ngũ",
      clients: "Khách hàng",
      ariaLabel: "Điều hướng các mục trên trang",
    },
    hero: {
      acts: [
        { code: "01", label: "Tổng quan" },
        { code: "02", label: "AI-Vision" },
        { code: "03", label: "Thiết bị & IoT" },
        { code: "04", label: "AI-System" },
        { code: "05", label: "3 bước CĐS" },
      ],
      act0Line1: "Xây dựng nền tảng",
      act0Line2: "vận hành thông minh",
      act0Desc:
        "BKAI làm giải pháp công nghệ riêng trên nền quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất gom dữ liệu rời rạc và gỡ điểm nghẽn vận hành.",
      pillarSteps: [
        {
          code: "01",
          line1: "AI-VISION",
          line2: "Quality Check",
          subtitle: "Thị giác máy tính & Kiểm soát chất lượng",
          desc: "Kiểm tra ngoại quan, đếm & phân loại sản phẩm tự động chính xác >99.8%",
        },
        {
          code: "02",
          line1: "NỀN TẢNG THIẾT BỊ & IOT",
          line2: "TỰ ĐỘNG HÓA",
          subtitle: "",
          desc: "Cung cấp thiết bị cảm biến, PLC, IoT & Thiết kế máy tự động theo nhu cầu",
        },
        {
          code: "03",
          line1: "HỆ THỐNG AI-SYSTEM",
          line2: "& AI AGENTS",
          subtitle: "Bộ não suy luận đa điểm",
          desc: "Hệ thống AI Core & Agents tối ưu hiệu suất, dự báo bảo trì và tự động hóa báo cáo",
        },
      ],
      act2Eyebrow: "Lộ trình 3 bước",
      act2Line1: "QUY TRÌNH",
      act2Line2: "CHUYỂN ĐỔI SỐ",
      act2Desc:
        "Kết nối con người, thiết bị và dữ liệu nhà máy về một nguồn duy nhất để dự báo, cảnh báo và tối ưu hiệu suất liên tục.",
      act2Steps: [
        { code: "01", title: "ĐÁNH GIÁ", desc: "Chẩn đoán quy trình" },
        { code: "02", title: "ĐÀO TẠO", desc: "Nâng cao năng lực" },
        { code: "03", title: "TƯ VẤN", desc: "Cải tiến & Số hóa" },
      ],
      exploreBkai: "Khám phá BKAI ↓",
      chapterAria: "Các phân cảnh giới thiệu",
    },
    about: {
      eyebrow: "VỀ BKAI",
      title1: "Chuẩn hóa trước,",
      title2: "số hóa sau",
      lead: "BKAI bắt đầu từ quy trình thực tế tại nhà máy, rồi mới đưa công nghệ vào.",
      desc: "BKAI đánh giá, chẩn đoán hoạt động, đào tạo và tư vấn cải tiến để doanh nghiệp vận hành hiệu quả hơn, đồng thời phát triển công nghệ chuyển đổi số dành riêng cho sản xuất.",
      cta: "Xem hoạt động",
      trainingAlt: "Buổi đào tạo, tư vấn tại nhà máy",
      stats: [
        { n: "2019", l: "Năm thành lập, tiền thân là SSB", count: false },
        { n: "3–5", l: "Ngày chẩn đoán tại xưởng", count: false },
        { n: "12h", l: "Phản hồi sự cố sau chuyển giao", count: true },
      ],
      journeyEyebrow: "CỘT MỐC",
      journeyTitle1: "Hành trình ",
      journeyTitle2: "phát triển",
      milestones: [
        {
          year: "2019",
          title: "Thành lập",
          desc: "Tiền thân là Công ty CP Đào tạo và Tư vấn SSB, tập trung đánh giá, đào tạo và tư vấn cải tiến cho doanh nghiệp vừa và nhỏ.",
        },
        {
          year: "2025",
          title: "Tái cấu trúc",
          desc: "Mở rộng hệ sinh thái sản phẩm và dịch vụ tự động hóa tích hợp AI, với phương châm “Tinh gọn – Trí tuệ – Bứt phá”.",
        },
        {
          year: "2026",
          title: "Doanh nghiệp FDI Nhật Bản",
          desc: "Triển khai module đầu tiên của chương trình chuyển đổi số định hướng ứng dụng AI cho một đơn vị gia công cơ khí chính xác Nhật Bản.",
        },
      ],
      valuesEyebrow: "VỀ BKAI",
      valuesTitle1: "Giá trị ",
      valuesTitle2: "định hướng",
      visionLabel: "Tầm nhìn",
      visionDesc:
        "Phát triển nền tảng chuyển đổi số toàn diện, chuyên biệt cho doanh nghiệp sản xuất.",
      missionLabel: "Sứ mệnh",
      missionDesc:
        "Nâng cao năng lực quản trị và sản xuất cho doanh nghiệp vừa và nhỏ tại Việt Nam.",
      coreLabel: "Giá trị cốt lõi",
      core1: "Tinh gọn – Trí tuệ – ",
      core2: "Bứt phá",
      standardsEyebrow: "CAM KẾT",
      standardsTitle: "Tiêu chuẩn tuân thủ",
      standardsAside: "Ba nhóm tiêu chuẩn chung BKAI áp dụng trong mọi dự án.",
      standards: [
        {
          t: "An toàn thiết bị",
          d: "An toàn điện và an toàn thiết bị khi lắp đặt, vận hành.",
        },
        {
          t: "Bảo mật dữ liệu",
          d: "Bảo mật và truyền nhận dữ liệu theo yêu cầu của từng doanh nghiệp.",
        },
        {
          t: "Đo lường vận hành",
          d: "Đo lường, đánh giá năng suất, chất lượng và hiệu quả vận hành.",
        },
      ],
      teamEyebrow: "ĐỘI NGŨ",
      teamTitle1: "Đội ngũ ",
      teamTitle2: "chuyên gia",
      teamLead: "Kết hợp chuyên môn vận hành và năng lực công nghệ.",
      teamAlt: "Đội ngũ BKAI",
      teamGroups: [
        {
          t: "Chuyên gia tư vấn",
          d: "Nhiều năm điều hành tại doanh nghiệp trong nước và FDI. Đánh giá, đào tạo và tư vấn theo một lộ trình chung để giữ chất lượng đồng đều giữa các dự án, rồi chuyển giao cách duy trì cải tiến cho đội nội bộ.",
        },
        {
          t: "Kỹ sư công nghệ",
          d: "Phối hợp với chuyên gia tư vấn để phát triển giải pháp công nghệ riêng cho từng khách hàng: thiết kế máy, tự động hóa, kết nối dữ liệu và tích hợp AI trên nền quy trình đã chuẩn hóa.",
        },
      ],
      clientsTitle1: "Đồng hành cùng ",
      clientsTitle2: "doanh nghiệp",
    },
    solutions: {
      heroCrumb: "Giải pháp",
      heroEyebrow: "GIẢI PHÁP",
      heroTitle: "Giải pháp cho nhà máy",
      heroDesc:
        "Đánh giá, đào tạo, số hóa và tự động hóa theo đúng năng lực thực tế của từng doanh nghiệp.",
      problemsTitle: "Bài toán vận hành",
      problemsDesc: "Trước khi đầu tư thêm công nghệ, doanh nghiệp cần biết mình đang ở đâu.",
      problems: [
        {
          t: "Hiệu quả chưa đo được",
          d: "Phần mềm, thiết bị, AI dùng rời rạc từng bộ phận, không có số liệu trước – sau. Chi phí tăng mà chưa chứng minh được hiệu quả.",
        },
        {
          t: "Quy trình chưa sẵn sàng",
          d: "Quy trình còn dựa vào kinh nghiệm và thao tác tay, mỗi phòng hiểu một kiểu. Số hóa lúc này chỉ làm sự lộn xộn nhanh và tốn kém hơn.",
        },
        {
          t: "Thiếu nền móng dữ liệu",
          d: "AI cần dữ liệu sạch, hạ tầng kết nối và quy trình chuẩn. Thực tế dữ liệu vẫn nằm trên giấy, Excel và máy chưa kết nối.",
        },
        {
          t: "AI chưa kết nối với nhau",
          d: "Mỗi phòng một công cụ AI, dữ liệu và chi phí trùng lặp. Báo cáo vẫn ghép tay, lãnh đạo thiếu một nguồn số liệu chung.",
        },
      ],
      ecosystemEyebrow: "HỆ SINH THÁI",
      ecosystemTitle: "Bốn nhóm giải pháp",
      ecosystemDesc:
        "Bốn nhóm giải pháp dùng chung nền quy trình và dữ liệu, có thể triển khai riêng lẻ hoặc kết hợp với nhau.",
      ecosystemImgAlt:
        "Hệ sinh thái giải pháp BKAI: nhóm đánh giá – chuẩn hóa quy trình vận hành; nhóm tự động hóa – số hóa – AI hóa; nhóm thương mại và tư vấn trang thiết bị công nghiệp",
      viewIotPlatform: "Xem nền tảng BKAI-IoT",
      groups: [
        {
          n: "01",
          t: "Chuẩn hóa quy trình",
          d: "Khảo sát tại xưởng để mô tả đúng dòng công việc, xác định điểm nghẽn và chuẩn hóa quy trình theo năng lực thật. Cải tiến theo PDCA – SDCA gắn với Chất lượng – Chi phí – Tiến độ (QCD), để quy trình mới khả thi và duy trì được sau khi BKAI rời đi.",
        },
        {
          n: "02",
          t: "Đào tạo đội ngũ",
          d: "Số hóa quy trình chưa chuẩn chỉ làm sai sót lan nhanh hơn, và hệ thống tốt sẽ bị bỏ không nếu đội ngũ thiếu kỹ năng. BKAI giữ nguyên tắc quy trình đi trước, công cụ theo sau, rồi đào tạo để doanh nghiệp tự làm chủ.",
        },
        {
          n: "03",
          t: "Số hóa dữ liệu",
          d: "Nền tảng dữ liệu cùng phần cứng IoT chi phí hợp lý ghi nhận ngay tại hiện trường và đưa về một nguồn. Lãnh đạo nắm tình hình gần như tức thời, giảm nhập liệu trùng lặp, phát hiện thất thoát sớm và quyết định dựa trên số thật.",
        },
        {
          n: "04",
          t: "Tích hợp AI",
          d: "AI chỉ tạo giá trị khi nằm trong hệ thống có dữ liệu vận hành. BKAI tích hợp AI trên quy trình, hạ tầng và dữ liệu đã chuẩn hóa thành một hệ sinh thái vận hành thống nhất, giúp doanh nghiệp giữ lợi thế cạnh tranh.",
        },
      ],
      roadmapTitle: "Lộ trình triển khai",
      roadmapDesc:
        "Ba giai đoạn: chẩn đoán hiện trạng, chuẩn hóa kết hợp số hóa, rồi nhân rộng và duy trì.",
      steps: [
        {
          n: "BƯỚC 01",
          nLabel: "Bước 01",
          t: "Chẩn đoán và đào tạo AI nền tảng",
          d: "Xác định điểm nghẽn, dữ liệu còn thiếu và mức sẵn sàng của doanh nghiệp.",
          items: [
            "Phỏng vấn lãnh đạo và các phòng ban",
            "Khảo sát công việc, dữ liệu, thiết bị tại xưởng",
            "Xác định baseline, điểm nghẽn, mục tiêu",
            "Đề xuất phạm vi số hóa theo mức ưu tiên",
            "Đào tạo ứng dụng AI cơ bản cho nhân sự đa phòng ban",
          ],
          note: "",
        },
        {
          n: "BƯỚC 02",
          nLabel: "Bước 02",
          t: "Chuẩn hóa và số hóa",
          d: "Lắp thiết bị đo, số hóa công đoạn ưu tiên.",
          items: [
            "Đào tạo và tư vấn chuẩn hóa quy trình sản xuất",
            "Thống nhất biểu mẫu và cách ghi nhận dữ liệu",
            "Lắp thiết bị đo tại các điểm cần theo dõi",
            "Triển khai dashboard theo dõi vận hành",
            "AI trợ lý riêng cho từng phòng ban, dựa trên quy trình chuẩn và dữ liệu đã số hóa",
          ],
          note: "Có thể tham khảo các công nghệ BKAI tự phát triển, đã triển khai và đóng gói.",
        },
        {
          n: "BƯỚC 03",
          nLabel: "Bước 03",
          t: "Nhân rộng và duy trì",
          d: "Chuyển giao quy trình, dữ liệu, công cụ để doanh nghiệp tự duy trì cải tiến.",
          items: [
            "Chuẩn hóa tài liệu và hướng dẫn sử dụng",
            "Đào tạo nhân sự nội bộ làm chủ hệ thống",
            "Đánh giá định kỳ, cập nhật điểm nghẽn, mở rộng sang công đoạn phù hợp",
          ],
          note: "",
        },
      ],
      valuesTitle: "Giá trị mang lại",
      valuesDesc:
        "Chuẩn hóa quy trình đi cùng tích hợp công nghệ giúp gỡ điểm nghẽn và kiểm soát tài nguyên chặt chẽ hơn.",
      values: [
        {
          layer: "Chuẩn hóa quy trình",
          t: "Chuẩn hóa đi trước",
          d: "Rà soát luồng việc, rõ trách nhiệm và chuẩn đầu ra từng công đoạn, để phần mềm theo đúng cách xưởng vận hành.",
        },
        {
          layer: "Hạ tầng số và dữ liệu thông suốt",
          t: "Dữ liệu thông suốt",
          d: "Thiết bị, cảm biến IoT, hệ điều khiển và phần mềm nghiệp vụ nối về một nền tảng. Số liệu sản xuất, chất lượng, tiến độ được ghi tự động, không còn báo cáo tay lệch nhau.",
        },
        {
          layer: "Tự động hóa và AI tạo giá trị đo đếm được",
          t: "AI tạo giá trị đo được",
          d: "Cảnh báo sớm sự cố, tối ưu kế hoạch sản xuất, kiểm soát chất lượng bằng thị giác máy, giảm thời gian chờ và lãng phí. Hiệu quả đo bằng chỉ số thật, không theo cảm nhận.",
        },
      ],
    },
    tech: {
      heroCrumb: "Công nghệ",
      heroEyebrow: "CÔNG NGHỆ",
      heroTitle: "Công nghệ và thiết bị",
      heroDesc: "Thiết bị, nền tảng IoT và dữ liệu cho quá trình chuẩn hóa, số hóa và AI hóa.",
      devicesTitle: "Thiết bị công nghiệp",
      devicesLead:
        "Thiết bị điều khiển, đo đạc, truyền nhận dữ liệu và hiển thị tại hiện trường để số hóa những công đoạn cần theo dõi.",
      devicesSubTitle: "Thiết bị và linh kiện",
      devicesSubDesc:
        "Hai nhóm: thiết bị điều khiển, đo đạc, giám sát tại hiện trường và thiết bị số hóa BKAI-IoT, chọn theo bài toán vận hành thực tế.",
      devicesImgAlt: "Bo mạch IoT do BKAI phát triển",
      deviceRows: [
        [
          "Thiết bị điều khiển",
          "PLC, HMI, biến tần, cảm biến đo đạc, cơ cấu chấp hành và thiết bị truyền nhận dữ liệu hiện trường.",
        ],
        [
          "Nguyên tắc triển khai",
          "Chỉ đề xuất thiết bị khi đã rõ điểm đo, mục tiêu quản lý dữ liệu và phương án vận hành sau chuyển giao.",
        ],
      ] as [string, string][],
      iotTitle: "Nền tảng BKAI-IoT",
      iotDesc:
        "Bộ gateway, bo mạch IoT chuyên dụng và nền tảng thu thập, đồng bộ dữ liệu đa kênh, phục vụ giám sát và quản trị tập trung theo thời gian thực.",
      iotPoints: [
        {
          text: "Gateway và bo mạch IoT do BKAI phát triển",
          alt: "Thiết bị công nghiệp và bo mạch BKAI-IoT",
        },
        {
          text: "Thu thập, đồng bộ dữ liệu từ nhiều kênh",
          alt: "Thiết bị công nghiệp và bo mạch BKAI-IoT",
        },
        {
          text: "Giám sát và quản trị tập trung theo thời gian thực",
          alt: "Dữ liệu SCADA, MES quy về hệ thống AI Core",
        },
      ],
      deployTitle: "Ứng dụng tại nhà máy",
      deployLead:
        "Kết hợp tư vấn cải tiến với giải pháp công nghệ, để công cụ luôn chạy trên quy trình đã chuẩn hóa.",
      deploySubTitle: "Hình thức triển khai",
      deploySubDesc: "Cách BKAI đưa thiết bị và nền tảng vào vận hành thực tế.",
      deployImgAlt: "Nền tảng tự động hóa và AI của BKAI",
      deployRows: [
        [
          "Gói giải pháp",
          "Trọn gói từ chẩn đoán, đào tạo, số hóa dữ liệu đến tự động hóa công đoạn.",
        ],
        [
          "Tích hợp tại hiện trường",
          "Lắp thiết bị đo, bảng giám sát tại nhà máy và chuyển giao vận hành.",
        ],
        [
          "Hạng mục kỹ thuật",
          "Chẩn đoán, đào tạo – tư vấn chuẩn hóa, lắp thiết bị đo, dashboard dữ liệu và tự động hóa chuyên biệt khi cần.",
        ],
        [
          "Phạm vi chuyển giao",
          "Bàn giao theo giai đoạn: quy trình, dữ liệu, hướng dẫn sử dụng và phương án duy trì.",
        ],
      ] as [string, string][],
    },
    activities: {
      heroCrumb: "Hoạt động",
      heroEyebrow: "HOẠT ĐỘNG",
      heroTitle: "Dấu ấn triển khai",
      heroDesc:
        "Dự án, tư vấn, đào tạo và tin tức từ các hoạt động của BKAI cùng doanh nghiệp sản xuất.",
      featuredEyebrow: "NỔI BẬT",
      featuredTitle: "Hoạt động nổi bật",
      listTitle: "Tin tức & Hoạt động",
      publishedDate: "Ngày đăng:",
      photoLabel: "ảnh",
      viewOnFacebook: "Xem bài gốc trên Facebook",
      backToActivities: "Quay lại Hoạt động",
      relatedTitle: "Bài viết liên quan",
    },
    contact: {
      crumb: "Liên hệ",
      title: "Đăng ký khảo sát",
      desc: "Để lại thông tin, kỹ sư BKAI sẽ liên hệ để hẹn lịch khảo sát trực tiếp tại nhà máy.",
      support247: "TƯ VẤN 24/7",
      formTitle: "Thông tin yêu cầu",
      formDesc:
        "Mô tả ngắn điểm nghẽn bạn đang gặp để kỹ sư chuẩn bị trước buổi khảo sát.",
      submit: "Gửi yêu cầu",
      sending: "Đang gửi…",
      success:
        "Cảm ơn quý khách! BKAI đã nhận được yêu cầu tư vấn và sẽ liên hệ lại trong thời gian sớm nhất.",
      error:
        "Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline (+84) 777 68 58 79.",
      fields: {
        name: {
          label: "Họ và tên",
          ph: "Ví dụ: Nguyễn Văn A",
          err: "Vui lòng điền họ và tên.",
        },
        company: {
          label: "Doanh nghiệp / Nhà máy",
          ph: "Ví dụ: Nhà máy Cơ khí BKAI",
          err: "Vui lòng điền tên doanh nghiệp.",
        },
        phone: {
          label: "Số điện thoại",
          ph: "Ví dụ: 0987654321",
          err: "Số điện thoại không hợp lệ (yêu cầu số điện thoại Việt Nam gồm 10 chữ số).",
        },
        email: {
          label: "Email doanh nghiệp",
          ph: "Ví dụ: contact@bkaitech.vn",
          err: "Địa chỉ Email không đúng định dạng.",
        },
        note: {
          label: "Tình trạng vận hành cần chẩn đoán",
          ph: "Ví dụ: Dữ liệu sản xuất ghi tay chưa tập trung, lỗi dừng máy chưa rõ nguyên nhân...",
          err: "Vui lòng nhập nội dung mô tả tình trạng.",
        },
      },
      faqEyebrow: "HỎI ĐÁP",
      faqTitle: "Câu hỏi thường gặp",
      faqDesc: "Chưa thấy câu trả lời? Gửi yêu cầu qua biểu mẫu phía trên.",
      faq: [
        [
          "BKAI hỗ trợ những ngành nào?",
          "Gia công cơ khí, in – bao bì, dệt may – da giày, thực phẩm và các ngành sản xuất khác.",
        ],
        [
          "Thời gian triển khai bao lâu?",
          "Đánh giá, chẩn đoán hiện trạng mất khoảng 3–5 ngày. Đào tạo, tư vấn triển khai trong 3–12 tháng, tùy kết quả khảo sát và nguyện vọng của doanh nghiệp.",
        ],
        [
          "Dữ liệu được bảo mật như thế nào?",
          "BKAI kiểm soát an toàn thông tin bằng phân quyền truy cập, quản lý luồng dữ liệu và cấu hình truyền nhận dữ liệu theo yêu cầu bảo mật của từng doanh nghiệp.",
        ],
        [
          "Hệ thống có thể mở rộng không?",
          "Hoàn toàn có thể. Thiết bị chuẩn công nghiệp và nền tảng do BKAI tự phát triển cho phép mở rộng linh hoạt theo quy mô máy móc, dây chuyền và nhu cầu quản trị.",
        ],
        [
          "BKAI hỗ trợ thế nào sau chuyển giao?",
          "Hỗ trợ kỹ thuật trực tiếp qua hotline (+84) 777 68 58 79, cam kết phản hồi và khắc phục sự cố trong vòng 12 giờ. BKAI đồng hành bảo hành hệ thống lâu dài.",
        ],
      ] as [string, string][],
    },
  },
  en: {
    common: {
      home: "Home",
      bookSurvey: "Book Site Survey",
      viewSolutions: "Explore Solutions",
      readMore: "Read Article",
      backToTop: "Back to top",
      openMenu: "Open menu",
      scrollDown: "Scroll down",
      scrollNextAct: "Scroll to next scene",
      playVideo: "Play background video",
      pauseVideo: "Pause background video",
      addressShort: "Tran Thanh Tong, Tan Son Ward, HCMC",
      addressFull: "38/8 Tran Thanh Tong, Tan Son Ward, Ho Chi Minh City",
      companyFull: "BKAI Technology Solutions Joint Stock Company",
      notFoundTitle: "Page not found",
      notFoundDesc: "The page you're looking for doesn't exist or has been moved.",
      goHome: "Go home",
      errorTitle: "This page didn't load",
      errorDesc: "Something went wrong on our end. You can try refreshing or head back home.",
      tryAgain: "Try again",
      switchLangLabel: "Switch language to Vietnamese",
    },
    nav: {
      about: "About BKAI",
      aboutOverview: "Overview",
      aboutJourney: "Our Journey",
      aboutValues: "Guiding Values",
      aboutTeam: "Our Team",
      solutions: "Solutions",
      solutionsProblems: "Operational Challenges",
      solutionsEcosystem: "Solution Ecosystem",
      solutionsRoadmap: "Implementation Roadmap",
      tech: "Technology",
      techDevices: "Industrial Devices",
      techIot: "BKAI-IoT Platform",
      techDeploy: "Factory Applications",
      activities: "Activities",
      contact: "Contact",
      contactSurvey: "Book Site Survey",
      contactFaq: "FAQ",
    },
    footer: {
      aboutTitle: "About BKAI",
      intro: "Overview",
      activities: "Activities",
      faq: "FAQ",
      solutionsTitle: "Solutions",
      ecosystem: "Solution Ecosystem",
      tech: "Technology",
      contact: "Contact",
    },
    homeSections: {
      overview: "Overview",
      about: "About BKAI",
      stats: "Key Figures",
      journey: "Journey",
      values: "Values",
      standards: "Standards",
      team: "Team",
      clients: "Clients",
      ariaLabel: "Page section navigation",
    },
    hero: {
      acts: [
        { code: "01", label: "Overview" },
        { code: "02", label: "AI-Vision" },
        { code: "03", label: "Hardware & IoT" },
        { code: "04", label: "AI-System" },
        { code: "05", label: "3-Step Process" },
      ],
      act0Line1: "Building Smart",
      act0Line2: "Operations Platforms",
      act0Desc:
        "BKAI develops tailored technology solutions on top of standardized processes, helping manufacturers unify fragmented data and eliminate operational bottlenecks.",
      pillarSteps: [
        {
          code: "01",
          line1: "AI-VISION",
          line2: "Quality Check",
          subtitle: "Computer Vision & Quality Control",
          desc: "Automated visual inspection, counting & product sorting with >99.8% accuracy",
        },
        {
          code: "02",
          line1: "HARDWARE & IOT",
          line2: "AUTOMATION PLATFORM",
          subtitle: "",
          desc: "Industrial sensors, PLC, IoT hardware & custom automated machine design",
        },
        {
          code: "03",
          line1: "AI-SYSTEM",
          line2: "& AI AGENTS",
          subtitle: "Multi-Point Reasoning Brain",
          desc: "AI Core & Agents to optimize performance, predict maintenance, and automate reporting",
        },
      ],
      act2Eyebrow: "3-Step Process",
      act2Line1: "DIGITAL",
      act2Line2: "TRANSFORMATION",
      act2Desc:
        "Connect people, machines, and factory data into a single source of truth to forecast, alert, and continuously optimize performance.",
      act2Steps: [
        { code: "01", title: "ASSESSMENT", desc: "Process Diagnosis" },
        { code: "02", title: "TRAINING", desc: "Capability Building" },
        { code: "03", title: "CONSULTING", desc: "Improvement & Digitization" },
      ],
      exploreBkai: "Explore BKAI ↓",
      chapterAria: "Hero story chapters",
    },
    about: {
      eyebrow: "ABOUT BKAI",
      title1: "Standardize first,",
      title2: "digitize next",
      lead: "BKAI starts from real workflows on the factory floor before introducing technology.",
      desc: "BKAI evaluates and diagnoses operations, trains teams, and consults on process improvement so enterprises run more efficiently—while building digital transformation technologies tailored specifically for manufacturing.",
      cta: "View activities",
      trainingAlt: "On-site factory training and consulting session",
      stats: [
        { n: "2019", l: "Founded, formerly SSB", count: false },
        { n: "3–5", l: "Days of on-site shop-floor diagnosis", count: false },
        { n: "12h", l: "Post-handover incident response SLA", count: true },
      ],
      journeyEyebrow: "MILESTONES",
      journeyTitle1: "Our ",
      journeyTitle2: "Journey",
      milestones: [
        {
          year: "2019",
          title: "Foundation",
          desc: "Founded as SSB Training & Consulting JSC, focusing on operational assessment, training, and improvement consulting for SMEs.",
        },
        {
          year: "2025",
          title: "Restructuring",
          desc: "Expanded into an AI-integrated automation product and service ecosystem under the motto “Lean – Intelligent – Breakthrough”.",
        },
        {
          year: "2026",
          title: "Japanese FDI Enterprise",
          desc: "Deployed the first module of an AI-oriented digital transformation program for a Japanese precision mechanical machining manufacturer.",
        },
      ],
      valuesEyebrow: "ABOUT BKAI",
      valuesTitle1: "Guiding ",
      valuesTitle2: "Values",
      visionLabel: "Vision",
      visionDesc:
        "Build a comprehensive digital transformation platform tailored specifically for manufacturing enterprises.",
      missionLabel: "Mission",
      missionDesc:
        "Elevate management and production capabilities for small and medium-sized enterprises in Vietnam.",
      coreLabel: "Core Values",
      core1: "Lean – Intelligent – ",
      core2: "Breakthrough",
      standardsEyebrow: "COMMITMENT",
      standardsTitle: "Compliance Standards",
      standardsAside: "Three core standard groups BKAI applies to every engagement.",
      standards: [
        {
          t: "Equipment Safety",
          d: "Electrical and industrial equipment safety throughout installation and operation.",
        },
        {
          t: "Data Security",
          d: "Data protection and secure transmission configured to each enterprise's requirements.",
        },
        {
          t: "Operational Measurement",
          d: "Quantifying productivity, quality, and operational effectiveness with real metrics.",
        },
      ],
      teamEyebrow: "OUR TEAM",
      teamTitle1: "Expert ",
      teamTitle2: "Team",
      teamLead: "Combining operational leadership with deep engineering capability.",
      teamAlt: "BKAI Team",
      teamGroups: [
        {
          t: "Operations Consultants",
          d: "Years of executive experience across domestic and FDI manufacturers. We assess, train, and advise along a consistent methodology, then transfer continuous improvement practices to your internal team.",
        },
        {
          t: "Technology Engineers",
          d: "Work hand-in-hand with consultants to build bespoke technology for each client: machine design, automation, data connectivity, and AI integration on standardized processes.",
        },
      ],
      clientsTitle1: "Trusted by ",
      clientsTitle2: "Manufacturers",
    },
    solutions: {
      heroCrumb: "Solutions",
      heroEyebrow: "SOLUTIONS",
      heroTitle: "Factory Solutions",
      heroDesc:
        "Assessment, training, digitization, and automation aligned with each enterprise's real readiness.",
      problemsTitle: "Operational Challenges",
      problemsDesc: "Before investing in more technology, manufacturers need clarity on where they stand.",
      problems: [
        {
          t: "Unmeasurable ROI",
          d: "Software, hardware, and AI tools are adopted in silos without before-and-after baselines. Costs rise while tangible impact remains unproven.",
        },
        {
          t: "Unready Processes",
          d: "Workflows still rely on personal habits and manual steps, interpreted differently by each department. Digitizing too early only makes chaos faster and costlier.",
        },
        {
          t: "Missing Data Foundation",
          d: "AI requires clean data, connected infrastructure, and standard processes. In reality, data remains trapped on paper, spreadsheets, and offline machines.",
        },
        {
          t: "Disconnected AI Tools",
          d: "Every department runs a separate AI tool with duplicated data and costs. Reports are still compiled manually, leaving leadership without a single source of truth.",
        },
      ],
      ecosystemEyebrow: "ECOSYSTEM",
      ecosystemTitle: "Four Solution Pillars",
      ecosystemDesc:
        "Four solution groups built on a shared process and data foundation—deployable independently or together.",
      ecosystemImgAlt:
        "BKAI solution ecosystem: operational assessment & process standardization, automation – digitization – AI integration, and industrial equipment consulting",
      viewIotPlatform: "Explore BKAI-IoT Platform",
      groups: [
        {
          n: "01",
          t: "Process Standardization",
          d: "On-site shop-floor audits to map real workflows, pinpoint bottlenecks, and standardize processes to actual capacity. PDCA – SDCA improvement tied to Quality, Cost, and Delivery (QCD) so new standards stick long after handover.",
        },
        {
          n: "02",
          t: "Team Training",
          d: "Digitizing broken workflows only spreads errors faster, and great systems sit idle without skilled operators. BKAI puts process before tools, then trains your team to own the system.",
        },
        {
          n: "03",
          t: "Data Digitization",
          d: "A unified data platform paired with cost-effective IoT hardware captures shop-floor data at the source. Leaders gain near real-time visibility, cut duplicate entry, spot losses early, and decide on real numbers.",
        },
        {
          n: "04",
          t: "AI Integration",
          d: "AI only creates value inside a system backed by operational data. BKAI integrates AI across standardized processes, infrastructure, and data into one cohesive operating ecosystem.",
        },
      ],
      roadmapTitle: "Implementation Roadmap",
      roadmapDesc:
        "Three phases: diagnose current state, standardize & digitize, then scale and sustain.",
      steps: [
        {
          n: "STEP 01",
          nLabel: "Step 01",
          t: "Diagnosis & Foundational AI Training",
          d: "Identify bottlenecks, data gaps, and organizational readiness.",
          items: [
            "Interview leadership and department heads",
            "Audit workflows, data, and equipment on the shop floor",
            "Establish baselines, bottlenecks, and measurable targets",
            "Recommend prioritized digitization scope",
            "Deliver practical foundational AI training across departments",
          ],
          note: "",
        },
        {
          n: "STEP 02",
          nLabel: "Step 02",
          t: "Standardization & Digitization",
          d: "Install measurement devices and digitize priority production stages.",
          items: [
            "Train and consult on production process standardization",
            "Unify forms and shop-floor data recording rules",
            "Install measurement hardware at critical monitoring points",
            "Deploy real-time operational monitoring dashboards",
            "Build department-specific AI assistants grounded in standardized processes and digitized data",
          ],
          note: "Leverages field-proven, packaged technologies developed in-house by BKAI.",
        },
        {
          n: "STEP 03",
          nLabel: "Step 03",
          t: "Scale & Sustain",
          d: "Hand over processes, data, and tools so your team continuously improves independently.",
          items: [
            "Standardize SOPs and user documentation",
            "Train internal staff to own and operate the system",
            "Conduct periodic reviews, resolve new bottlenecks, and expand to additional stages",
          ],
          note: "",
        },
      ],
      valuesTitle: "Delivered Value",
      valuesDesc:
        "Combining process standardization with targeted technology removes bottlenecks and tightens resource control.",
      values: [
        {
          layer: "Process standardization",
          t: "Standardization First",
          d: "Clarify workflows, ownership, and output standards at every stage so software mirrors how the factory actually runs.",
        },
        {
          layer: "Seamless digital & data infrastructure",
          t: "Unified Data Flow",
          d: "Machines, IoT sensors, controllers, and business software connect to one platform. Production, quality, and schedule metrics record automatically with no conflicting manual reports.",
        },
        {
          layer: "Automation & AI with measurable ROI",
          t: "Measurable AI Impact",
          d: "Early anomaly alerts, optimized production schedules, machine-vision quality control, and reduced downtime and waste—measured in hard KPIs, not guesswork.",
        },
      ],
    },
    tech: {
      heroCrumb: "Technology",
      heroEyebrow: "TECHNOLOGY",
      heroTitle: "Technology & Equipment",
      heroDesc:
        "Industrial hardware, IoT platform, and unified data powering standardization, digitization, and AI.",
      devicesTitle: "Industrial Devices",
      devicesLead:
        "Control, measurement, telemetry, and shop-floor display hardware to digitize critical production stages.",
      devicesSubTitle: "Hardware & Components",
      devicesSubDesc:
        "Two groups: industrial control, sensing, and shop-floor monitoring hardware alongside BKAI-IoT digitization devices, selected for real operational needs.",
      devicesImgAlt: "IoT circuit board developed by BKAI",
      deviceRows: [
        [
          "Control & Field Hardware",
          "PLCs, HMIs, inverters, precision sensors, actuators, and shop-floor data transmission units.",
        ],
        [
          "Deployment Principle",
          "Hardware is only recommended once measurement points, data goals, and post-handover operations are clearly defined.",
        ],
      ] as [string, string][],
      iotTitle: "BKAI-IoT Platform",
      iotDesc:
        "Purpose-built gateways, custom IoT boards, and a multi-channel data acquisition and synchronization platform for centralized real-time monitoring.",
      iotPoints: [
        {
          text: "Gateways and IoT boards engineered in-house by BKAI",
          alt: "Industrial hardware and BKAI-IoT circuit board",
        },
        {
          text: "Multi-channel data collection and synchronization",
          alt: "Industrial hardware and BKAI-IoT circuit board",
        },
        {
          text: "Centralized real-time monitoring and governance",
          alt: "SCADA and MES data unified into AI Core",
        },
      ],
      deployTitle: "Factory Applications",
      deployLead:
        "Pairing process improvement consulting with technology so every tool runs on a standardized workflow.",
      deploySubTitle: "Deployment Model",
      deploySubDesc: "How BKAI brings hardware and platforms into live factory operations.",
      deployImgAlt: "BKAI automation and AI platform",
      deployRows: [
        [
          "Turnkey Packages",
          "End-to-end delivery from diagnosis, training, and data digitization to stage-level automation.",
        ],
        [
          "On-site Integration",
          "Install measurement hardware and live monitoring boards on the factory floor with full operational handover.",
        ],
        [
          "Technical Scope",
          "Operational diagnosis, standardization training & consulting, sensor installation, live dashboards, and bespoke automation.",
        ],
        [
          "Handover Scope",
          "Phased transfer of processes, data, user manuals, and long-term maintenance plans.",
        ],
      ] as [string, string][],
    },
    activities: {
      heroCrumb: "Activities",
      heroEyebrow: "ACTIVITIES",
      heroTitle: "Deployment Highlights",
      heroDesc:
        "Projects, consulting engagements, training workshops, and news from BKAI's work with manufacturers.",
      featuredEyebrow: "FEATURED",
      featuredTitle: "Featured Story",
      listTitle: "News & Activities",
      publishedDate: "Published:",
      photoLabel: "photo",
      viewOnFacebook: "View original post on Facebook",
      backToActivities: "Back to Activities",
      relatedTitle: "Related Articles",
    },
    contact: {
      crumb: "Contact",
      title: "Book a Site Survey",
      desc: "Leave your details and a BKAI engineer will reach out to schedule an on-site factory survey.",
      support247: "24/7 CONSULTATION",
      formTitle: "Request Details",
      formDesc:
        "Briefly describe your current operational bottlenecks so our engineers can prepare ahead of the visit.",
      submit: "Submit Request",
      sending: "Sending…",
      success:
        "Thank you! BKAI has received your consultation request and will get back to you shortly.",
      error:
        "Unable to submit your request right now. Please try again or call (+84) 777 68 58 79.",
      fields: {
        name: {
          label: "Full Name",
          ph: "e.g., Nguyen Van A",
          err: "Please enter your full name.",
        },
        company: {
          label: "Company / Factory",
          ph: "e.g., BKAI Precision Factory",
          err: "Please enter your company or factory name.",
        },
        phone: {
          label: "Phone Number",
          ph: "e.g., 0987654321",
          err: "Invalid phone number (please enter a valid 10-digit Vietnam phone number).",
        },
        email: {
          label: "Business Email",
          ph: "e.g., contact@bkaitech.vn",
          err: "Please enter a valid email address.",
        },
        note: {
          label: "Operational Status to Diagnose",
          ph: "e.g., Production data is recorded manually on paper, unplanned machine downtime lacks root-cause tracking...",
          err: "Please describe your current operational challenge.",
        },
      },
      faqEyebrow: "FAQ",
      faqTitle: "Frequently Asked Questions",
      faqDesc: "Didn't find your answer? Send us a message using the form above.",
      faq: [
        [
          "Which industries does BKAI support?",
          "Precision mechanical machining, printing & packaging, textiles & footwear, food processing, and other manufacturing sectors.",
        ],
        [
          "How long does implementation take?",
          "On-site assessment and diagnosis typically take 3–5 days. Training, consulting, and full deployment span 3–12 months depending on audit findings and scope.",
        ],
        [
          "How is enterprise data secured?",
          "BKAI enforces information security through role-based access control, data-flow governance, and transmission configurations tailored to each enterprise's security policy.",
        ],
        [
          "Can the system scale as our factory grows?",
          "Absolutely. Industrial-grade hardware and BKAI's in-house platform scale flexibly with additional machines, production lines, and management needs.",
        ],
        [
          "What support does BKAI provide after handover?",
          "Direct technical support via hotline (+84) 777 68 58 79 with a committed 12-hour incident response and resolution SLA, backed by long-term system warranty.",
        ],
      ] as [string, string][],
    },
  },
} as const;

export type Messages = (typeof TRANSLATIONS)[Locale];
