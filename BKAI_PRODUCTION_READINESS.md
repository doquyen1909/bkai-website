# BKAI – Production Readiness (Giai đoạn 3)

- **Ngày lập:** 15/12/2026
- **Nhánh:** `feat/iot-showcase-redesign`, commit `469a3d6`
- **Phạm vi:** chỉ chuẩn bị phương án. Chưa thay đổi DNS, production, tài khoản Google hay cấu hình email.

---

## 1. Trạng thái hiện tại

### Mã nguồn và mốc khôi phục

| Tag | Commit | Nội dung |
|---|---|---|
| `phase1-seo-foundation` | `5f6f7cb` | URL `/en`, canonical, hreflang, sitemap, JSON-LD, noindex cho demo, sửa heading |
| `phase2-performance` | `e7dea79` | Ảnh WebP, font không chặn render, preload poster, lazy-load |
| `phase2.1-final-optimization` | `469a3d6` | srcset, video không track âm thanh, title 404 theo ngôn ngữ, sửa semantic, 44 test SEO |

Các tag và commit chỉ có ở máy local, **chưa push** lên GitHub.

### Môi trường

| | Website cũ (đang chạy) | Website mới – dev | Website mới – production |
|---|---|---|---|
| Host | `bkaitech.vn`, `www.bkaitech.vn` | `bkai-website-dev.bkaiweb-demo.workers.dev` | Chưa tạo |
| Máy chủ | Apache/Ubuntu, IP `45.119.87.158` | Cloudflare Workers (worker `bkai-website-dev`) | Cloudflare Workers (tên đề xuất `bkai-website`) |
| Lập chỉ mục | Đang được index | `X-Robots-Tag: noindex, nofollow` trên mọi phản hồi Worker | Không có noindex (đã kiểm thử bằng test tự động và `wrangler dev` với Host `bkaitech.vn`) |
| www | `www` trả 200 (trùng nội dung) | — | Worker 301 `www` → `https://bkaitech.vn` (đã có code và test) |
| HTTP | `http://bkaitech.vn` → 301 | — | Bật “Always Use HTTPS” trên Cloudflare |

### Cấu hình Cloudflare Workers đã rà soát

- **Tài khoản:** Worker dev nằm trên tài khoản Cloudflare cá nhân của người phát triển, subdomain `bkaiweb-demo.workers.dev`. Production nên đặt trong **tài khoản Cloudflare do BKAI sở hữu**, hoặc BKAI được thêm làm thành viên quản trị.
- **Build:** `npm run build` sinh `.output/server/wrangler.json`, trong đó:
  - `name: doquyen1909-bkai-website`. Worker tên này chưa tồn tại; khi deploy production nên truyền `--name` rõ ràng.
  - `nodejs_compat`.
  - Static assets binding `ASSETS`.
- **Biến môi trường và secret:**

| Biến | Loại | Dùng ở | Dev hiện tại | Production cần |
|---|---|---|---|---|
| `VITE_CONTACT_ENDPOINT` | Biến build (đóng gói vào JS phía client) | Form Đăng ký khảo sát | **Chưa đặt**: gửi form luôn báo lỗi | URL endpoint thật do BKAI cung cấp |
| `SITE_PASSWORD`, `SITE_USER` | Secret Worker (tuỳ chọn) | Khoá xem thử bằng Basic Auth | Không đặt | **Không đặt** (nếu đặt, toàn site đòi mật khẩu) |
| GA4 Measurement ID | Chưa có trong code | — | — | Do BKAI cung cấp (mục 3) |

- **Custom domain:** để gắn `bkaitech.vn` vào Worker, zone `bkaitech.vn` phải được quản lý trong Cloudflare. Hiện nameserver là **PA Vietnam** (`ns1.pavietnam.vn`, `ns2.pavietnam.vn`, `nsbak.pavietnam.net`). Xem mục 4, bước B.

### DNS hiện tại – bản ghi phải giữ nguyên

Đọc công khai qua DNS ngày 15/12/2026:

