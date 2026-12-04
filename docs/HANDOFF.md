# Tài liệu Handoff — Hệ thống Animation & Scrollytelling (BKAI Website)

> **Mục đích tài liệu này:**
> 1. **Cho chủ website (không cần biết thuật ngữ code):** Hiểu rõ từng hiệu ứng đang chạy trên trang gọi là gì, hoạt động ra sao, và muốn đổi bất kỳ chi tiết nào thì chỉ cần nhìn bảng gợi ý để nói với AI Agent.
> 2. **Cho AI Coding Agent tiếp quản:** Nắm nhanh cấu trúc mã nguồn, vị trí file/biến, các quy tắc ràng buộc, các tối ưu hiệu năng 60fps đã làm, và **những lưu ý về thiết kế (slop audit)** để trao đổi lại với chủ web khi cần.

---

## 1. Lưu ý quan trọng cho Agent tiếp quản (Audit "Slop" & Quyết định giữ lại)

Trong quá trình rà soát giao diện Hero theo tiêu chuẩn thiết kế tối giản (**unslop**), đã phát hiện một số dấu hiệu **"slop" (trang trí kiểu sci-fi / AI hơi nhiều hiệu ứng)**:

| Dấu hiệu phát hiện | Vị trí trong code | Rủi ro / Lý do cần lưu ý |
|---|---|---|
| **Hiệu ứng phát sáng (glow / neon) khá nhiều** (`shadow-[0_0_...]`, `feGaussianBlur` trên vòng quỹ đạo) | `src/components/site/HeroPillarStages.tsx`, `HeroScrollytelling.tsx` | Có thể khiến giao diện hơi hướng "sci-fi" hơn là "công nghiệp thực chiến". |
| **Quầng sáng mờ chuyển cảnh & vầng sáng sau nền** (`sweepOpacity`, `radial-gradient` lớn) | `HeroScrollytelling.tsx` (Lớp 2.5), `IotCircuitStage`, `AiAgentsMeshStage` | Làm tăng độ sặc sỡ giữa các cảnh. |
| **Chữ chuyển màu có ánh sáng chạy (gradient shimmer)** lặp lại ở mọi cảnh | `src/styles.css` (`.gradient-ramp`, `@keyframes bkai-shimmer`) | Khi cảnh nào cũng dùng chữ gradient chạy sáng, điểm nhấn chính bị chia đều. |
| **Số liệu & nhãn giả lập (mock data) trên HUD Cảnh 2** (`ACC 99.84% · 120 FPS`, `INSPECTION: PASS`, `QUALITY CHECK // LOCKED`) | `src/components/site/HeroPillarStages.tsx` (`VisionHudStage`) | **Đặc biệt lưu ý:** `99.84%` và `120 FPS` là số minh họa cho đẹp (nội dung thật chỉ ghi `>99.8%`). Nên hỏi lại chủ web để xác nhận số thật hoặc bỏ đi trước khi lên production chính thức. |
| **Nhãn tiếng Anh xuất hiện trên bản tiếng Việt** (`STEP 01/02/03`, `SENSOR`, `PLC BUS`, `EDGE IO`, `ACTUATOR`, `IOT GW`, `SCADA`, `AGENT // OEE / FORECAST / REPORT / MAINTAIN`) | `src/components/site/HeroPillarStages.tsx` | Nếu khách hàng mục tiêu ưu tiên thuần Việt, nên Việt hóa `STEP` → `Bước` và bỏ hoặc dịch các nhãn phụ. |
| **2 lớp đường cong chồng nhau ở Cảnh 5** | `OrbitalNetworkCanvas` + `OrbitalProcessStage` | Quả cầu 3D và vòng quỹ đạo 3 bước cùng nằm ở tâm, có thể hơi nhiều nét trên màn hình nhỏ. |

> **Tại sao hiện tại vẫn giữ nguyên các hiệu ứng trên?**
> Chủ web đã xem thử cả bản tinh gọn (đã tắt glow/shimmer/mock) và bản đầy đủ hiệu ứng, và **chủ động chọn giữ bản đầy đủ hiệu ứng hiện tại** vì thích cảm giác nổi bật, ấn tượng ("wow").
>
> **Gợi ý cho Agent của bạn ấy:** **Không tự ý xóa** các hiệu ứng này khi chưa được yêu cầu. Tuy nhiên, hãy chủ động nhắc bạn ấy về các điểm trên (đặc biệt là số mock `99.84% · 120 FPS` và chữ `STEP` tiếng Anh) để bạn ấy quyết định giữ hay chỉnh lại trước khi phát hành chính thức.

