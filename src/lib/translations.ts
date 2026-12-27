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
      exploreMore: "Khám phá thêm",
      scrollNextAct: "Cuộn xuống cảnh tiếp theo",
      playVideo: "Phát video nền",
      pauseVideo: "Tạm dừng video nền",
      addressShort: "Trần Thánh Tông, P. Tân Sơn, TP.HCM",
      addressFull: "38/8 Trần Thánh Tông, P. Tân Sơn, TP.HCM",
      companyFull: "Công ty Cổ phần Giải pháp Công nghệ BKAI",
      notFoundTitle: "Không Tìm Thấy Trang",
      notFoundDesc: "Trang bạn đang tìm không tồn tại hoặc đã được di chuyển.",
      goHome: "Về trang chủ",
      errorTitle: "Không Thể Tải Trang",
      errorDesc: "Đã có lỗi xảy ra. Bạn có thể thử lại hoặc quay về trang chủ.",
      tryAgain: "Thử lại",
      switchLangLabel: "Chuyển ngôn ngữ sang tiếng Anh",
    },
    nav: {
      about: "Về BKAI",
      aboutOverview: "Tổng Quan",
      aboutJourney: "Hành Trình Phát Triển",
      aboutValues: "Định Hướng Phát Triển",
      aboutTeam: "Đội Ngũ",
      solutions: "Giải Pháp",
      solutionsProblems: "Bài Toán Vận Hành",
      solutionsEcosystem: "Hệ Sinh Thái Giải Pháp",
      solutionsRoadmap: "Lộ Trình Triển Khai",
      tech: "Sản Phẩm Công Nghệ",
      techDevices: "Thiết Bị Công Nghiệp",
      techIot: "Nền Tảng BKAI-IoT",
      techDeploy: "Thiết Kế Hệ Thống Theo Yêu Cầu",
      activities: "Hoạt Động",
      contact: "Liên Hệ",
      contactSurvey: "Đăng Ký Khảo Sát",
      contactFaq: "Câu Hỏi Thường Gặp",
    },
    footer: {
      aboutTitle: "Về BKAI",
      intro: "Giới thiệu",
      activities: "Hoạt động",
      faq: "Câu hỏi thường gặp",
      solutionsTitle: "Giải Pháp",
      ecosystem: "Hệ sinh thái giải pháp",
      tech: "Sản phẩm công nghệ",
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
        "BKAI phát triển giải pháp công nghệ chuyên biệt trên nền tảng quy trình chuẩn hóa, giúp doanh nghiệp kết nối dữ liệu, tháo gỡ điểm nghẽn và nâng cao hiệu quả vận hành.",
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
      title1: "Chuẩn Hóa Trước,",
      title2: "Số Hóa Sau",
      lead: "Kết hợp tư vấn cải tiến và giải pháp công nghệ.",
      desc: "BKAI cung cấp các giải pháp toàn diện từ đánh giá, chẩn đoán hoạt động đến đào tạo và tư vấn cải tiến, đồng thời phát triển các giải pháp công nghệ và chuyển đổi số nhằm tối ưu hiệu quả vận hành của doanh nghiệp.",
      cta: "Xem hoạt động",
      trainingAlt: "Buổi đào tạo, tư vấn tại nhà máy",
      stats: [
        { n: "2019", l: "Năm thành lập, tiền thân là SSB", count: false },
        { n: "3–5", l: "Ngày chẩn đoán tại xưởng", count: false },
        { n: "12h", l: "Phản hồi sự cố sau chuyển giao", count: true },
      ],
      journeyEyebrow: "CỘT MỐC",
      journeyTitle1: "Hành Trình ",
      journeyTitle2: "Phát Triển",
      milestones: [
        {
          year: "2019",
          title: "Thành Lập",
          desc: "Công ty Cổ phần Đào tạo và Tư vấn SSB, tiền thân của BKAI, được thành lập với sứ mệnh nâng cao năng lực quản trị và sản xuất cho các doanh nghiệp vừa và nhỏ tại Việt Nam.",
        },
        {
          year: "2025",
          title: "Tái Cấu Trúc",
          desc: "Mở rộng hệ sinh thái sản phẩm và dịch vụ tự động hóa tích hợp AI, hướng đến nền tảng chuyển đổi số toàn diện cho doanh nghiệp.",
        },
        {
          year: "2026",
          title: "Doanh Nghiệp FDI Nhật Bản",
          desc: "Triển khai module đầu tiên của chương trình chuyển đổi số định hướng ứng dụng AI cho một đơn vị gia công cơ khí chính xác Nhật Bản.",
        },
      ],
      valuesEyebrow: "VỀ BKAI",
      valuesTitle1: "Định Hướng ",
      valuesTitle2: "Phát Triển",
      visionLabel: "Tầm nhìn",
      visionDesc:
        "Phát triển nền tảng chuyển đổi số toàn diện với các giải pháp công nghệ chuyên biệt cho doanh nghiệp.",
      missionLabel: "Sứ mệnh",
      missionDesc:
        "Nâng cao năng lực quản trị và sản xuất cho doanh nghiệp vừa và nhỏ tại Việt Nam.",
      coreLabel: "Phương châm hoạt động",
      core1: "Tinh gọn – Trí tuệ – ",
      core2: "Bứt phá",
      standardsEyebrow: "CAM KẾT",
      standardsTitle: "Tiêu Chuẩn Tuân Thủ",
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
      teamTitle1: "Đội Ngũ ",
      teamTitle2: "Chuyên Gia",
      teamLead: "Kết hợp kinh nghiệm quản trị và năng lực công nghệ.",
      teamAlt: "Đội ngũ BKAI",
      teamGroups: [
        {
          t: "Chuyên gia tư vấn",
          d: "Giàu kinh nghiệm điều hành doanh nghiệp trong nước và FDI. Triển khai đánh giá hiện trạng, đào tạo và tư vấn chuẩn hóa quy trình theo lộ trình thống nhất, đảm bảo chất lượng dự án và khả năng duy trì cải tiến của doanh nghiệp.",
        },
        {
          t: "Kỹ sư công nghệ",
          d: "Phối hợp cùng chuyên gia tư vấn phát triển giải pháp chuyên biệt cho từng khách hàng, từ thiết kế máy, tự động hóa đến kết nối dữ liệu và tích hợp AI trên nền tảng quy trình, hạ tầng và dữ liệu đã được chuẩn hóa.",
        },
      ],
      clientsTitle1: "Đồng Hành Cùng ",
      clientsTitle2: "Doanh Nghiệp",
    },
    solutions: {
      heroCrumb: "Giải pháp",
      heroEyebrow: "GIẢI PHÁP",
      heroTitle: "Giải Pháp Cho Nhà Máy",
      heroDesc:
        "Đánh giá, đào tạo, số hóa và tự động hóa theo đúng năng lực thực tế của từng doanh nghiệp.",
      problemsTitle: "Bài Toán Vận Hành",
      problemsDesc: "Đánh giá hiện trạng vận hành và mức độ sẵn sàng trước khi đầu tư công nghệ.",
      problems: [
        {
          t: "Hiệu quả đầu tư chưa rõ ràng",
          d: "Phần mềm, thiết bị và AI được sử dụng rời rạc, thiếu số liệu đo lường trước và sau triển khai. Chi phí tăng nhưng hiệu quả chưa được chứng minh.",
        },
        {
          t: "Quy trình chưa sẵn sàng",
          d: "Quy trình phụ thuộc vào kinh nghiệm cá nhân, thao tác thủ công và thiếu thống nhất giữa các phòng ban, làm gia tăng rủi ro khi số hóa.",
        },
        {
          t: "Hạn chế về dữ liệu và hạ tầng",
          d: "Dữ liệu còn phân tán, thiết bị thiếu kết nối và quy trình chưa được chuẩn hóa, gây khó khăn cho việc tích hợp công nghệ và AI.",
        },
        {
          t: "Ứng dụng AI thiếu liên kết",
          d: "Các công cụ AI hoạt động riêng lẻ, gây trùng lặp dữ liệu và chi phí. Báo cáo còn thủ công, thiếu nguồn dữ liệu thống nhất để ra quyết định.",
        },
      ],
      ecosystemEyebrow: "HỆ SINH THÁI",
      ecosystemTitle: "Giải Pháp Và Dịch Vụ",
      ecosystemDesc:
        "Từ tư vấn cải tiến và chuẩn hóa quy trình đến số hóa, tự động hóa, tích hợp AI và cung cấp trang thiết bị công nghiệp.",
      ecosystemImgAlt:
        "Hệ sinh thái giải pháp BKAI: nhóm đánh giá – chuẩn hóa quy trình vận hành; nhóm tự động hóa – số hóa – AI hóa; nhóm thương mại và tư vấn trang thiết bị công nghiệp",
      viewIotPlatform: "Xem nền tảng BKAI-IoT",
      ecosystemGraphic: {
        title: "Hệ Sinh Thái Giải Pháp BKAI",
        groups: [
          {
            t: "Đánh giá & chuẩn hóa",
            alt: "Chuyên gia BKAI khảo sát quy trình cùng đội ngũ doanh nghiệp tại nhà máy",
            items: [
              "Chẩn đoán hiện trạng",
              "Đào tạo đội ngũ",
              "Cải tiến quy trình & đáp ứng audit",
            ],
          },
          {
            t: "Tự động hóa – Số hóa – AI hóa",
            alt: "Kỹ thuật viên BKAI vận hành hệ thống tự động hóa tại xưởng",
            items: [
              "Số hóa dữ liệu sản xuất và thiết bị",
              "Thiết kế máy, mạch điều khiển & IoT",
              "AI kiểm tra ngoại quan & chẩn đoán hư hỏng",
            ],
          },
          {
            t: "Thiết bị công nghiệp",
            alt: "Tủ thiết bị BKAI với bộ điều khiển, gateway IoT và khối nguồn",
            items: [
              "Máy tính công nghiệp & phần cứng AI",
              "Cảm biến & thiết bị mạng",
              "Thiết bị IoT",
            ],
          },
        ],
        coreTitle: "Hệ Thống AI Trung Tâm",
        inputsLabel: "Đầu vào",
        outputsLabel: "Đầu ra",
        inputs: ["Dữ liệu SCADA", "Dữ liệu MES", "Dữ liệu IoT"],
        outputs: ["Trợ lý sản xuất", "Trợ lý nhân sự", "Trợ lý báo cáo"],
        outputsMore: "Các trợ lý AI khác theo nhu cầu",
      },
      groups: [
        {
          n: "01",
          t: "Chuẩn hóa và cải tiến quy trình",
          d: "Khảo sát hiện trạng, xác định dòng công việc và điểm nghẽn để chuẩn hóa quy trình theo năng lực thực tế của doanh nghiệp. Áp dụng PDCA – SDCA gắn với mục tiêu Chất lượng – Chi phí – Tiến độ (QCD), đảm bảo tính khả thi và duy trì cải tiến.",
        },
        {
          n: "02",
          t: "Đào tạo đội ngũ",
          d: "Ưu tiên chuẩn hóa quy trình và đào tạo kỹ năng trước khi số hóa, theo nguyên tắc “Quy trình chuẩn đi trước – Công cụ, công nghệ theo sau”. Đào tạo và chuyển giao giúp doanh nghiệp tự làm chủ hệ thống.",
        },
        {
          n: "03",
          t: "Số hóa dữ liệu",
          d: "Triển khai nền tảng dữ liệu và phần cứng IoT với chi phí hợp lý, giúp ghi nhận dữ liệu tại hiện trường, quản lý tập trung và theo dõi vận hành gần như tức thời. Giảm nhập liệu trùng lặp, phát hiện sớm thất thoát và hỗ trợ ra quyết định.",
        },
        {
          n: "04",
          t: "Tích hợp AI",
          d: "Ứng dụng AI vào dự báo, cảnh báo và tối ưu vận hành trên nền tảng quy trình, hạ tầng và dữ liệu đã chuẩn hóa. Kết nối các ứng dụng thành hệ sinh thái vận hành thống nhất, giúp doanh nghiệp duy trì lợi thế cạnh tranh.",
        },
      ],
      roadmapTitle: "Lộ Trình Triển Khai",
      roadmapDesc:
        "Triển khai theo từng giai đoạn, phù hợp với hiện trạng và nhu cầu của doanh nghiệp.",
      steps: [
        {
          n: "BƯỚC 01",
          nLabel: "Bước 01",
          t: "Chẩn đoán vận hành và đào tạo AI",
          d: "Đánh giá hiện trạng và mức độ sẵn sàng số hóa của doanh nghiệp.",
          items: [
            "Phỏng vấn ban lãnh đạo và các phòng ban liên quan.",
            "Khảo sát quy trình, dữ liệu và thiết bị tại hiện trường.",
            "Xác định chỉ số vận hành ban đầu, điểm nghẽn và mục tiêu cải tiến.",
            "Đề xuất phạm vi số hóa theo mức độ ưu tiên.",
            "Đào tạo ứng dụng AI cơ bản cho nhân sự các phòng ban.",
          ],
          note: "",
        },
        {
          n: "BƯỚC 02",
          nLabel: "Bước 02",
          t: "Đào tạo, tư vấn và số hóa",
          d: "Chuẩn hóa quy trình và số hóa các công đoạn có chọn lọc.",
          items: [
            "Đào tạo và tư vấn chuẩn hóa quy trình vận hành.",
            "Thống nhất biểu mẫu, dữ liệu và cách ghi nhận.",
            "Lắp đặt thiết bị đo tại các điểm cần theo dõi.",
            "Triển khai dashboard và công cụ giám sát dữ liệu vận hành.",
            "Xây dựng trợ lý AI cho từng phòng ban dựa trên quy trình chuẩn và dữ liệu đã số hóa.",
          ],
          note: "",
        },
        {
          n: "BƯỚC 03",
          nLabel: "Bước 03",
          t: "Nhân rộng và duy trì hệ thống",
          d: "Chuyển giao quy trình, dữ liệu và công cụ để doanh nghiệp tự vận hành và tiếp tục cải tiến.",
          items: [
            "Chuẩn hóa tài liệu vận hành và hướng dẫn sử dụng hệ thống.",
            "Đào tạo nhân sự nội bộ làm chủ quy trình và công cụ.",
            "Đánh giá định kỳ, rà soát điểm nghẽn và mở rộng sang các công đoạn phù hợp.",
          ],
          note: "",
        },
      ],
      valuesTitle: "Giá Trị Mang Lại",
      valuesDesc:
        "Tháo gỡ điểm nghẽn, kiểm soát tài nguyên và nâng cao hiệu quả vận hành.",
      values: [
        {
          layer: "Quy trình vận hành chuẩn hóa",
          t: "Quy trình vận hành chuẩn hóa",
          d: "Xác định rõ luồng công việc, trách nhiệm và tiêu chuẩn đầu ra, tạo nền tảng triển khai công nghệ phù hợp với thực tế doanh nghiệp.",
        },
        {
          layer: "Hạ tầng số và dữ liệu đồng bộ",
          t: "Hạ tầng số và dữ liệu đồng bộ",
          d: "Kết nối thiết bị, cảm biến IoT và phần mềm nghiệp vụ trên một nền tảng dữ liệu tập trung. Tự động ghi nhận dữ liệu theo thời gian thực, giảm báo cáo thủ công và sai lệch thông tin.",
        },
        {
          layer: "Nâng cao hiệu quả vận hành",
          t: "Nâng cao hiệu quả vận hành",
          d: "Ứng dụng tự động hóa và AI để cảnh báo sớm sự cố, tối ưu kế hoạch sản xuất, kiểm soát chất lượng bằng thị giác máy và giảm lãng phí. Kết quả được đo lường bằng các chỉ số vận hành cụ thể.",
        },
      ],
    },
    tech: {
      heroCrumb: "Sản phẩm công nghệ",
      heroEyebrow: "SẢN PHẨM CÔNG NGHỆ",
      heroTitle: "Sản Phẩm Công Nghệ",
      heroDesc: "Thiết bị, nền tảng IoT và dữ liệu cho quá trình chuẩn hóa, số hóa và AI hóa",
      devicesTitle: "Thiết Bị Công Nghiệp",
      devicesLead:
        "Cung cấp và tích hợp thiết bị điều khiển, đo lường, giám sát và kết nối dữ liệu tại hiện trường",
      devicesSubTitle: "Danh Mục Thiết Bị",
      devicesSubDesc: "",
      devicesPrincipleLabel: "Nguyên tắc triển khai",
      devicesPrinciple:
        "Gói giải pháp được đề xuất dựa trên điểm đo, mục tiêu quản lý dữ liệu và phương án vận hành sau chuyển giao.",
      devicesImgAlt: "Bo mạch IoT do BKAI phát triển",
      deviceRows: [
        [
          "Thiết bị điều khiển",
          "PLC, HMI, biến tần, cảm biến, cơ cấu chấp hành và thiết bị truyền nhận dữ liệu.",
        ],
        [
          "Thiết bị số hóa BKAI-IoT",
          "Phần cứng của nền tảng BKAI-IoT, lắp đặt tại hiện trường để thu thập và kết nối dữ liệu.",
        ],
      ] as [string, string][],
      iotTitle: "BKAI-IoT",
      iotDesc:
        "Nền tảng số hóa dữ liệu tại hiện trường với chi phí hợp lý",
      iotPoints: [
        {
          text: "Gateway và bo mạch IoT chuyên dụng",
          alt: "Thiết bị công nghiệp và bo mạch BKAI-IoT",
        },
        {
          text: "Thu thập và đồng bộ dữ liệu đa kênh",
          alt: "Thiết bị công nghiệp và bo mạch BKAI-IoT",
        },
        {
          text: "Giám sát và quản trị tập trung theo thời gian thực",
          alt: "Dữ liệu SCADA, MES quy về hệ thống AI Core",
        },
      ],
      deployTitle: "Thiết Kế Hệ Thống Theo Yêu Cầu",
      deployLead:
        "BKAI thiết kế và tích hợp hệ thống tự động hóa, máy móc và thiết bị phù hợp với nhu cầu vận hành thực tế của từng doanh nghiệp",
      deployImgAlts: [
        "Nhân sự BKAI trao đổi với doanh nghiệp bên màn hình hiển thị tại nhà máy",
        "Bên trong tủ thiết bị của BKAI: bộ thu thập dữ liệu, nguồn, cầu dao và cầu đấu dây",
        "Nhân sự BKAI thao tác trên tủ điều khiển gắn tại máy trong xưởng",
      ],
      deployVideoCaption: "Máy cắt sợi cà rốt gợn sóng",
      deployVideoPlay: "Phát video",
      deployVideoPause: "Tạm dừng",
      deployRows: [
        [
          "Phương án kỹ thuật",
          "Xây dựng giải pháp phù hợp với hiện trạng và mục tiêu vận hành của từng doanh nghiệp.",
        ],
        [
          "Hạng mục triển khai",
          [
            "Thiết kế hệ thống tự động hóa",
            "Thiết kế máy móc và thiết bị theo yêu cầu",
            "Tích hợp thiết bị đo lường, điều khiển và giám sát dữ liệu",
            "Xây dựng dashboard vận hành",
          ],
        ],
        [
          "Chuyển giao hệ thống",
          "Bàn giao theo từng giai đoạn, bao gồm quy trình, dữ liệu, hướng dẫn sử dụng và phương án duy trì hệ thống.",
        ],
      ] as [string, string | string[]][],
    },
    activities: {
      heroCrumb: "Hoạt động",
      heroEyebrow: "HOẠT ĐỘNG",
      heroTitle: "Dấu Ấn Triển Khai",
      heroDesc:
        "Dự án, tư vấn, đào tạo và tin tức từ các hoạt động của BKAI cùng doanh nghiệp sản xuất.",
      featuredEyebrow: "NỔI BẬT",
      featuredTitle: "Hoạt Động Nổi Bật",
      listTitle: "Tin Tức & Hoạt Động",
      publishedDate: "Ngày đăng:",
      readingTime: "Thời gian đọc: {n} phút",
      photoLabel: "ảnh",
      viewOnFacebook: "Xem bài gốc trên Facebook",
      backToActivities: "Quay lại Hoạt động",
      relatedTitle: "Bài Viết Liên Quan",
    },
    contact: {
      crumb: "Liên hệ",
      title: "Đăng Ký Khảo Sát",
      desc: "Đăng ký khảo sát và nhận tư vấn miễn phí về giải pháp phù hợp với nhu cầu vận hành.",
      support247: "TƯ VẤN 24/7",
      formTitle: "Thông Tin Đăng Ký",
      formDesc:
        "Vui lòng cung cấp thông tin liên hệ và nhu cầu hỗ trợ.",
      submit: "Gửi yêu cầu",
      sending: "Đang gửi…",
      success:
        "Cảm ơn quý khách! BKAI đã nhận được yêu cầu tư vấn và sẽ liên hệ lại trong thời gian sớm nhất.",
      error:
        "Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline (+84) 777 68 58 79.",
      fields: {
        name: {
          label: "Họ và tên",
          ph: "Nhập họ và tên",
          err: "Vui lòng điền họ và tên.",
        },
        company: {
          label: "Tên doanh nghiệp",
          ph: "Nhập tên doanh nghiệp",
          err: "Vui lòng điền tên doanh nghiệp.",
        },
        phone: {
          label: "Số điện thoại",
          ph: "Nhập số điện thoại",
          err: "Số điện thoại không hợp lệ (yêu cầu số điện thoại Việt Nam gồm 10 chữ số).",
        },
        email: {
          label: "Email doanh nghiệp",
          ph: "Nhập địa chỉ email",
          err: "Địa chỉ Email không đúng định dạng.",
        },
        note: {
          label: "Nội dung cần tư vấn",
          ph: "Mô tả nhu cầu hoặc vấn đề doanh nghiệp cần hỗ trợ.",
          err: "Vui lòng nhập nội dung mô tả tình trạng.",
        },
      },
      faqEyebrow: "HỎI ĐÁP",
      faqTitle: "Câu Hỏi Thường Gặp",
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
      bookSurvey: "Request an Assessment",
      viewSolutions: "Explore Solutions",
      readMore: "Read Article",
      backToTop: "Back to top",
      openMenu: "Open menu",
      scrollDown: "Scroll down",
      exploreMore: "Explore more",
      scrollNextAct: "Scroll to next scene",
      playVideo: "Play background video",
      pauseVideo: "Pause background video",
      addressShort: "Tran Thanh Tong, Tan Son Ward, HCMC",
      addressFull: "38/8 Tran Thanh Tong Street, Tan Son Ward, Ho Chi Minh City, Vietnam",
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
      aboutJourney: "Development Milestones",
      aboutValues: "Vision, Mission & Philosophy",
      aboutTeam: "Expert Team",
      solutions: "Solutions",
      solutionsProblems: "Operational Challenges",
      solutionsEcosystem: "Solution Ecosystem",
      solutionsRoadmap: "Our Approach",
      tech: "Technology Products",
      techDevices: "Industrial Equipment",
      techIot: "BKAI-IoT Platform",
      techDeploy: "Custom System Design",
      activities: "Activities",
      contact: "Contact",
      contactSurvey: "Request an Assessment",
      contactFaq: "FAQ",
    },
    footer: {
      aboutTitle: "About BKAI",
      intro: "Overview",
      activities: "Activities",
      faq: "FAQ",
      solutionsTitle: "Solutions",
      ecosystem: "Solution Ecosystem",
      tech: "Technology Products",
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
      act0Line1: "Building the Foundation",
      act0Line2: "for Smart Operations",
      act0Desc:
        "BKAI develops tailored technology solutions built on standardized processes to help businesses integrate data, address operational bottlenecks and improve efficiency.",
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
      title1: "Standardize First.",
      title2: "Digitalize Next.",
      lead: "Combining process improvement consulting with technology solutions.",
      desc: "BKAI provides comprehensive solutions ranging from operational assessment and diagnosis to training and continuous improvement consulting. In addition, BKAI develops technology and digital transformation solutions to optimize operational efficiency.",
      cta: "Explore Activities",
      trainingAlt: "On-site factory training and consulting session",
      stats: [
        { n: "2019", l: "Founded, formerly SSB", count: false },
        { n: "3–5", l: "Days of on-site shop-floor diagnosis", count: false },
        { n: "12h", l: "Post-handover incident response SLA", count: true },
      ],
      journeyEyebrow: "MILESTONES",
      journeyTitle1: "Development ",
      journeyTitle2: "Milestones",
      milestones: [
        {
          year: "2019",
          title: "Founded",
          desc: "SSB Training and Consulting JSC, the predecessor of BKAI, was established with a mission to enhance the management and manufacturing capabilities of small and medium-sized enterprises (SMEs) in Vietnam.",
        },
        {
          year: "2025",
          title: "Restructuring",
          desc: "BKAI expanded its ecosystem of AI-integrated automation products and services, aiming to provide businesses with a comprehensive foundation for digital transformation.",
        },
        {
          year: "2026",
          title: "Japanese FDI Enterprise",
          desc: "BKAI implemented the first module of a digital transformation program focused on AI integration for a Japanese precision machining company.",
        },
      ],
      valuesEyebrow: "ABOUT BKAI",
      valuesTitle1: "Vision, Mission ",
      valuesTitle2: "& Philosophy",
      visionLabel: "Vision",
      visionDesc:
        "To develop a comprehensive digital transformation platform with specialized technology solutions for businesses.",
      missionLabel: "Mission",
      missionDesc:
        "To enhance the management and manufacturing capabilities of small and medium-sized enterprises (SMEs) in Vietnam.",
      coreLabel: "Philosophy",
      core1: "Lean – Intelligent – ",
      core2: "Breakthrough",
      standardsEyebrow: "COMMITMENT",
      standardsTitle: "Standards & Compliance",
      standardsAside: "Three core standard groups BKAI applies to every engagement.",
      standards: [
        {
          t: "Electrical & Equipment Safety",
          d: "Electrical and equipment safety throughout installation and operation.",
        },
        {
          t: "Data Security",
          d: "Data protection and secure data communication in accordance with each business's security requirements.",
        },
        {
          t: "Performance Measurement",
          d: "Measurement and evaluation of productivity, quality and operational performance.",
        },
      ],
      teamEyebrow: "TEAM",
      teamTitle1: "Expert ",
      teamTitle2: "Team",
      teamLead: "Combining management expertise with engineering capabilities.",
      teamAlt: "BKAI Team",
      teamGroups: [
        {
          t: "Consultants",
          d: "Extensive management experience in domestic and foreign-invested enterprises. Operational assessments, training and process standardization consulting follow a common roadmap to ensure project quality and help businesses sustain improvements.",
        },
        {
          t: "Engineers",
          d: "Engineers collaborate with consulting experts to develop specialized technology solutions for each customer, covering machine design, automation, data connectivity and AI integration, built on standardized processes, infrastructure and data.",
        },
      ],
      clientsTitle1: "Our ",
      clientsTitle2: "Clients",
    },
    solutions: {
      heroCrumb: "Solutions",
      heroEyebrow: "SOLUTIONS",
      heroTitle: "Factory Solutions",
      heroDesc:
        "Assessment, training, digitization, and automation aligned with each enterprise's real readiness.",
      problemsTitle: "Operational Challenges",
      problemsDesc: "Assess current operations and digital readiness before investing in technology.",
      problems: [
        {
          t: "Unclear Return on Investment",
          d: "Software, equipment and AI tools are used in isolation, with limited before-and-after performance measurements. Costs continue to rise while investment effectiveness remains unproven.",
        },
        {
          t: "Processes Not Ready for Digitalization",
          d: "Processes rely on individual experience and manual tasks and lack consistency across departments, increasing the risks of digitalization.",
        },
        {
          t: "Data and Infrastructure Limitations",
          d: "Fragmented data, disconnected equipment and non-standardized processes hinder technology and AI integration.",
        },
        {
          t: "Disconnected AI Applications",
          d: "Isolated AI tools lead to duplicated data and increased operating costs. Reporting remains manual, while businesses lack a single source of truth for decision-making.",
        },
      ],
      ecosystemEyebrow: "ECOSYSTEM",
      ecosystemTitle: "Solutions & Services",
      ecosystemDesc:
        "From process improvement consulting and standardization to digitalization, automation, AI integration and industrial equipment supply.",
      ecosystemImgAlt:
        "BKAI solution ecosystem: operational assessment & process standardization, automation – digitization – AI integration, and industrial equipment consulting",
      viewIotPlatform: "Explore BKAI-IoT Platform",
      ecosystemGraphic: {
        title: "BKAI Solution Ecosystem",
        groups: [
          {
            t: "Assessment & Standardization",
            alt: "BKAI consultant reviewing processes with a client team on the factory floor",
            items: [
              "Operational Diagnosis",
              "Workforce Training",
              "Process Improvement & Audit Readiness",
            ],
          },
          {
            t: "Automation, Digitalization & AI Integration",
            alt: "BKAI technician operating an automation system on the shop floor",
            items: [
              "Production & Equipment Data Digitalization",
              "Machine Design, Control Circuits & IoT",
              "AI-powered Visual Inspection & Fault Diagnosis",
            ],
          },
          {
            t: "Industrial Equipment",
            alt: "BKAI equipment cabinet with controller, IoT gateway and power supply",
            items: [
              "Industrial Computers & AI Hardware",
              "Sensors & Networking Devices",
              "IoT Devices",
            ],
          },
        ],
        coreTitle: "AI Core System",
        inputsLabel: "Inputs",
        outputsLabel: "Outputs",
        inputs: ["SCADA Data", "MES Data", "IoT Data"],
        outputs: ["Production Agent", "Personnel Agent", "Report Agent"],
        outputsMore: "Additional AI Agents on Demand",
      },
      groups: [
        {
          n: "01",
          t: "Process Standardization & Improvement",
          d: "BKAI conducts on-site assessments to map existing workflows, identify bottlenecks and standardize processes based on each business's actual capabilities. PDCA and SDCA cycles are applied in line with Quality, Cost and Delivery (QCD) objectives to ensure practical implementation and sustained improvement.",
        },
        {
          n: "02",
          t: "Workforce Training",
          d: "Process standardization and employee skills training are prioritized before digitalization, guided by the principle of “Standardize First. Let Technology Follow.” Training and knowledge transfer enable businesses to manage their systems independently.",
        },
        {
          n: "03",
          t: "Data Digitalization",
          d: "BKAI deploys data platforms and cost-effective IoT hardware to collect on-site data and enable centralized data management and near-real-time operational monitoring. This reduces duplicate data entry, supports early detection of operational losses and facilitates informed decision-making.",
        },
        {
          n: "04",
          t: "AI Integration",
          d: "BKAI applies AI to forecasting, early warnings and operational optimization, building on standardized processes, infrastructure and data. Connected applications form a unified operational ecosystem, helping businesses maintain their competitive advantage.",
        },
      ],
      roadmapTitle: "Our Approach",
      roadmapDesc:
        "A phased approach tailored to each company's operational needs and capabilities.",
      steps: [
        {
          n: "STEP 01",
          nLabel: "Step 01",
          t: "Operational Assessment & AI Training",
          d: "Assess current operations and readiness for digitalization.",
          items: [
            "Interview management and relevant departments.",
            "Assess on-site workflows, data and equipment.",
            "Establish operational baselines, identify bottlenecks and define improvement objectives.",
            "Recommend priority areas for digitalization.",
            "Provide basic AI training for employees across departments.",
          ],
          note: "",
        },
        {
          n: "STEP 02",
          nLabel: "Step 02",
          t: "Training, Consulting & Digitalization",
          d: "Standardize processes and digitalize selected operations.",
          items: [
            "Provide training and consulting on process standardization.",
            "Standardize forms, data and recording methods.",
            "Install measurement devices at designated monitoring points.",
            "Deploy dashboards and operational monitoring tools.",
            "Develop department-specific AI assistants based on standardized processes and digitalized data.",
          ],
          note: "",
        },
        {
          n: "STEP 03",
          nLabel: "Step 03",
          t: "System Expansion & Maintenance",
          d: "Transfer processes, data and tools so businesses can operate independently and continue improving.",
          items: [
            "Standardize operational documentation and system user guides.",
            "Train internal teams to manage processes and tools independently.",
            "Conduct periodic assessments, review bottlenecks and expand the system to other suitable processes.",
          ],
          note: "",
        },
      ],
      valuesTitle: "Business Benefits",
      valuesDesc:
        "Address operational bottlenecks, improve resource control and enhance efficiency.",
      values: [
        {
          layer: "Standardized operating processes",
          t: "Standardized Operating Processes",
          d: "Clearly defined workflows, responsibilities and output standards provide a foundation for technology that aligns with actual business operations.",
        },
        {
          layer: "Digital infrastructure & integrated data",
          t: "Digital Infrastructure & Integrated Data",
          d: "Equipment, IoT sensors and business software are connected through a centralized data platform. Real-time data collection reduces manual reporting and data inconsistencies.",
        },
        {
          layer: "Improved operational efficiency",
          t: "Improved Operational Efficiency",
          d: "Automation and AI support early fault detection, production planning optimization, machine vision quality inspection and waste reduction. Results are measured against operational performance indicators.",
        },
      ],
    },
    tech: {
      heroCrumb: "Technology Products",
      heroEyebrow: "TECHNOLOGY PRODUCTS",
      heroTitle: "Technology Products",
      heroDesc:
        "Industrial hardware, IoT platform, and unified data powering standardization, digitization, and AI",
      devicesTitle: "Industrial Equipment",
      devicesLead:
        "BKAI supplies and integrates equipment for control, measurement, monitoring and on-site data connectivity",
      devicesSubTitle: "Equipment Categories",
      devicesSubDesc: "",
      devicesPrincipleLabel: "Implementation Principles",
      devicesPrinciple:
        "Solution packages are recommended based on measurement points, data management objectives and post-handover operational plans.",
      devicesImgAlt: "IoT circuit board developed by BKAI",
      deviceRows: [
        [
          "Control Equipment",
          "PLCs, HMIs, variable frequency drives (VFDs), sensors, actuators and data communication devices.",
        ],
        [
          "BKAI-IoT Devices",
          "BKAI-IoT platform hardware installed on-site for data collection and connectivity.",
        ],
      ] as [string, string][],
      iotTitle: "BKAI-IoT",
      iotDesc:
        "A cost-effective platform for on-site data collection and digitalization",
      iotPoints: [
        {
          text: "Dedicated IoT Gateways and Circuit Boards",
          alt: "Industrial hardware and BKAI-IoT circuit board",
        },
        {
          text: "Multi-channel Data Collection and Synchronization",
          alt: "Industrial hardware and BKAI-IoT circuit board",
        },
        {
          text: "Centralized Real-time Monitoring and Management",
          alt: "SCADA and MES data unified into AI Core",
        },
      ],
      deployTitle: "Custom System Design",
      deployLead:
        "BKAI designs and integrates automation systems, machinery and equipment tailored to each business's operational needs",
      deployImgAlts: [
        "BKAI staff and a client team at a display panel in the factory",
        "Inside a BKAI equipment cabinet: data acquisition unit, power supply, breakers and terminal blocks",
        "BKAI staff working on a control cabinet mounted at a machine on the shop floor",
      ],
      deployVideoCaption: "Wavy-Cut Carrot Shredding Machine",
      deployVideoPlay: "Play video",
      deployVideoPause: "Pause",
      deployRows: [
        [
          "Technical Approach",
          "Development of technical solutions based on each business's current conditions and operational objectives.",
        ],
        [
          "Scope of Work",
          [
            "Automation system design",
            "Custom machinery and equipment design",
            "Integration of measurement, control and data monitoring devices",
            "Operational dashboard development",
          ],
        ],
        [
          "System Handover",
          "Phased handover covering processes, data, user guides and plans for maintaining the system after implementation.",
        ],
      ] as [string, string | string[]][],
    },
    activities: {
      heroCrumb: "Activities",
      heroEyebrow: "ACTIVITIES",
      heroTitle: "Project Highlights",
      heroDesc:
        "Projects, consulting engagements, training workshops, and news from BKAI's work with manufacturers.",
      featuredEyebrow: "FEATURED",
      featuredTitle: "Featured Story",
      listTitle: "News & Activities",
      publishedDate: "Published:",
      readingTime: "{n} min read",
      photoLabel: "photo",
      viewOnFacebook: "View original post on Facebook",
      backToActivities: "Back to Activities",
      relatedTitle: "Related Articles",
    },
    contact: {
      crumb: "Contact",
      title: "Request an Assessment",
      desc: "Request an assessment and receive a complimentary consultation on suitable technology solutions.",
      support247: "24/7 CONSULTATION",
      formTitle: "Contact Information",
      formDesc:
        "Please provide contact details and support requirements.",
      submit: "Submit Request",
      sending: "Sending…",
      success:
        "Thank you! BKAI has received your consultation request and will get back to you shortly.",
      error:
        "Unable to submit your request right now. Please try again or call (+84) 777 68 58 79.",
      fields: {
        name: {
          label: "Full Name",
          ph: "Enter your full name",
          err: "Please enter your full name.",
        },
        company: {
          label: "Company Name",
          ph: "Enter your company name",
          err: "Please enter your company or factory name.",
        },
        phone: {
          label: "Phone Number",
          ph: "Enter your phone number",
          err: "Invalid phone number (please enter a valid 10-digit Vietnam phone number).",
        },
        email: {
          label: "Business Email",
          ph: "Enter your email address",
          err: "Please enter a valid email address.",
        },
        note: {
          label: "Consultation Requirements",
          ph: "Describe your needs or the issues your business needs support with.",
          err: "Please describe your current operational challenge.",
        },
      },
      faqEyebrow: "FAQ",
      faqTitle: "Frequently Asked Questions",
      faqDesc: "For other inquiries, submit a request using the form above.",
      faq: [
        [
          "Which industries does BKAI serve?",
          "Mechanical processing, printing and packaging, textiles, garments and footwear, food processing, and other manufacturing sectors.",
        ],
        [
          "How long does a project typically take?",
          "Operational assessments and diagnosis typically take 3–5 days. Training and consulting activities are implemented over 3–12 months, depending on the initial assessment findings and each business's specific requirements.",
        ],
        [
          "How does BKAI ensure data security?",
          "BKAI manages information security through access control, data flow management and data communication configurations tailored to each business's security requirements.",
        ],
        [
          "Can the system be expanded?",
          "Yes. Industrial-grade equipment and platforms developed in-house by BKAI enable flexible system expansion in line with the scale of machinery, production lines and management requirements.",
        ],
        [
          "What support does BKAI provide after handover?",
          "BKAI provides direct technical support through its hotline at (+84) 777 68 58 79, with a commitment to respond to and resolve technical issues within 12 hours. Long-term system warranty support is also provided.",
        ],
      ] as [string, string][],
    },
  },
} as const;

export type Messages = (typeof TRANSLATIONS)[Locale];