| Tên | Loại | Giá trị | Vai trò | Hành động khi chuyển |
|---|---|---|---|---|
| `bkaitech.vn` | MX 1 | `aspmx.l.google.com` | Email Google Workspace | **Giữ nguyên** |
| `bkaitech.vn` | MX 5 | `alt1.aspmx.l.google.com`, `alt2.aspmx.l.google.com` | Email | **Giữ nguyên** |
| `bkaitech.vn` | MX 10 | `alt3.aspmx.l.google.com`, `alt4.aspmx.l.google.com` | Email | **Giữ nguyên** |
| `bkaitech.vn` | TXT | `v=spf1 include:_spf.google.com ~all` | SPF | **Giữ nguyên** |
| `google._domainkey.bkaitech.vn` | TXT | `v=DKIM1; k=rsa; p=MIIBIjAN…` (2 chuỗi) | DKIM Google | **Giữ nguyên**, chép đầy đủ cả 2 phần |
| `bkaitech.vn` | TXT | `google-site-verification=hDGJ9xkA…` | Xác minh Google (có thể là Search Console hoặc Workspace) | **Giữ nguyên** |
| `mail.bkaitech.vn` | CNAME | `ghs.googlehosted.com` | Link webmail Google | **Giữ nguyên** (DNS only, không proxy) |
| `_dmarc.bkaitech.vn` | TXT | **Không có** | DMARC | Không bắt buộc cho website. Nên bổ sung sau khi BKAI đồng ý (bắt đầu `p=none`) |
| `bkaitech.vn` | A | `45.119.87.158` | Website cũ | Thay bằng Custom Domain của Worker **lúc cut-over** |
| `www.bkaitech.vn` | A | `45.119.87.158` | Website cũ | Thay bằng Custom Domain của Worker **lúc cut-over** |

> Bảng trên chỉ gồm các bản ghi tra được công khai. Trước khi chuyển nameserver phải **xuất toàn bộ zone** từ trang quản trị PA Vietnam, vì có thể còn bản ghi khác như subdomain, `_acme-challenge`, SRV hay xác minh dịch vụ khác.

### Kết quả các giai đoạn trước

- **SEO/GEO:**
  - Canonical, hreflang, sitemap, JSON-LD và noindex trên dev: PASS.
  - Có 44 test tự động.
  - Chi tiết trong `BKAI_SEO_GEO_AUDIT.md` mục 6–9.
- **Performance:** đã chốt.
  - Desktop: 87–95.
  - Mobile: 70–80, LCP 3,8–5,3 s.
  - Giới hạn được chấp nhận vì design lock: video hero, chữ tách ký tự, hiệu ứng hiện dần.
- **Form, tracking, Search Console:** chưa có, chờ thông tin BKAI.

---

## 2. Checklist trước go-live

Ký hiệu: ☑ đã xong và có bằng chứng · ☐ chưa xong · ⛔ cần BKAI.

### Mã nguồn và nội dung

- ☑ Build, typecheck và 45 test qua (commit `469a3d6`).
- ☑ URL VI giữ nguyên, có thêm bản EN tại `/en/...`.
- ☑ Canonical tuyệt đối theo `https://bkaitech.vn`.
- ☑ hreflang hai chiều; sitemap 20 URL; robots.txt có dòng Sitemap.
- ☑ Trang 404 trả HTTP 404, có title theo ngôn ngữ.
- ⛔ BKAI duyệt Content Audit (119 mục) – xem mục 3.4.
- ⛔ BKAI quyết định 9 lỗi tương phản ở timeline “Hành trình” – xem mục 3.5.
- ⛔ BKAI chọn ảnh chia sẻ mạng xã hội – xem mục 3.6.
- ☐ Push nhánh và tag lên GitHub (sau khi BKAI duyệt).

### Form và tracking

- ⛔ Endpoint form production và người nhận lead.
- ☐ Bổ sung chống spam: honeypot ẩn và giới hạn tần suất ở endpoint; Cloudflare Turnstile tuỳ chọn.
- ☐ Bổ sung câu đồng ý xử lý dữ liệu cá nhân và link chính sách (theo Nghị định 13/2023/NĐ-CP). Cần BKAI cung cấp văn bản: đây là thay đổi nội dung nên chưa thực hiện.
- ⛔ GA4 Measurement ID; gắn sự kiện `generate_lead`.
- ⛔ Quyền Search Console.

### Hạ tầng