---

## 2. Quy tắc bất di bất dịch & Kiến trúc tổng quan

- **Cảnh 1 ("Xây dựng nền tảng vận hành thông minh") — GIỮ NGUYÊN:** Không thay đổi nội dung và hiệu ứng của Cảnh 1 trong `HeroScrollytelling.tsx` trừ khi chủ web yêu cầu trực tiếp.
- **Không dùng thư viện animation ngoài:** Web **không** cài GSAP hay Framer Motion. Toàn bộ hiệu ứng viết thuần bằng React + `requestAnimationFrame` + `IntersectionObserver` + SVG/Canvas + CSS.
- **Tôn trọng cài đặt giảm chuyển động:** Mọi hiệu ứng đều kiểm tra `prefers-reduced-motion: reduce`.
- **Hỗ trợ song ngữ VI / EN:** Mọi chữ hiển thị nằm tập trung ở `src/lib/translations.ts` (`TRANSLATIONS.vi.hero` và `TRANSLATIONS.en.hero`). Khi sửa chữ tiếng Việt nhớ cập nhật đồng bộ tiếng Anh.

### Bản đồ file chính liên quan đến Hero & Animation

| File | Vai trò |
|---|---|
| `src/components/site/HeroScrollytelling.tsx` | Bộ điều khiển chính của 5 cảnh cuộn ở đầu trang chủ (video nền, tính tiến độ cuộn `0 → 1`, chuyển cảnh 3D, nút cuộn xuống, nút tạm dừng video). |
| `src/components/site/HeroPillarStages.tsx` | 4 hệ đồ họa hậu cảnh chuyên biệt cho Cảnh 2 (`VisionHudStage`), Cảnh 3 (`IotCircuitStage`), Cảnh 4 (`AiAgentsMeshStage`) và Cảnh 5 (`OrbitalProcessStage`). |
| `src/components/site/OrbitalNetworkCanvas.tsx` | Quả cầu mạng lưới 3D vẽ bằng HTML5 Canvas ở Cảnh 5 (tự xoay + nghiêng theo chuột). |
| `src/components/site/SplitText.tsx` | Hiệu ứng chữ tách từng ký tự trượt lên từ mặt nạ (hỗ trợ đúng dấu tiếng Việt bằng `Intl.Segmenter("vi")`). |
| `src/lib/translations.ts` | Toàn bộ nội dung chữ tiếng Việt & tiếng Anh. |
| `src/styles.css` | CSS cho `SplitText`, chữ chuyển màu `.gradient-ramp`, hiệu ứng `Reveal`, mũi tên cuộn, marquee logo. |
| `src/assets/videos/home-video-lastest-final.mp4` | Video nền đang dùng cho Hero trang chủ. |

---

## 3. Bảng nhận diện nhanh từ ảnh chụp màn hình (Visual-to-Code Lookup)

> **Dành cho AI Agent khi chủ web gửi ảnh chụp màn hình (hoặc khoanh tròn chi tiết trên ảnh):** Tra trực tiếp dấu hiệu nhìn thấy trong ảnh ở cột trái để tìm đúng vị trí code ở cột phải.

