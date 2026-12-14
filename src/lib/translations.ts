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
      aboutValues: "Định hướng phát triển",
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
      title1: "Chuẩn hóa trước,",
      title2: "số hóa sau",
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
      valuesTitle1: "Định hướng ",
      valuesTitle2: "phát triển",
      visionLabel: "Tầm nhìn",
      visionDesc:
        "Phát triển nền tảng chuyển đổi số toàn diện với các công cụ chuyên biệt cho doanh nghiệp.",
      missionLabel: "Sứ mệnh",
      missionDesc:
        "Nâng cao năng lực quản trị và sản xuất cho các doanh nghiệp vừa và nhỏ tại Việt Nam.",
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
          d: "Dữ liệu còn phân tán trên giấy tờ và Excel, thiết bị chưa được kết nối, quy trình chưa chuẩn hóa để tích hợp công nghệ và AI.",
        },
        {
          t: "Ứng dụng AI thiếu liên kết",
          d: "Các công cụ AI hoạt động riêng lẻ, gây trùng lặp dữ liệu và chi phí. Báo cáo còn thủ công, thiếu nguồn dữ liệu thống nhất để ra quyết định.",
        },
      ],
      ecosystemEyebrow: "HỆ SINH THÁI",
      ecosystemTitle: "Giải pháp và dịch vụ",
      ecosystemDesc:
        "BKAI cung cấp các giải pháp về chuẩn hóa quy trình vận hành, tự động hóa, số hóa, AI hóa và trang thiết bị công nghiệp.",
      ecosystemImgAlt:
        "Hệ sinh thái giải pháp BKAI: nhóm đánh giá – chuẩn hóa quy trình vận hành; nhóm tự động hóa – số hóa – AI hóa; nhóm thương mại và tư vấn trang thiết bị công nghiệp",
      viewIotPlatform: "Xem nền tảng BKAI-IoT",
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
      roadmapTitle: "Lộ trình triển khai",
      roadmapDesc:
        "Lộ trình triển khai gồm ba giai đoạn, từ đánh giá hiện trạng đến chuyển giao và duy trì hệ thống.",
      steps: [
        {
          n: "BƯỚC 01",
          nLabel: "Bước 01",
          t: "Chẩn đoán vận hành và đào tạo nền tảng AI",
          d: "Khảo sát hiện trạng, xác định điểm nghẽn, dữ liệu còn thiếu và mức độ sẵn sàng của doanh nghiệp.",
          items: [
            "Phỏng vấn ban lãnh đạo và các phòng ban liên quan.",
            "Khảo sát dòng công việc, dữ liệu và thiết bị tại hiện trường.",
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
          d: "Chuẩn hóa quy trình và triển khai số hóa tại các công đoạn được lựa chọn.",
          items: [
            "Đào tạo và tư vấn chuẩn hóa quy trình vận hành.",
            "Thống nhất biểu mẫu, dữ liệu và phương thức ghi nhận.",
            "Lắp đặt thiết bị đo tại các điểm cần theo dõi.",
            "Triển khai dashboard và công cụ giám sát dữ liệu vận hành.",
            "Xây dựng trợ lý AI cho từng phòng ban dựa trên quy trình chuẩn và dữ liệu đã số hóa.",
          ],
          note: "Giải pháp",
        },
        {
          n: "BƯỚC 03",
          nLabel: "Bước 03",
          t: "Nhân rộng và duy trì hệ thống",
          d: "Chuyển giao quy trình, dữ liệu và công cụ để doanh nghiệp chủ động duy trì cải tiến.",
          items: [
            "Chuẩn hóa tài liệu vận hành và hướng dẫn sử dụng hệ thống.",
            "Đào tạo nhân sự nội bộ làm chủ quy trình và công cụ.",
            "Đánh giá định kỳ, cập nhật điểm nghẽn và mở rộng sang các công đoạn phù hợp.",
          ],
          note: "",
        },
      ],
      valuesTitle: "Giá trị mang lại",
      valuesDesc:
        "Tháo gỡ điểm nghẽn, kiểm soát tài nguyên và nâng cao hiệu quả vận hành.",
      values: [
        {
          layer: "Chuẩn hóa quy trình",
          t: "Chuẩn hóa quy trình",
          d: "Chuẩn hóa luồng công việc, trách nhiệm và tiêu chuẩn đầu ra, tạo nền tảng triển khai công nghệ phù hợp với thực tế vận hành.",
        },
        {
          layer: "Hạ tầng số và dữ liệu thông suốt",
          t: "Hạ tầng số và dữ liệu thông suốt",
          d: "Kết nối thiết bị, cảm biến IoT và phần mềm nghiệp vụ. Tự động ghi nhận dữ liệu sản xuất, chất lượng và tiến độ, giảm sai lệch thông tin.",
        },
        {
          layer: "Hiệu quả từ tự động hóa và AI",
          t: "Hiệu quả từ tự động hóa và AI",
          d: "Cảnh báo sớm sự cố, tối ưu kế hoạch sản xuất, kiểm soát chất lượng bằng thị giác máy và giảm lãng phí. Hiệu quả được đo lường bằng các chỉ số cụ thể.",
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
        "Cung cấp và tích hợp thiết bị điều khiển, đo đạc, giám sát và kết nối dữ liệu tại hiện trường.",
      devicesSubTitle: "Thiết bị và linh kiện",
      devicesSubDesc:
        "Hai nhóm thiết bị được lựa chọn phù hợp với bài toán vận hành của từng doanh nghiệp.",
      devicesImgAlt: "Bo mạch IoT do BKAI phát triển",
      deviceRows: [
        [
          "Thiết bị điều khiển",
          "PLC, HMI, biến tần, cảm biến, cơ cấu chấp hành và thiết bị truyền nhận dữ liệu hiện trường.",
        ],
        [
          "Thiết bị số hóa BKAI-IoT",
          "Gateway, bo mạch IoT chuyên dụng và nền tảng thu thập, đồng bộ dữ liệu đa kênh phục vụ giám sát và quản trị theo thời gian thực.",
        ],
      ] as [string, string][],
      iotTitle: "BKAI-IoT",
      iotDesc:
        "Nền tảng số hóa dữ liệu tại hiện trường với chi phí hợp lý.",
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
      deployTitle: "Triển khai dự án",
      deployLead: "Kết hợp tư vấn cải tiến và giải pháp công nghệ trên nền tảng quy trình đã chuẩn hóa.",
      deploySubTitle: "",
      deploySubDesc: "",
      deployImgAlt: "Nền tảng tự động hóa và AI của BKAI",
      deployRows: [
        ["Phương thức triển khai", "Thiết kế giải pháp theo hiện trạng và mục tiêu vận hành của từng doanh nghiệp."],
        [
          "Hạng mục triển khai",
          "Đánh giá, chẩn đoán hiện trạng; đào tạo, tư vấn chuẩn hóa; lắp đặt thiết bị đo, xây dựng dashboard dữ liệu và giải pháp tự động hóa chuyên biệt.",
        ],
        [
          "Phạm vi chuyển giao",
          "Bàn giao theo từng giai đoạn, bao gồm quy trình, dữ liệu, hướng dẫn sử dụng và phương án duy trì sau triển khai.",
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
      desc: "Đội ngũ BKAI sẽ liên hệ tư vấn và thống nhất lịch khảo sát với Quý doanh nghiệp.",
      support247: "TƯ VẤN 24/7",
      formTitle: "Thông tin đăng ký",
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
      exploreMore: "Explore more",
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
      aboutValues: "Development Direction",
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
        "BKAI develops specialized technology solutions built on standardized business processes, helping businesses connect their data, eliminate operational bottlenecks and improve operational efficiency.",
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
      title2: "digitalize next",
      lead: "Combining process improvement consulting with technology solutions.",
      desc: "BKAI provides comprehensive solutions ranging from operational assessment and diagnosis to training and continuous improvement consulting, while developing technology and digital transformation solutions to optimize business operational efficiency.",
      cta: "Explore Our Activities",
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
      valuesTitle1: "Development ",
      valuesTitle2: "Direction",
      visionLabel: "Vision",
      visionDesc:
        "Build a comprehensive digital transformation platform with specialized tools for businesses.",
      missionLabel: "Mission",
      missionDesc:
        "Enhance management and manufacturing capabilities for small and medium-sized enterprises (SMEs) in Vietnam.",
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
      teamLead: "Combining management experience with technology capability.",
      teamAlt: "BKAI Team",
      teamGroups: [
        {
          t: "Consulting Experts",
          d: "Extensive management experience in domestic and foreign-invested enterprises. Our experts conduct current-state assessments, training and process standardization consulting according to a common roadmap, ensuring project quality and the business's ability to sustain improvements.",
        },
        {
          t: "Technology Engineers",
          d: "Work closely with consulting experts to develop specialized solutions for each customer, from machine design and automation to data connectivity and AI integration, building on standardized processes, infrastructure and data.",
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
      problemsDesc: "Assess current operations and readiness before investing in technology.",
      problems: [
        {
          t: "Unclear Return on Investment",
          d: "Software, equipment and AI are used independently, with limited before-and-after performance measurements. Costs rise while effectiveness remains unproven.",
        },
        {
          t: "Processes Not Yet Ready",
          d: "Processes rely on individual experience and manual tasks, with little consistency across departments, increasing the risks of digitalization.",
        },
        {
          t: "Data and Infrastructure Limitations",
          d: "Data remains fragmented across paper records and Excel files, equipment is not connected, and processes are not yet standardized for technology and AI integration.",
        },
        {
          t: "Disconnected AI Applications",
          d: "AI tools operate in isolation, duplicating data and costs. Reports are still prepared manually, without a single source of truth for decision-making.",
        },
      ],
      ecosystemEyebrow: "ECOSYSTEM",
      ecosystemTitle: "Solutions and Services",
      ecosystemDesc:
        "BKAI provides solutions for operational process standardization, automation, digitalization, AI integration and industrial equipment.",
      ecosystemImgAlt:
        "BKAI solution ecosystem: operational assessment & process standardization, automation – digitization – AI integration, and industrial equipment consulting",
      viewIotPlatform: "Explore BKAI-IoT Platform",
      groups: [
        {
          n: "01",
          t: "Process Standardization & Improvement",
          d: "On-site assessments document existing workflows and bottlenecks to standardize processes based on each business's actual capabilities. Improvements follow PDCA – SDCA cycles aligned with Quality, Cost and Delivery (QCD) objectives, keeping them practical and sustainable.",
        },
        {
          n: "02",
          t: "Team Training",
          d: "Process standardization and skills training come before digitalization, following the principle “Standardize First. Let Technology Follow.” Training and knowledge transfer help businesses manage their systems independently.",
        },
        {
          n: "03",
          t: "Data Digitization",
          d: "Data platforms and cost-effective IoT hardware collect data directly on site, centralize management and enable near real-time operational monitoring. This reduces duplicate data entry, detects losses early and supports decision-making.",
        },
        {
          n: "04",
          t: "AI Integration",
          d: "AI is applied to forecasting, early warnings and operational optimization on standardized processes, infrastructure and data. Applications are connected into a unified operational ecosystem that helps businesses maintain their competitive advantage.",
        },
      ],
      roadmapTitle: "Implementation Roadmap",
      roadmapDesc:
        "The implementation roadmap has three phases, from assessing current operations to handover and system maintenance.",
      steps: [
        {
          n: "STEP 01",
          nLabel: "Step 01",
          t: "Operational Diagnosis & Foundational AI Training",
          d: "Survey current operations and identify bottlenecks, data gaps and the business's readiness.",
          items: [
            "Interview management and relevant departments.",
            "Survey workflows, data and equipment on site.",
            "Determine initial operating metrics, bottlenecks and improvement objectives.",
            "Propose a digitalization scope by priority.",
            "Provide basic AI application training for staff across departments.",
          ],
          note: "",
        },
        {
          n: "STEP 02",
          nLabel: "Step 02",
          t: "Training, Consulting & Digitalization",
          d: "Standardize processes and roll out digitalization at selected stages.",
          items: [
            "Train and consult on operational process standardization.",
            "Unify forms, data and recording methods.",
            "Install measurement devices at points that need monitoring.",
            "Deploy dashboards and operational data monitoring tools.",
            "Build an AI assistant for each department based on standardized processes and digitalized data.",
          ],
          note: "Solutions",
        },
        {
          n: "STEP 03",
          nLabel: "Step 03",
          t: "System Scaling & Maintenance",
          d: "Hand over processes, data and tools so businesses can sustain improvements on their own.",
          items: [
            "Standardize operating documents and system user guides.",
            "Train internal staff to master processes and tools.",
            "Conduct periodic assessments, review bottlenecks and expand to other suitable stages.",
          ],
          note: "",
        },
      ],
      valuesTitle: "Delivered Value",
      valuesDesc:
        "Eliminate bottlenecks, control resources and improve operational efficiency.",
      values: [
        {
          layer: "Process standardization",
          t: "Process Standardization",
          d: "Standardize workflows, responsibilities and output standards, laying the foundation for technology that fits real operations.",
        },
        {
          layer: "Seamless digital & data infrastructure",
          t: "Seamless Digital & Data Infrastructure",
          d: "Connect equipment, IoT sensors and business software. Production, quality and progress data are recorded automatically, reducing information discrepancies.",
        },
        {
          layer: "Efficiency from automation & AI",
          t: "Efficiency from Automation & AI",
          d: "Early fault warnings, optimized production planning, machine vision quality control and reduced waste. Results are measured with specific metrics.",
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
        "Supply and integration of control, measurement, monitoring and data connectivity devices on the shop floor.",
      devicesSubTitle: "Hardware & Components",
      devicesSubDesc:
        "Two device groups, selected to fit each business's operational challenges.",
      devicesImgAlt: "IoT circuit board developed by BKAI",
      deviceRows: [
        [
          "Control Devices",
          "PLCs, HMIs, inverters, sensors, actuators and shop-floor data transmission devices.",
        ],
        [
          "BKAI-IoT Digitization Devices",
          "Gateways, purpose-built IoT boards and a multi-channel data acquisition and synchronization platform for real-time monitoring and management.",
        ],
      ] as [string, string][],
      iotTitle: "BKAI-IoT",
      iotDesc:
        "A cost-effective platform for digitizing shop-floor data.",
      iotPoints: [
        {
          text: "Purpose-built gateways and IoT boards",
          alt: "Industrial hardware and BKAI-IoT circuit board",
        },
        {
          text: "Multi-channel data collection and synchronization",
          alt: "Industrial hardware and BKAI-IoT circuit board",
        },
        {
          text: "Centralized real-time monitoring and management",
          alt: "SCADA and MES data unified into AI Core",
        },
      ],
      deployTitle: "Project Deployment",
      deployLead: "Combining improvement consulting and technology solutions on a foundation of standardized processes.",
      deploySubTitle: "",
      deploySubDesc: "",
      deployImgAlt: "BKAI automation and AI platform",
      deployRows: [
        ["Deployment Approach", "Solutions designed around each business's current state and operational goals."],
        [
          "Deployment Scope",
          "Assessment and diagnosis of current operations; standardization training and consulting; installation of measurement devices, data dashboards and specialized automation solutions.",
        ],
        [
          "Handover Scope",
          "Phased handover covering processes, data, user guides and a post-deployment maintenance plan.",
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
      desc: "The BKAI team will contact you to consult and agree on a survey schedule with your business.",
      support247: "24/7 CONSULTATION",
      formTitle: "Registration Details",
      formDesc:
        "Please provide your contact details and support needs.",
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
          label: "Consultation Request",
          ph: "Describe your needs or the issues your business needs support with.",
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