- ⛔ Quyền quản trị DNS (PA Vietnam) và tài khoản Cloudflare của BKAI.
- ☐ Xuất và lưu toàn bộ zone DNS hiện tại.
- ☐ Backup website cũ (mục 5).
- ☐ Tạo Worker production, đặt biến môi trường, deploy lên `*.workers.dev` của tài khoản BKAI để kiểm tra trước.
- ☐ Hạ TTL bản ghi A của `@` và `www` xuống 300 giây, ít nhất 24 giờ trước cut-over.
- ☐ Lập bảng redirect URL cũ → URL mới (mục 4, bước A3).

---

## 3. Thông tin và quyền truy cập cần BKAI cung cấp

| # | Hạng mục | Cần cung cấp | Dùng để |
|---|---|---|---|
| 1 | DNS | Tài khoản quản trị tên miền tại PA Vietnam (hoặc người thao tác cùng) | Xuất zone, đổi nameserver hoặc bản ghi |
| 2 | Cloudflare | Tài khoản Cloudflare đứng tên BKAI, hoặc mời người phát triển làm Administrator | Tạo zone, Worker production, custom domain, HTTPS |
| 3 | Máy chủ website cũ | SSH/FTP hoặc control panel của `45.119.87.158`, quyền xuất database nếu có | Backup, lấy danh sách URL cũ để redirect, giữ máy chủ để rollback |
| 4 | Search Console | Quyền Owner, hoặc thêm người phát triển là Full user cho property `bkaitech.vn`. Cho biết bản ghi `google-site-verification` hiện có thuộc property nào | Xác minh, gửi sitemap, theo dõi index |
| 5 | GA4 | Tạo property (hoặc dùng property có sẵn), cung cấp **Measurement ID** `G-…` và quyền Editor | Gắn tracking và sự kiện `generate_lead` |
| 6 | Form | URL endpoint tiếp nhận (Google Apps Script, CRM, email service…), định dạng dữ liệu, người nhận, thời gian lưu dữ liệu | `VITE_CONTACT_ENDPOINT` và kiểm thử gửi thật |
| 7 | Chính sách dữ liệu | Văn bản đồng ý xử lý dữ liệu cá nhân và URL chính sách bảo mật (nếu có) | Câu đồng ý dưới form |
| 8 | Nội dung | Duyệt bản đề xuất trong `BKAI_Content_Audit.md` (mục 3.4) | Cập nhật nội dung EN/VI |
| 9 | Thiết kế | Quyết định về tương phản timeline (mục 3.5) | Accessibility |
| 10 | Ảnh chia sẻ | Ảnh 1200×630 chính thức hoặc đồng ý dùng ảnh hiện tại (mục 3.6) | og:image |
| 11 | Email | Đồng ý bổ sung DMARC (`p=none`, gửi báo cáo về một hộp thư) | Bảo vệ domain email. Không bắt buộc cho go-live |
| 12 | Thời điểm | Khung giờ cut-over ít truy cập; người liên hệ phía BKAI trong ngày go-live | Triển khai |

### 3.1 Phương án form Đăng ký khảo sát

Hiện trạng trong code (`src/pages/ContactPage.tsx`):

- **Validation phía client:** đủ 5 trường bắt buộc; email đúng định dạng; điện thoại theo mẫu `0` + 9 số. Mẫu này **không nhận số nước ngoài** có `+`, nên cần BKAI quyết định nếu có khách FDI.
- **Lỗi:** hiển thị dưới từng trường, focus vào trường lỗi đầu tiên, thông báo `aria-live` khi gửi xong hoặc lỗi.
- **Gửi:** `POST` JSON tới `VITE_CONTACT_ENDPOINT`. Biến này chưa đặt, nên form luôn báo lỗi.
- **Chưa có:** chống spam, giới hạn độ dài, câu đồng ý dữ liệu, sự kiện GA4.

Yêu cầu tối thiểu cho endpoint (do BKAI chọn dịch vụ):

1. Chỉ nhận `POST` từ origin `https://bkaitech.vn` (CORS), qua HTTPS.
2. Kiểm tra lại dữ liệu ở máy chủ: đủ trường, độ dài tối đa (ví dụ ghi chú ≤ 2.000 ký tự), định dạng email và điện thoại.
3. Chống spam:
   - Trường honeypot ẩn: thêm vào form, không hiển thị nên không đổi giao diện.
   - Giới hạn tần suất theo IP.
   - Tuỳ chọn Cloudflare Turnstile ở chế độ không hiển thị (cần BKAI đồng ý vì có thể hiện thử thách với một số người dùng).