| Nhìn thấy gì trên ảnh chụp màn hình | Component / File | Biến / Class cần tìm |
|---|---|---|
| Video nhà máy nền phía sau + nút tròn `Play / Pause` góc dưới phải | `HeroScrollytelling.tsx` | `homeVideo`, `videoRef`, `toggleVideo`, `videoDim` |
| Tiêu đề bên trái **"Xây dựng nền tảng vận hành thông minh"** + 2 nút CTA | `HeroScrollytelling.tsx` (Cảnh 1) | `act0Line1`, `act0Line2`, `act0Desc` *(đang khóa giữ nguyên)* |
| **Quầng sáng xanh tròn mờ** bùng lên giữa màn hình lúc đang chuyển cảnh | `HeroScrollytelling.tsx` (Lớp 2.5) | `sweepOpacity` |
| **Con số `01`, `02`, `03` khổng lồ viền mảnh mờ** nằm sau lưng tiêu đề | `HeroScrollytelling.tsx` (Cảnh 2–4) | `WebkitTextStroke`, `m.watermarkScale`, `{step.code}` |
| **Chữ màu xanh dương–tím có ánh sáng chạy** (dòng 2 của tiêu đề) | `styles.css` + `SplitText.tsx` | `.gradient-ramp`, `@keyframes bkai-shimmer` |
| **Chữ tiếng Việt bị cắt mất dấu trên/dưới** (`Ể`, `Ổ`, `Ố`...) | `styles.css` | `.split-char-mask`, `.split-char` (`padding-top`/`margin-top`) |
| **4 góc khung ngắm màu xanh + lưới ô vuông mờ + tia laser ngang** (Cảnh `AI-VISION`) | `HeroPillarStages.tsx` → `VisionHudStage` | `lockScale`, `translate3d(..., svh, 0)`, 3 thẻ HUD (`QUALITY CHECK // LOCKED`, `ACC 99.84%`, `INSPECTION: PASS`) |
| **6 đường mạch điện tử gãy góc từ 2 bên + vòng đứt xoay giữa + chữ `SENSOR / PLC BUS / SCADA`** (Cảnh `Thiết bị & IoT`) | `HeroPillarStages.tsx` → `IotCircuitStage` | `traces`, `bkai-bus-grad`, `strokeDashoffset` |
| **Các chấm tròn phát sáng nối tia lưới xung quanh chữ + `AGENT // OEE / FORECAST / AI CORE`** (Cảnh `AI-System`) | `HeroPillarStages.tsx` → `AiAgentsMeshStage` | `nodes`, `links`, `converge` |
| **Quả cầu 3D chấm xanh xoay ở giữa + các tia cong có hạt sáng chạy** (Cảnh 5) | `OrbitalNetworkCanvas.tsx` | `points` (130 điểm), `arcs` (8 cung), `hubs` (6 điểm) |
| **Vòng tròn bao quanh Quả cầu 3D + chấm sao chổi sáng + đường thẳng nối ra `STEP 01 / 02 / 03`** (Cảnh 5, Desktop) | `HeroPillarStages.tsx` → `OrbitalProcessStage` | `arcPath`, `headPt`, `stations`, `linePath`, `bkai-orbit-glow` |
| **Đường thẳng dọc bên trái nối 3 chấm `STEP 01 / 02 / 03`** (Cảnh 5, Mobile/Tablet) | `HeroScrollytelling.tsx` (Cảnh 5) | `lg:hidden`, `actLastStepProgress` |
| **Nhãn `—— LỘ TRÌNH 3 BƯỚC ——`** trên tiêu đề `QUY TRÌNH CHUYỂN ĐỔI SỐ` | `HeroScrollytelling.tsx` + `translations.ts` | `t.hero.act2Eyebrow` |
| **Nút `CUỘN XUỐNG` kèm 2 mũi tên nhún nhảy** ở chính giữa đáy Hero | `HeroScrollytelling.tsx` + `styles.css` | `bkai-scroll-chevron`, `jumpToAct(act + 1)` |
| **Dãy chấm tròn dọc cố định bên mép phải màn hình** | `SectionIndicator.tsx` | `homeSections` (trong `src/routes/index.tsx`) |
| **Nút mũi tên lên đầu trang** sát mép phải phía dưới | `Footer.tsx` | `BackToTop` |

---

## 4. Giải thích chi tiết từng Cảnh trên Hero (Ngôn ngữ dễ hiểu + Kỹ thuật)

Toàn bộ Hero là một "đường ray cuộn" cao **`480svh`** (gấp ~4.8 lần chiều cao màn hình). Khi bạn cuộn từ đầu đến cuối đường ray này, biến `progress` chạy mượt từ **`0.00` đến `1.00`**, chia đều cho **5 cảnh** (mỗi cảnh chiếm ~`0.20`):

### Lớp nền xuyên suốt: Video nhà máy (`home-video-lastest-final.mp4`)
- **Mắt thường thấy gì:** Video nền phát chậm rãi (`0.6x` tốc độ bình thường), khi bạn càng cuộn xuống sâu thì video càng phóng to nhẹ (`1.02 → 1.20`), dịch nhẹ sang trái (`0 → -28px`) và tối dần (`opacity 0.44 → 0.82`) để chữ các cảnh sau luôn dễ đọc.
- **Có thể đổi gì:**
  - Đổi file video: sửa dòng `import homeVideo from "@/assets/videos/home-video-lastest-final.mp4"` ở đầu `HeroScrollytelling.tsx`.
  - Đổi tốc độ phát video: sửa `0.6` ở biến `playbackRate` (ví dụ `1.0` là tốc độ gốc, `0.5` là chậm một nửa).
  - Đổi độ tối nền: sửa `0.44 + progress * 0.38` ở biến `videoDim`.