4. Trả mã 2xx chỉ khi đã lưu hoặc gửi thành công; lỗi trả 4xx/5xx để form hiện thông báo lỗi.
5. Lưu dữ liệu ở nơi BKAI kiểm soát, giới hạn người truy cập, có thời hạn lưu.
6. Không ghi dữ liệu khách hàng vào log công khai hoặc vào GA4.

### 3.2 GA4 và sự kiện `generate_lead`

- Gắn `gtag.js` bằng Measurement ID do BKAI cung cấp. Script tải sau khi trang hiển thị (không chặn render).
- Gửi `gtag('event', 'generate_lead', { form_id: 'dang-ky-khao-sat', page_language: 'vi' | 'en' })` **chỉ khi** endpoint trả 2xx, tức là ngay sau `setStatus("success")`.
- **Không gửi** tên, công ty, điện thoại, email hay nội dung ghi chú. Không đưa thông tin cá nhân vào URL.
- Đánh dấu `generate_lead` là Key event trong GA4.
- Chỉ tải GA4 trên host `bkaitech.vn`, không tải trên dev, để dữ liệu không bị lẫn.
- Chính sách cookie hoặc đồng ý theo dõi: BKAI quyết định (luật Việt Nam chưa bắt buộc banner như GDPR, nhưng Nghị định 13 yêu cầu thông báo xử lý dữ liệu).

### 3.3 Google Search Console

- Ưu tiên **Domain property** `bkaitech.vn`, xác minh bằng bản ghi TXT DNS. Bao trùm cả `www` và `http`.
- Đã có một bản ghi `google-site-verification`. Cần BKAI xác nhận nó thuộc tài khoản nào trước khi thêm bản ghi mới.
- Sau go-live:
  - Gửi `https://bkaitech.vn/sitemap.xml`.
  - Dùng URL Inspection cho `/`, `/en`, `/giai-phap`, `/en/giai-phap`.
  - Theo dõi báo cáo Pages, hreflang và Core Web Vitals.

### 3.4 Nội dung VI–EN và metadata còn cần duyệt

Nguồn: `BKAI_Content_Audit.md`, gồm 119 mục ở phần B.

| Nhóm | Trạng thái |
|---|---|
| Title và description VI/EN của 5 trang | **Đã áp dụng** theo đề xuất SEO trong Content Audit (GĐ1). Cần BKAI xác nhận lại bản cuối |
| Title và description bài viết | Dùng tiêu đề và trích đoạn bài hiện có; chưa có bản biên tập riêng |
| Thuật ngữ EN không thống nhất (digitize/digitalize, survey/assessment, deployment/implementation, enterprise/business) | **Chờ duyệt** |
| Bản EN thêm ý không có trong bản VI (“SLA”, “trusted by”, “proven”, “measurable”, “real metrics”, “Absolutely”) | **Chờ duyệt** |
| Chữ cố định chưa dịch | Breadcrumb “Trang chủ” **đã sửa** (GĐ1). Copyright tiếng Anh ở bản VI và aria-label Play/Pause **chờ duyệt** |
| Thông báo lỗi form theo nhãn trường cũ | **Chờ duyệt** |
| Mục cần BKAI xác nhận trước khi sửa (phần C): số liệu “>99.8%”, alt “Logo đối tác”, tên CTA thống nhất (“Request an Assessment”), link “Giải pháp” ở bước 02 dẫn sang Công nghệ, “TƯ VẤN 24/7” và “12 giờ” | **Chờ xác nhận** |
| Chữ nằm trong ảnh | Chưa audit |

### 3.5 Chín lỗi tương phản (color-contrast)

- **Vị trí:** cả 9 lỗi nằm ở timeline **Hành trình** trên trang chủ (`#hanh-trinh`). Mỗi mốc 2019, 2025 và 2026 có 3 phần tử: số năm, tiêu đề và đoạn mô tả.
- **Nguyên nhân:** các mốc chưa được cuộn tới được làm mờ có chủ đích (hiệu ứng scroll storytelling). Lighthouse đo lúc mới tải trang nên cả 3 mốc đều đang mờ. Mốc đang active đạt tương phản.

| # | Phần tử | Màu chữ (khi mờ) | Nền | Tỉ lệ | Yêu cầu |
|---|---|---|---|---|---|
| 1, 4, 7 | Số năm 48px | `#959eb2` | `#f0f5ff` | 2,45 | ≥ 3,0 (chữ lớn) |
| 2, 5, 8 | Tiêu đề 24px | `#959bab` | `#f0f5ff` | 2,54 | ≥ 3,0 |
| 3, 6, 9 | Mô tả 17px | `#b4bbc8` | `#f0f5ff` | 1,76 | ≥ 4,5 |

- **Ảnh đánh dấu** (khung đỏ có số; số thứ tự trong ảnh đếm riêng theo những mốc đang mờ tại thời điểm chụp):
  - `docs/production-readiness/color-contrast-mobile.png`
  - `docs/production-readiness/color-contrast-mobile-en.png`
  - `docs/production-readiness/color-contrast-desktop.png`
- **Hướng xử lý (chưa thực hiện, cần BKAI chọn):**
  1. Giữ nguyên và chấp nhận (nội dung vẫn đọc được khi cuộn tới).
  2. Tăng độ đậm của trạng thái mờ, ví dụ opacity tối thiểu cao hơn, để đạt 3:1 / 4,5:1. Hiệu ứng tương phản giữa các mốc sẽ nhẹ hơn.

### 3.6 Ảnh chia sẻ mạng xã hội hiện tại

| Trang | og:image | Kích thước | Nhận xét |
|---|---|---|---|
| 5 trang chính (VI/EN) | `https://bkaitech.vn/video/hero-poster.jpg` | 1280×720, JPG 56 KB | Tỉ lệ 16:9; Facebook/LinkedIn hiển thị 1,91:1 nên cắt nhẹ trên/dưới. Là khung hình video, không có logo hay chữ |
| Bài viết | Ảnh bìa bài, dạng **WebP** (từ GĐ2) | Đến 1600 px | Facebook và X hỗ trợ WebP; **Zalo và một số ứng dụng nhắn tin có thể không hiển thị WebP**. Nên đổi og:image bài viết sang bản JPG gốc (thay đổi kỹ thuật, không đổi giao diện) – đề xuất làm trước go-live nếu BKAI đồng ý |

- URL og:image trỏ tới `bkaitech.vn`, nên chỉ hoạt động sau go-live.
- Sau go-live kiểm tra bằng Facebook Sharing Debugger và LinkedIn Post Inspector.

---

## 4. Quy trình triển khai production theo thứ tự

### A. Chuẩn bị (T−7 đến T−1)

1. **Chốt nội dung:** BKAI duyệt Content Audit, tương phản và ảnh chia sẻ. Áp dụng các thay đổi đã duyệt trên nhánh, chạy lại test, deploy dev để BKAI xem lần cuối.
2. **Tích hợp:** nhận endpoint và Measurement ID; thêm GA4, honeypot và câu đồng ý dữ liệu. Kiểm thử gửi form thật trên dev (dữ liệu thử có ghi “TEST”), GA4 tắt trên dev.
3. **Bảng redirect:** lấy danh sách URL đang được index của site cũ (Search Console → Pages, hoặc sitemap và log máy chủ cũ). Mọi URL cũ có nội dung tương đương phải 301 sang URL mới; thêm vào Worker như `/ve-bkai` đã làm. URL không có tương đương thì để 404.
4. **Backup** website cũ và DNS (mục 5).
5. **Cloudflare:**
   - Tạo zone `bkaitech.vn` trên tài khoản BKAI. Cloudflare quét bản ghi; **đối chiếu với bản xuất zone từ PA Vietnam, bổ sung bản ghi thiếu**.
   - MX, TXT và `mail` để **DNS only** (mây xám).
   - Bản ghi A `@` và `www` tạm trỏ `45.119.87.158` (website cũ), để khi đổi nameserver chưa có gì thay đổi về nội dung.
6. **Worker production:**
   - Build với `VITE_CONTACT_ENDPOINT` của production.
   - `wrangler deploy --config .output/server/wrangler.json --name bkai-website` trên tài khoản BKAI.
   - Kiểm tra bản `*.workers.dev` của Worker production (vẫn noindex vì không phải host `bkaitech.vn`).
   - **Không** đặt `SITE_PASSWORD`.
7. **Hạ TTL** của `@` và `www` xuống 300 giây trước ít nhất 24 giờ.