---

### Cảnh 1 (`progress: 0.00 → 0.20`) — "Xây dựng nền tảng vận hành thông minh" *(Đang khóa giữ nguyên)*
- **Mắt thường thấy gì:** Tiêu đề 2 dòng trượt từng ký tự lên, mô tả + 2 nút bấm bên trái. Khi cuộn qua `0.12 → 0.22`, cả khối phóng nhẹ lên (`scale 1 → 1.08`), trôi lên trên và mờ dần.

---

### Cảnh 2 (`progress: 0.20 → 0.40`) — **AI-VISION / Quality Check**
- **Hiệu ứng chuyển cảnh chữ ("Bay xuyên chiều sâu 3D"):**
  - Khi đi vào (`0.17 → 0.25`): Chữ tiến từ xa lại gần (`scale 0.72 → 1.0`) và rõ dần, đồng thời từng ký tự trượt lên (`SplitText`).
  - Khi đi ra (`0.34 → 0.42`): Chữ phóng to vọt qua camera (`scale 1.0 → 1.42`) và mờ đi như mình đang bay xuyên qua nó.
  - Phía sau có số nền `01` khổng lồ viền mảnh phóng chậm hơn để tạo cảm giác có chiều sâu 3D.
- **Hiệu ứng hậu cảnh (`VisionHudStage` trong `HeroPillarStages.tsx`):**
  - **Khung ngắm 4 góc (Reticle):** 4 góc màu xanh co dần từ rộng vào khít khung khi bạn cuộn (`lockScale`).
  - **Tia laser quét dọc:** Đường sáng mảnh kèm vệt đuôi xanh quét từ trên xuống dưới màn hình theo đúng tốc độ cuộn tay của bạn (chạy bằng GPU `translate3d`).
  - **Lưới tọa độ mờ** ở giữa màn hình.
  - **3 nhãn HUD kỹ thuật** (ẩn trên điện thoại): góc trên trái (`QUALITY CHECK // LOCKED`), góc trên phải (`ACC 99.84% · 120 FPS`), góc dưới phải (`INSPECTION: PASS`).

---

### Cảnh 3 (`progress: 0.40 → 0.60`) — **NỀN TẢNG THIẾT BỊ & IOT / TỰ ĐỘNG HÓA**
- **Hiệu ứng chuyển cảnh chữ:** Giống Cảnh 2 (bay xuyên 3D `0.72 → 1.0 → 1.42`, số nền `02`).
- **Hiệu ứng hậu cảnh (`IotCircuitStage` trong `HeroPillarStages.tsx`):**
  - **6 đường mạch điện tử công nghiệp (SVG traces)** đối xứng 2 bên trái/phải tự **vẽ dần từ mép màn hình tiến vào tâm** theo tiến độ cuộn (kỹ thuật SVG `stroke-dasharray` + `stroke-dashoffset`).
  - **Vòng tròn đứt nét ở tâm** xoay nhẹ theo cuộn (`progress * 90deg`).
  - **6 điểm node thiết bị** (`SENSOR`, `PLC BUS`, `EDGE IO`, `ACTUATOR`, `IOT GW`, `SCADA`) tự sáng bừng lên kèm vòng tròn ngoài khi đường mạch vẽ tới `72%`.

---

### Cảnh 4 (`progress: 0.60 → 0.80`) — **HỆ THỐNG AI-SYSTEM / & AI AGENTS**
- **Hiệu ứng chuyển cảnh chữ:** Giống Cảnh 2–3 (bay xuyên 3D, số nền `03`).
- **Hiệu ứng hậu cảnh (`AiAgentsMeshStage` trong `HeroPillarStages.tsx`):**
  - **7 điểm vệ tinh (AI Nodes)** nằm xung quanh tiêu đề (`AI CORE`, `AGENT // OEE`, `FORECAST`, `REPORT`, `MAINTAIN`...) và **9 tia nối** tự vẽ dần theo cuộn.
  - **Hiệu ứng gom tụ (Converge Morph):** Khi bạn cuộn sang cuối Cảnh 4 (`0.74 → 0.82`), cả mạng lưới này **thu nhỏ gom vào chính giữa màn hình (`scale 1 → 0.44`)** đúng lúc Quả cầu 3D ở Cảnh 5 bung ra từ giữa — tạo cảm giác các AI Agent nhập lại thành Quả cầu hệ sinh thái.