### B. Chuyển nameserver (T−3 đến T−1, chưa đổi website)

8. Đổi nameserver tại PA Vietnam sang 2 nameserver Cloudflare cấp cho zone.
9. Chờ zone “Active” (thường vài giờ, tối đa 24–48 giờ).
10. Kiểm tra email:
    - Gửi và nhận thử Gmail ↔ `@bkaitech.vn`.
    - `nslookup -type=MX bkaitech.vn` và `nslookup -type=TXT google._domainkey.bkaitech.vn` qua `1.1.1.1` và `8.8.8.8` phải ra **đúng như bảng ở mục 1**.
    - Website cũ vẫn chạy bình thường qua Cloudflare.

> **Phương án thay thế nếu BKAI không muốn chuyển nameserver:** giữ DNS ở PA Vietnam, dùng Cloudflare for SaaS hoặc partial (CNAME) setup. Cách này cần gói trả phí hoặc cấu hình phức tạp hơn, nên chọn trước bước 8.

### C. Cut-over (ngày go-live, khung giờ ít truy cập)

11. SSL/TLS ở chế độ **Full (strict)**; bật **Always Use HTTPS** và **Automatic HTTPS Rewrites**; HSTS **chưa bật** (bật sau 28 ngày ổn định).
12. Workers → `bkai-website` → Settings → Domains & Routes:
    - Thêm **Custom Domain** `bkaitech.vn` và `www.bkaitech.vn`.
    - Cloudflare tự thay bản ghi A của hai host này và cấp chứng chỉ.
13. Ngay lập tức chạy kiểm thử ở mục 6. Có lỗi nghiêm trọng thì rollback theo mục 5.3.
14. **Không** xoá máy chủ cũ.

### D. Sau cut-over (T+0 đến T+1)

15. Search Console:
    - Gửi sitemap.
    - URL Inspection các trang chính.
    - Nếu property cũ là URL-prefix, giữ để theo dõi.
16. Kiểm tra GA4 Realtime: có page_view; gửi một form thật thì có `generate_lead`.
17. Kiểm tra ảnh chia sẻ bằng Facebook Sharing Debugger.

---

## 5. Backup và rollback

### 5.1 Backup trước go-live

| Đối tượng | Cách backup | Lưu ở |
|---|---|---|
| Zone DNS | Xuất file zone (hoặc chụp toàn bộ danh sách bản ghi) từ PA Vietnam; sau khi tạo zone Cloudflare, export thêm từ Cloudflare | Thư mục dự án BKAI và nơi lưu trữ nội bộ |
| Website cũ | Nén toàn bộ thư mục web và cấu hình Apache/vhost; dump database nếu có; ghi lại phiên bản PHP/CMS | Máy chủ cũ và một bản ngoài máy chủ |
| Danh sách URL cũ | Xuất sitemap cũ, danh sách URL từ Search Console | Dùng cho bảng redirect và đối chiếu |
| Website mới | Tag git `phase2.1-final-optimization` (và tag release khi go-live). Push lên GitHub; Cloudflare lưu lịch sử version của Worker | GitHub, Cloudflare |

### 5.2 Điểm khôi phục của website mới

- **Mã nguồn:** `git checkout <tag>` rồi build và deploy lại.
- **Worker:** Cloudflare Dashboard → Worker → Deployments → **Rollback** về version trước, hoặc `wrangler rollback --name bkai-website`. Mất vài giây, không đụng DNS.

### 5.3 Rollback về website cũ

Dùng khi lỗi nghiêm trọng: site trắng, form không gửi được mà không khắc phục được trong 30 phút, hoặc mất email.

1. Workers → `bkai-website` → Domains & Routes → **xoá Custom Domain** `bkaitech.vn` và `www.bkaitech.vn`.
2. DNS Cloudflare: tạo lại bản ghi A `@` và `www` → `45.119.87.158` (proxied hoặc DNS only như trước).
3. Với TTL 300 giây, người dùng về lại site cũ trong khoảng 5–10 phút.
4. Email không bị ảnh hưởng vì MX, SPF và DKIM không đổi trong toàn bộ quy trình.
5. **Rollback nameserver** về PA Vietnam chỉ khi chính Cloudflare có sự cố. Thời gian lan truyền có thể tới 24–48 giờ, vì vậy giữ zone PA Vietnam nguyên trạng trong ít nhất 28 ngày.