---

### Cảnh 5 (`progress: 0.80 → 1.00`) — **QUY TRÌNH / CHUYỂN ĐỔI SỐ** (3 bước)
Đây là cảnh phức tạp và nhiều lớp nhất, gồm **3 phần phối hợp với nhau**:

1. **Quả cầu mạng lưới 3D ở tâm (`OrbitalNetworkCanvas.tsx`):**
   - Vẽ bằng HTML5 Canvas 2D chiếu phối cảnh 3D: 130 điểm phân bố đều kiểu mặt cầu Fibonacci + 8 đường cong nối có hạt sáng chạy dọc + 6 điểm hub phát sáng.
   - Tự xoay chậm liên tục và **nghiêng theo vị trí con trỏ chuột**.
   - Khi bước vào Cảnh 5 (`progress: 0.75 → 0.90`), quả cầu bung mở từ nhỏ lên lớn (`scale 0.52 → 1.0`).

2. **Chuyển động Quy trình 3 bước từ Step 01 → Step 02 → Step 03 trên Desktop (`OrbitalProcessStage` trong `HeroPillarStages.tsx`):**
   - **Đang dùng kỹ thuật gì?** Toàn bộ vòng quỹ đạo, tia sáng, đường dẫn và 3 cụm chữ nằm chung trong **1 khung SVG duy nhất** (`viewBox="0 0 1440 800"`, `preserveAspectRatio="xMidYMid meet"`) để đường thẳng và chữ khóa chặt tọa độ, không bao giờ lệch hay đè lên nhau trên mọi kích thước màn hình.
   - **Cơ chế chạy từ Step 01 → Step 02 → Step 03:**
     - Khi cuộn từ `progress = 0.81` đến `0.96`, biến `actLastStepProgress` chạy từ `0` → `1`.
     - Một **vòng cung năng lượng phát sáng (`arcPath`)** kết hợp **đầu sao chổi (`headPt`)** chạy theo chiều kim đồng hồ quanh đỉnh Quả cầu 3D: bắt đầu ở góc **9 giờ (`180°` — Step 01 ĐÁNH GIÁ)** → vòng lên trên qua góc **12 giờ (`270°`)** → chạm góc **2 giờ (`328°` — Step 02 ĐÀO TẠO)** → đi xuống góc **4 giờ (`392°` — Step 03 TƯ VẤN)**.
     - Khi đầu sao chổi đi qua từng mốc ngưỡng (`threshold`: Step 1 = `0.06`, Step 2 = `0.52`, Step 3 = `0.88`):
       1. Chấm trạm trên vòng tròn phóng to và sáng lên (`r: 9 → 16`).
       2. **Đường thẳng dẫn (`linePath`)** tự vẽ từ vòng tròn phóng ngang ra ngoài bằng CSS transition `stroke-dashoffset` (`600ms`), tạo thành đường gạch chân sắc nét nằm giữa Tiêu đề (phía trên) và Mô tả (phía dưới).
       3. Nhóm chữ `STEP 01/02/03` + Tiêu đề + Mô tả sáng rõ từ mờ `30%` lên `100%`.

3. **Chuyển động Quy trình 3 bước trên Điện thoại / Tablet (`< 1024px`, trong `HeroScrollytelling.tsx`):**
   - Vì màn hình dọc hẹp không đủ chỗ cho vòng quỹ đạo 2 bên, hệ thống tự chuyển sang **trục đường thẳng dọc** bên trái 3 bước.
   - Đường thẳng màu xanh tự kéo dài xuống theo cuộn (`scaleY(actLastStepProgress)`), đi qua từng mốc (`0`, `0.34`, `0.68`) thì chấm tròn sáng lên và nội dung hiện rõ.

---

## 5. Các hiệu ứng cuộn khác trên website (ngoài Hero)