---

## 6. Kiểm thử ngay sau go-live

| # | Kiểm tra | Cách làm | Kết quả mong đợi |
|---|---|---|---|
| 1 | Trang chính VI/EN | `curl -I` 10 URL | 200, **không** có `x-robots-tag` |
| 2 | Canonical, hreflang, `html lang` | Xem nguồn HTML | Đúng như phụ lục F của audit |
| 3 | www | `curl -I https://www.bkaitech.vn/giai-phap` | 301 → `https://bkaitech.vn/giai-phap` |
| 4 | HTTP | `curl -I http://bkaitech.vn` | 301 → `https://bkaitech.vn/` |
| 5 | Dấu `/` cuối | `curl -I https://bkaitech.vn/lien-he/` | 301 → `/lien-he` |
| 6 | Redirect URL cũ | Chạy toàn bộ bảng redirect | 301 đúng đích, không chuỗi redirect |
| 7 | 404 | `/khong-co`, `/en/khong-co` | 404, title theo ngôn ngữ, `x-robots-tag: noindex` |
| 8 | robots.txt, sitemap.xml | `curl` | 200; robots không chặn; sitemap 20 URL, không noindex |
| 9 | JSON-LD | Google Rich Results Test cho `/`, `/giai-phap`, một bài viết | Organization, Service, BreadcrumbList, Article hợp lệ |
| 10 | Chứng chỉ | Trình duyệt và SSL Labs | Hợp lệ cho `bkaitech.vn` và `www` |
| 11 | Form | Gửi một yêu cầu thật có ghi “TEST” | Thông báo thành công; dữ liệu đến đúng nơi; GA4 có `generate_lead`; payload GA4 không có thông tin cá nhân |
| 12 | Email | Gửi và nhận thử với `@bkaitech.vn` | Bình thường |
| 13 | Giao diện | Desktop và mobile, VI/EN, 5 trang | Giống dev; video tự phát; animation chạy |
| 14 | Demo vẫn noindex | `curl -I` URL dev | Còn `x-robots-tag: noindex, nofollow` |

---

## 7. Kế hoạch theo dõi sau go-live

### Sau 7 ngày

- **Search Console:**
  - Sitemap được đọc thành công.
  - Báo cáo Pages: các URL mới được phát hiện hoặc index.
  - Không có lỗi “Alternate page with proper canonical” bất thường, lỗi hreflang hay soft 404.
- **URL cũ:** đã được ghi nhận redirect, không 404 hàng loạt.
- **GA4:**
  - Có traffic hằng ngày; `generate_lead` khớp số form thực nhận.
  - Không có thông tin cá nhân trong báo cáo.
- **Email:** không có phản ánh mất thư.
- **Kỹ thuật:** log lỗi Worker trong Cloudflare (Workers → Logs) không có lỗi 5xx lặp lại.

### Sau 14 ngày

- **Index:** số trang được index tăng; bản EN bắt đầu xuất hiện cho truy vấn tiếng Anh.
- **Hiệu quả tìm kiếm:** so sánh lượt hiển thị, nhấp chuột và vị trí với 14 ngày trước go-live. Mức giảm tạm thời trong 2–4 tuần là bình thường khi đổi cấu trúc site.
- **Form:** tỉ lệ gửi thành công (lead thực nhận / lượt mở trang Liên hệ); các trường hay bị lỗi validation.
- **Rich results:** báo cáo Enhancements (Breadcrumb, Article) không có lỗi.

### Sau 28 ngày

- **Core Web Vitals:** báo cáo dữ liệu thực tế trong Search Console (CrUX: LCP, INP, CLS) nếu đủ lượng truy cập. Đối chiếu với các giới hạn Performance đã chấp nhận (mục 8 của audit).
- **Bảo mật và hạ tầng:**
  - Bật HSTS (bắt đầu `max-age=86400`, tăng dần) nếu không có sự cố HTTPS.
  - Cân nhắc DMARC `p=none` nếu BKAI đồng ý.
- **Website cũ:** quyết định ngừng máy chủ cũ và nameserver PA Vietnam (giữ backup).
- **Tổng kết:** cập nhật `BKAI_SEO_GEO_AUDIT.md` cho các tiêu chí NOT VERIFIED: P-05, R-03, R-06 đến R-09…