| Khu vực | File | Hiệu ứng đang dùng |
|---|---|---|
| **Chữ tiêu đề tách ký tự** | `src/components/site/SplitText.tsx` | Tự chạy khi cuộn tới (`IntersectionObserver`). Đã xử lý chống cắt dấu xếp chồng tiếng Việt (`Ể`, `Ổ`, `Ố`) trong `src/styles.css` (`.split-char-mask` và `.split-char`). |
| **Khối nội dung hiện dần (`Reveal`)** | `src/components/site/Scrolly.tsx` + `src/styles.css` | 4 kiểu: `up` (trượt lên 24px + hiện mờ), `fade` (hiện mờ), `clip` (ảnh mở rèm từ phải sang), `zoom` (ảnh thu từ `1.08` về `1`). |
| **Số liệu đếm tăng (`CountUp`)** | `src/components/site/AboutSections.tsx` | Tự đếm số lên trong 1.1 giây khi cuộn tới `#so-lieu`. |
| **Timeline hành trình (`#hanh-trinh`)** | `src/components/site/AboutSections.tsx` | Đường kẻ dọc màu xanh tự kéo dài theo tiến độ cuộn (`useScrollProgress`), từng mốc năm sáng chấm tròn khi đi qua giữa màn hình. |
| **Logo khách hàng chạy ngang** | `src/components/site/AboutSections.tsx` + `styles.css` | Marquee chạy ngang vô hạn (`bkai-marquee-track`, tốc độ `32s`), rê chuột vào sẽ tạm dừng. |
| **Cột dính 2 bên (`StickySteps`)** | `src/components/site/Scrolly.tsx` | Dùng ở trang `/giai-phap` và `/cong-nghe`: cột trái đứng yên (sticky), cột phải cuộn qua từng bước và tự làm nổi bật bước ở giữa màn hình. |
| **Thanh chấm điều hướng bên phải** | `src/components/site/SectionIndicator.tsx` | Chấm điều hướng cố định mép phải trang chủ, tự đổi màu sáng/tối theo nền section. |

---

## 6. Bảng hướng dẫn: "Muốn đổi gì thì nói sao với AI Agent?"

Chủ web chỉ cần chọn mong muốn ở cột trái và gửi cho AI Agent (Agent nhìn cột phải để sửa đúng chỗ):

| Bạn muốn đổi cái gì? | Nói với Agent | Chỗ Agent cần sửa trong code |
|---|---|---|
| **Cuộn nhanh hơn / chậm hơn** (hiện tại thấy phải cuộn nhiều quá hoặc nhanh quá) | *"Cho Hero cuộn nhanh/gọn hơn (hoặc chậm hơn để dễ đọc)"* | Đổi `h-[480svh]` trong `HeroScrollytelling.tsx` (nhỏ hơn như `380svh` = cuộn nhanh hơn; lớn hơn như `560svh` = cuộn chậm, dừng lâu hơn). |
| **Đổi chữ tiêu đề, phụ đề, mô tả hoặc tên 3 bước** | *"Đổi nội dung Cảnh X thành..."* | Sửa `TRANSLATIONS.vi.hero` và `TRANSLATIONS.en.hero` trong `src/lib/translations.ts`. |
| **Đổi kiểu chuyển cảnh giữa Cảnh 2–4** (không thích kiểu phóng to bay xuyên qua camera) | *"Đổi chuyển cảnh 2–4 thành trượt lên nhẹ nhàng thay vì phóng to bay xuyên"* | Sửa công thức `scale` và `y` trong `pillarMotion` (`HeroScrollytelling.tsx`). |
| **Đổi tốc độ chữ chạy từng ký tự** | *"Cho chữ chạy nhanh hơn / chậm hơn"* | Sửa prop `staggerMs` (mặc định `12–16ms`) và `baseDelayMs` trên `<SplitText />`. |
| **Bỏ hoặc sửa số `99.84% · 120 FPS` trên HUD Cảnh 2** | *"Sửa/bỏ mấy chữ góc trên khung ngắm ở Cảnh AI-Vision"* | Sửa 3 thẻ `div` nhãn HUD trong `VisionHudStage` (`HeroPillarStages.tsx`). |
| **Đổi tốc độ tia laser quét Cảnh 2** | *"Cho tia laser quét chậm hơn / bỏ tia laser"* | Sửa hoặc xóa khối `translate3d(0, progress * 68svh, 0)` trong `VisionHudStage`. |
| **Đổi nhãn hoặc số lượng đường mạch ở Cảnh 3** | *"Sửa chữ `PLC BUS / SCADA` hoặc cho mạch đơn giản hơn"* | Sửa mảng `traces` trong `IotCircuitStage` (`HeroPillarStages.tsx`). |
| **Đổi nhãn hoặc vị trí các node AI ở Cảnh 4** | *"Sửa chữ `AGENT // ...` ở Cảnh AI-System"* | Sửa mảng `nodes` và `links` trong `AiAgentsMeshStage` (`HeroPillarStages.tsx`). |
| **Đổi thời điểm hiện Step 1 / Step 2 / Step 3 ở Cảnh 5** | *"Cho 3 bước Đánh giá / Đào tạo / Tư vấn sáng sớm hơn khi vừa vào Cảnh 5"* | Sửa `actLastStepProgress` (`range(progress, 0.81, 0.96)`) trong `HeroScrollytelling.tsx` và các mốc `threshold` (`0.06`, `0.52`, `0.88`) trong `OrbitalProcessStage`. |
| **Đổi vị trí 3 bước quanh Quả cầu 3D** | *"Đổi vị trí Step 1/2/3 quanh vòng tròn"* | Sửa mảng `stations` (`deg`, `elbow`, `end`, `align`) trong `OrbitalProcessStage` (`HeroPillarStages.tsx`). |
| **Đổi chữ `STEP 01` thành `Bước 01`** | *"Việt hóa chữ `STEP 01/02/03` thành `Bước 01/02/03`"* | Sửa `STEP {step.code}` trong `OrbitalProcessStage` và phần mobile của `HeroScrollytelling.tsx`. |
| **Tắt hiệu ứng bóng glow / làm giao diện tối giản hơn (Unslop)** | *"Làm gọn lại, bỏ bớt glow neon và chữ gradient shimmer"* | Tắt `sweepOpacity`, gỡ `shadow-[0_0_...]` và `<filter id="bkai-orbit-glow">`, đổi `.gradient-ramp` sang màu xanh đặc `#7AAEFF`. |
| **Đổi màu sắc chủ đạo của hiệu ứng** | *"Đổi màu xanh cyan sang màu xanh đậm BKAI / trắng"* | Thay các mã màu `#38bdf8` / `#7dd3fc` / `#818cf8` trong `HeroPillarStages.tsx` và `.gradient-ramp` trong `styles.css`. |
| **Đổi tốc độ hoặc thay video nền** | *"Thay video nền mới / chỉnh video chạy nhanh hơn"* | Thay file trong `src/assets/videos/`, cập nhật import và `playbackRate = 0.6` trong `HeroScrollytelling.tsx`. |
| **Bỏ nút "Cuộn xuống" hoặc nút tạm dừng video** | *"Ẩn nút cuộn xuống / nút pause góc dưới"* | Xóa khối nút tương ứng ở cuối `HeroScrollytelling.tsx`. |

---

## 7. Các tối ưu hiệu năng 60fps đã làm sẵn (Lưu ý để Agent không làm chậm lại)

Toàn bộ trang đã được tối ưu để chạy mượt 60fps. Khi chỉnh sửa, Agent nên giữ các nguyên tắc sau:

1. **Không animate `filter: blur(...)` theo từng frame cuộn** (đã gỡ khỏi Cảnh 2–5 vì gây nặng GPU).
2. **Không animate `top` / `left` / `width` / `height` theo scroll** — luôn dùng `transform: translate3d(...)` và `opacity` (tia laser ở `VisionHudStage` đã chuyển sang `translate3d`).
3. **Giữ `React.memo`** trên `SplitText`, `OrbitalNetworkCanvas`, và 4 stage trong `HeroPillarStages.tsx` để không re-render thừa 60 lần/giây.
4. **Giữ `IntersectionObserver` tạm dừng scroll listener** trong `HeroScrollytelling.tsx` và giữ ngưỡng chống cập nhật thừa (`delta < 0.0005` ở Hero, `< 0.001` ở `AboutSections.tsx`).
5. **Giữ `{ passive: true }`** trên mọi `window.addEventListener("scroll", ...)` (kể cả `BackToTop` trong `Footer.tsx`).
6. **Không thêm `will-change: transform, opacity` cố định lên từng ký tự `.split-char`** (sẽ tạo hàng trăm GPU layer chiếm VRAM).
7. **Trong `OrbitalNetworkCanvas.tsx`:** Giữ `cachedGlow` (chỉ tạo gradient khi resize), dùng `ctx.globalAlpha` thay vì tạo hàng trăm chuỗi `rgba(...)` mỗi frame, và giữ cơ chế tạm dừng `rAF` khi `document.hidden`.
