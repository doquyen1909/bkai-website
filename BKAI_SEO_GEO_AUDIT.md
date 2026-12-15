# BKAI – Technical SEO & GEO Audit (trước go-live bkaitech.vn)

- **Ngày kiểm thử:** 15/12/2026
- **Môi trường:** https://bkai-website-dev.bkaiweb-demo.workers.dev/ (Cloudflare Workers, bản build nhánh `feat/iot-showcase-redesign`, version `2d09d22a`)
- **Phạm vi:** 6 route (`/`, `/giai-phap`, `/cong-nghe`, `/hoat-dong`, `/hoat-dong/{slug}` × 5, `/lien-he`), route chuyển hướng `/ve-bkai`, robots, sitemap, 404, bản EN.
- **Không chỉnh sửa source code, nội dung, giao diện hay animation trong bước audit này.**

## Phương pháp và nguồn

| Nguồn | Trạng thái truy cập | Cách dùng |
|---|---|---|
| Google Search Central (crawling/indexing, canonical, hreflang/localized versions, structured data, sitemaps, site moves with URL changes, JavaScript SEO, soft 404) và web.dev (Core Web Vitals, LCP, CLS, INP) | Dùng theo kiến thức tài liệu chính thức; không trích dẫn nguyên văn | Tiêu chí ưu tiên khi các nguồn khác nhau |
| expro.vn – Thiết kế web chuẩn SEO | Truy cập được (HTTP 200) | Đối chiếu nhóm tiêu chí: tên miền/hosting, HTML/Schema, URL/meta, sitemap, Core Web Vitals, GEO, đo lường |
| seodao.vn – Thiết kế website chuẩn SEO/GEO | Truy cập được (HTTP 200) | Đối chiếu: entity và schema từ đầu, technical SEO, kiểm tra trước go-live, đo lường sau go-live |
| voc.vn – 12 tiêu chí nghiệm thu | Truy cập được (HTTP 200) | Đối chiếu: redirect map khi đổi URL, không chỉ tối ưu điểm Lighthouse; bài viết này cũng nêu llms.txt/FAQPage không phải điều kiện bắt buộc |

**Công cụ kiểm thử:** `curl` (status, header, HTML server trả về, không chạy JavaScript), Lighthouse 12 (headless Chrome, mobile mặc định và preset desktop), trình duyệt tích hợp (đo tràn ngang ở viewport 375px), đọc source repo.

**Quy ước:**
- **PASS** chỉ khi có bằng chứng kiểm thử.
- **NOT VERIFIED** khi không thể kiểm tra từ phía này, ví dụ cần quyền GSC, GA4 hoặc dữ liệu người dùng thật.
- **P0:** bắt buộc trước go-live. **P1:** nên xong trước go-live. **P2:** tối ưu sau go-live.

---

## Tóm tắt

> Cột trạng thái trong các bảng 1–5 đã được cập nhật sau **Giai đoạn 1 (15/12/2026)**, đánh dấu “(GĐ1)”. Cột “Hiện trạng/Bằng chứng” giữ nguyên mô tả lúc audit để đối chiếu; bằng chứng sau thay đổi ở mục **6. Kết quả Giai đoạn 1**.

**Giai đoạn 3 (15/12/2026):** chỉ chuẩn bị production, không đổi trạng thái tiêu chí. Phân loại 14 tiêu chí chưa PASS ở mục 9; phương án chi tiết trong `BKAI_PRODUCTION_READINESS.md`.

**Sau Giai đoạn 2.1 (15/12/2026):** Technical SEO 19/1/0 · Song ngữ 5/0/0 · GEO 8/0/1 · Performance & Accessibility 9/4/1 · Production 4/2/5 → **Tổng 45 PASS, 7 FAIL, 7 NOT VERIFIED** (59). Chi tiết ở mục 8.

**Sau Giai đoạn 2 (15/12/2026):** Technical SEO 18/2/0 · Song ngữ 5/0/0 · GEO 8/0/1 · Performance & Accessibility 9/4/1 · Production 4/2/5 → **Tổng 44 PASS, 8 FAIL, 7 NOT VERIFIED** (59). Chi tiết ở mục 7.

**Sau Giai đoạn 1:**

| Nhóm | PASS | FAIL | NOT VERIFIED |
|---|---|---|---|
| 1. Technical SEO | 18 | 2 | 0 |
| 2. SEO song ngữ | 5 | 0 | 0 |
| 3. GEO | 8 | 0 | 1 |
| 4. Performance & Accessibility | 6 | 6 | 2 |
| 5. Production readiness | 4 | 2 | 5 |
| **Tổng (59)** | **41** | **10** | **8** |

**Lúc audit ban đầu (15/12/2026):**

| Nhóm | PASS | FAIL | NOT VERIFIED |
|---|---|---|---|
| 1. Technical SEO | 11 | 9 | 0 |
| 2. SEO song ngữ | 0 | 5 | 0 |
| 3. GEO | 3 | 5 | 1 |
| 4. Performance & Accessibility | 6 | 6 | 2 |
| 5. Production readiness | 2 | 5 | 4 |

**Việc P0 trước khi go-live:**
1. Bản EN không có URL riêng. Ngôn ngữ chỉ đổi qua localStorage phía client, nên Google chỉ index được bản VI.
2. Không có `canonical`, `hreflang`, `sitemap.xml`, `og:image`.
3. Không có schema (JSON-LD). Website cũ đang có `LocalBusiness` và `Service`, nên go-live như hiện tại là mất schema đang có.
4. Domain demo `*.workers.dev` đang cho phép index (robots `Allow: /`, không có `noindex`). Domain này sẽ cạnh tranh với production.
5. Chưa có GA4, Search Console và conversion tracking. Cần xác nhận form Liên hệ có endpoint thật ở môi trường production.
6. `www.bkaitech.vn` trả 200, không chuyển về `bkaitech.vn`, nên đang có hai bản trùng.

---

## 1. Technical SEO

| ID | Hạng mục | Tiêu chí nghiệm thu | Hiện trạng | Bằng chứng | PASS/FAIL/NOT VERIFIED | Mức ưu tiên | Đề xuất xử lý |
|---|---|---|---|---|---|---|---|
| T-01 | Rendering | Nội dung chính có sẵn trong HTML server trả về, không phụ thuộc JavaScript | Server-side rendering (TanStack Start trên Cloudflare Workers). HTML có đầy đủ heading, đoạn văn, link | `curl /` trả 79 KB HTML có H1, 6 H2 và nội dung các section; `/giai-phap` 48 KB, có 14 H3 | PASS | — | Giữ SSR |
| T-02 | HTTP status | Các trang hợp lệ trả 200 | 6 route và bài viết đều 200 | `/`, `/giai-phap`, `/cong-nghe`, `/hoat-dong`, `/lien-he`, `/hoat-dong/dau-moc-…` → 200 | PASS | — | — |
| T-03 | Trang 404 | URL không tồn tại trả HTTP 404 (không soft 404) và có giao diện điều hướng | Trả 404, có H1 “404”, link về các trang chính | `/khong-ton-tai` → 404, 18 KB, có nav và footer | PASS | — | Đề xuất thêm `noindex` cho trang lỗi (P2) |
| T-04 | Trang 404 – metadata | Trang 404 có title riêng | Title của 404 trùng title mặc định “BKAI – Giải pháp công nghệ cho nhà máy” | HTML `/khong-ton-tai` | PASS (GĐ2.1) | P2 | Đặt title riêng, ví dụ “Không tìm thấy trang – BKAI”, kèm `noindex` |
| T-05 | Title | Mỗi trang có title riêng, có thương hiệu, độ dài hợp lý | 5 trang và bài viết có title riêng | Xem phụ lục A | PASS | — | Chỉ nội dung VI; xem nhóm 2 |
| T-06 | Meta description | Mỗi trang có description riêng | Có cho mọi trang; bài viết dùng excerpt | Phụ lục A | PASS | — | Description `/cong-nghe` và `/lien-he` chưa khớp nội dung đã chốt (đã ghi trong BKAI_Content_Audit.md, mục SEO); cập nhật khi chốt bản audit nội dung |
| T-07 | Canonical | Mỗi trang có `rel="canonical"` tuyệt đối trỏ về URL production | Không có canonical ở bất kỳ trang nào | `grep rel="canonical"` = 0 trên 7 trang | PASS (GĐ1) | P0 | Thêm canonical tự tham chiếu theo domain `https://bkaitech.vn` cho từng route và từng bài viết |
| T-08 | Open Graph | Có `og:title`, `og:description`, `og:type`, `og:url`, `og:image` | Có title, description, type. **Thiếu `og:url` và `og:image`**. Twitter card khai báo `summary_large_image` nhưng không có ảnh | HTML `/`: chỉ có 3 thẻ og | PASS (GĐ1) | P1 | Thêm `og:image` (1200×630) cho trang chủ, các trang và ảnh bìa cho bài viết; thêm `og:url`, `og:locale` (`vi_VN` / `en_US`), `og:site_name` |
| T-09 | H1 | Mỗi trang đúng một H1, mô tả nội dung trang | Mỗi trang có 1 H1 | Phụ lục B | PASS | — | — |
| T-10 | Heading tách ký tự do animation | Văn bản heading đọc được, không bị lặp hoặc tách ký tự | Heading animation dùng 2 lớp: `<span class="sr-only">` chứa câu đầy đủ, và một bản `aria-hidden` tách từng ký tự trong `<span>`. Crawler đọc text thô sẽ thấy câu lặp hai lần và chuỗi ký tự rời, ví dụ H1 trang chủ thành “Xây dựng nền tảngXây dựng nền tảng…” | `curl /`: H1 có 203 `<span>` một ký tự; mọi H2 đều lặp (“Bài toán Bài toán vận hànhvận hành”). Google xử lý được `aria-hidden` ở mức hiển thị nhưng không cam kết bỏ qua khi lấy text | PASS (GĐ1) | P1 | Giữ nguyên animation, chỉ đổi cách render: để text đầy đủ một lần trong heading, phần tách ký tự là lớp trang trí đặt ngoài nội dung text (pseudo-element/`aria-hidden` ngoài thẻ heading) hoặc chỉ tách ký tự phía client sau khi hydrate |
| T-11 | Thứ bậc heading | H2 → H3 không nhảy cấp, không có heading rỗng | `/lien-he` không có H3; `/hoat-dong/{slug}` có 2 `<nav>`; không thấy nhảy cấp | Phụ lục B | PASS | — | — |
| T-12 | Semantic HTML | Có `header`, `nav`, `main`, `footer`; breadcrumb là `<nav aria-label>` | Có `main`, `nav`, `footer`; breadcrumb là `<nav aria-label="Breadcrumb">` ở trang con | HTML mọi trang: main=1, footer=1 | PASS | — | — |
| T-13 | Breadcrumb | Breadcrumb hiển thị đúng ngôn ngữ và có schema BreadcrumbList | Breadcrumb trong `PageHero` hardcode “Trang chủ” (hiện tiếng Việt ở bản EN). Không có BreadcrumbList | `src/components/site/Blocks.tsx:44`; không có JSON-LD | PASS (GĐ1) | P1 | Dùng `t.common.home`; thêm BreadcrumbList cho trang con và bài viết |
| T-14 | robots.txt | Có robots.txt hợp lệ, khai báo Sitemap | Có, `Allow: /` cho mọi bot. **Không có dòng `Sitemap:`** | `curl /robots.txt` (160 byte) | PASS (GĐ1) | P0 | Production: thêm `Sitemap: https://bkaitech.vn/sitemap.xml`. Môi trường demo: xem P-07 |
| T-15 | sitemap.xml | Có sitemap XML liệt kê mọi URL index được (VI và EN) | Không có | `/sitemap.xml` → 404 | PASS (GĐ1) | P0 | Sinh sitemap tự động gồm 5 trang và 5 bài, cả hai ngôn ngữ, có `xhtml:link hreflang`, `lastmod` theo ngày bài |
| T-16 | Index/noindex | Trang cần index không có `noindex`; header không chặn | Không có `meta robots` hay `X-Robots-Tag` | Header và HTML 7 trang | PASS | — | — |
| T-17 | Redirect | Redirect vĩnh viễn dùng 301/308; không có chuỗi redirect | `/ve-bkai` → 307 (tạm thời) về `/#gioi-thieu`. URL có dấu `/` cuối (`/lien-he/`) → 307 | `curl -I` | PASS (GĐ1) | P1 | Đổi sang 301/308 cho `/ve-bkai` và cho chuẩn hoá trailing slash. Lưu ý fragment `#` không được Google tính, đích thực tế là `/` |
| T-18 | Alt text | Ảnh nội dung có alt mô tả; ảnh trang trí `alt=""` | Không ảnh nào thiếu thuộc tính alt. Ảnh trang trí (cờ ngôn ngữ, ảnh nền PageHero) để `alt=""`. Một logo khách hàng có alt chung “Logo đối tác”; alt ảnh 2 của BKAI-IoT trùng ảnh 1 | `/`: 63 ảnh, 0 thiếu alt, 4 alt rỗng (trang trí); Content Audit mục alt | PASS | P2 | Sửa 2 alt chưa chính xác (đã nêu trong Content Audit) |
| T-19 | Internal link | Trang chính liên kết qua `<a href>` thật, không chỉ bằng JS | Header/footer có link thật tới 5 trang; `/hoat-dong` link tới 5 bài; bài viết link “liên quan” | `/hoat-dong`: 21 href nội bộ gồm 5 slug bài | PASS | — | P2: thêm link ngữ cảnh giữa Giải pháp ↔ Công nghệ ↔ bài viết liên quan |
| T-20 | HTTPS | HTTP chuyển về HTTPS | Domain dev `http://` trả 200 (không ép HTTPS). Production cũ: `http://bkaitech.vn` → 301 HTTPS | `curl -I http://…workers.dev/` → 200 | FAIL | P1 | Bật “Always Use HTTPS” trên domain production |

## 2. SEO song ngữ (VI / EN)

| ID | Hạng mục | Tiêu chí nghiệm thu | Hiện trạng | Bằng chứng | PASS/FAIL/NOT VERIFIED | Mức ưu tiên | Đề xuất xử lý |
|---|---|---|---|---|---|---|---|
| L-01 | URL độc lập | Mỗi ngôn ngữ có URL riêng, ví dụ `/` và `/en/` (Google khuyến nghị URL riêng, không dựa cookie hay script) | Không có. Ngôn ngữ lưu trong `localStorage`, SSR luôn render tiếng Việt | `src/lib/i18n.tsx:30-51`; `/en` → 404; `/?lang=en` trả HTML tiếng Việt | PASS (GĐ1) | P0 | Thêm tiền tố `/en/…` cho toàn bộ route (giữ VI ở gốc để không đổi URL hiện có); nút chuyển ngôn ngữ là link sang URL tương ứng |
| L-02 | Khả năng index bản EN | Googlebot nhận được HTML tiếng Anh | Không. Crawler không chạy hành vi click hay localStorage | Như L-01 | PASS (GĐ1) | P0 | Giải quyết cùng L-01 |
| L-03 | hreflang | Mỗi trang khai báo `hreflang="vi"`, `hreflang="en"`, `x-default` hai chiều | Không có | `grep hreflang` = 0 | PASS (GĐ1) | P0 | Thêm `<link rel="alternate" hreflang>` hoặc khai báo trong sitemap |
| L-04 | Metadata theo ngôn ngữ | title, description, og, `<html lang>` đúng ngôn ngữ | Mọi URL đều `lang="vi"` và meta tiếng Việt, kể cả khi người dùng chọn EN | HTML `/?lang=en` giống hệt `/` | PASS (GĐ1) | P0 | Sinh `head()` theo locale; bản EN dùng meta EN (đề xuất ở BKAI_Content_Audit.md) |
| L-05 | Canonical theo ngôn ngữ | Canonical tự tham chiếu theo từng ngôn ngữ, không trỏ EN về VI | Không có canonical | — | PASS (GĐ1) | P0 | Canonical `/en/…` trỏ về chính nó |

## 3. GEO (Search và AI Search)

| ID | Hạng mục | Tiêu chí nghiệm thu | Hiện trạng | Bằng chứng | PASS/FAIL/NOT VERIFIED | Mức ưu tiên | Đề xuất xử lý |
|---|---|---|---|---|---|---|---|
| G-01 | Truy cập của crawler/AI bot | robots không chặn bot tìm kiếm; nội dung có trong HTML | `User-agent: *` Allow; HTML SSR | T-01, T-14 | PASS | — | Quyết định chính sách cho bot AI (GPTBot, Google-Extended…) là lựa chọn kinh doanh, không bắt buộc |
| G-02 | Trích xuất nội dung | Văn bản đọc liền mạch, không bị lặp hoặc vỡ | Heading bị lặp và tách ký tự (T-10); đoạn văn và FAQ đọc được | T-10 | PASS (GĐ1) | P1 | Như T-10 |
| G-03 | Organization schema | Có `Organization` (tên pháp nhân, logo, url, email, điện thoại, địa chỉ, `sameAs`) | Không có JSON-LD. Website cũ đang có `LocalBusiness` | dev: 0 khối `ld+json`; bkaitech.vn: `@graph` LocalBusiness + Service | PASS (GĐ1) | P0 | Thêm `Organization` (hoặc `ProfessionalService` nếu muốn giữ loại doanh nghiệp địa phương) với dữ liệu đúng như footer: “Công ty Cổ phần Giải pháp Công nghệ BKAI”, contact@bkaitech.vn, (+84) 777 68 58 79, 38/8 Trần Thánh Tông, P. Tân Sơn, TP.HCM, `sameAs` trang Facebook |
| G-04 | Service schema | Dịch vụ có `Service` gắn `provider` | Không có (site cũ có 1 Service) | Như trên | PASS (GĐ1) | P1 | Thêm `Service` cho 4 nhóm giải pháp ở `/giai-phap`, dùng đúng mô tả trên trang |
| G-05 | Article schema | Bài viết có `Article`/`NewsArticle` với `headline`, `datePublished`, `image`, `author`/`publisher` | Không có. Bài có ngày đăng hiển thị | `/hoat-dong/dau-moc-…`: og:type=article, 0 JSON-LD | PASS (GĐ1) | P1 | Thêm `Article` cho 5 bài; `publisher` là Organization |
| G-06 | BreadcrumbList | Trang con có BreadcrumbList | Không có | — | PASS (GĐ1) | P1 | Như T-13 |
| G-07 | FAQ | FAQ hiển thị dạng HTML có câu hỏi/trả lời rõ ràng | FAQ ở `/lien-he` render trong HTML (câu hỏi + trả lời) | `curl /lien-he` có đủ 5 câu hỏi | PASS | — | `FAQPage` schema không còn hiển thị rich result cho đa số site doanh nghiệp theo Google; có thể thêm để mô tả cấu trúc nhưng không bắt buộc (P2) |
| G-08 | Nhất quán thông tin doanh nghiệp (NAP) | Tên, địa chỉ, điện thoại, email giống nhau ở site, schema, Google Business Profile | Site mới thống nhất “(+84) 777 68 58 79”; site cũ dùng “(+84).777.68.58.79”; tên pháp nhân và địa chỉ khớp | Footer dev, bkaitech.vn | PASS | P2 | Dùng một định dạng điện thoại trong schema (`+84777685879`). Kiểm tra Google Business Profile (nếu có) cùng định dạng |
| G-09 | Thông tin chuyên gia (E-E-A-T) | Chuyên gia được nêu tên có trang hoặc thông tin xác thực | Trang chủ mô tả nhóm chuyên gia chung; một bài nêu tên “TS. Nguyễn Thị Minh Châu”, không có thông tin hồ sơ | `posts.ts`, bài FDI | NOT VERIFIED | P2 | Nếu BKAI muốn nêu chuyên gia: bổ sung hồ sơ do BKAI cung cấp, không tự viết thêm |
| G-10 | llms.txt | Không bắt buộc | Không có | `/llms.txt` → 404 | — (không tính) | — | Không cần làm |

## 4. Performance & Accessibility

Kết quả Lighthouse 12 là **dữ liệu lab** (môi trường giả lập, máy kiểm thử). Chưa có **dữ liệu người dùng thực** (CrUX/Search Console) vì domain dev không có lưu lượng.

| ID | Hạng mục | Tiêu chí nghiệm thu | Hiện trạng | Bằng chứng | PASS/FAIL/NOT VERIFIED | Mức ưu tiên | Đề xuất xử lý |
|---|---|---|---|---|---|---|---|
| P-01 | LCP mobile (lab) | ≤ 2,5 s | Trang chủ 5,5 s (phần tử LCP là `<video>` hero); `/giai-phap` 6,8 s | Lighthouse mobile, phụ lục C | FAIL | P1 | Ưu tiên tải poster (`<link rel="preload" as="image" fetchpriority="high">`); video `preload="metadata"` thay vì `auto`; nén poster sang WebP/AVIF |
| P-02 | LCP desktop (lab) | ≤ 2,5 s | 1,8 s / 1,4 s | Phụ lục C | PASS | — | — |
| P-03 | CLS | ≤ 0,1 | 0,016 mobile, 0,003 desktop, 0 ở `/giai-phap` | Phụ lục C | PASS | — | — |
| P-04 | TBT / tương tác (lab, đại diện INP) | TBT ≤ 200 ms | Trang chủ mobile 740 ms; `/giai-phap` 200 ms; desktop ≤ 30 ms | Phụ lục C | PASS (GĐ2) | P1 | Giảm JS chính 417 KB (`index-*.js`); giảm DOM do tách ký tự (856 phần tử, nhiều `split-char`); chỉ chạy hiệu ứng tách ký tự sau khi hydrate |
| P-05 | INP thực tế | ≤ 200 ms ở p75 (CrUX) | Chưa có dữ liệu | — | NOT VERIFIED | P2 | Theo dõi báo cáo Core Web Vitals trong Search Console sau go-live |
| P-06 | Điểm Lighthouse tổng | — | Performance: trang chủ 51 (mobile) / 85 (desktop); `/giai-phap` 66 / 94. Accessibility 96, Best Practices 100, SEO 100 ở cả 4 lần chạy | Phụ lục C | FAIL (Performance mobile) | P1 | Theo P-01, P-04, P-08 |
| P-07 | Video nền | Video không chặn hiển thị, có poster, tôn trọng reduced-motion | Có poster, `muted playsInline`, tắt khi reduced-motion. `preload="auto"`, file 709 KB tải ngay | HTML `/`; `.output/public/assets` | FAIL | P1 | `preload="metadata"`; bản mobile nhẹ hơn (repo đã có `hero-mobile.mp4` 460 KB nhưng chưa dùng) |
| P-08 | Ảnh | Định dạng hiện đại, đúng kích thước, lazy-load ảnh dưới màn hình đầu | JPG/PNG 300–490 KB (logo khách hàng PNG 490 KB). Lighthouse báo `modern-image-formats`, `uses-responsive-images`, `offscreen-images`, `unsized-images` | Phụ lục C; danh sách asset | PASS (GĐ2) | P1 | Chuyển WebP/AVIF, sinh `srcset`, thêm `width/height`, nén logo khách hàng |
| P-09 | Lazy loading | Ảnh dưới màn hình đầu có `loading="lazy"` | Trang chủ 56/63 ảnh lazy; trang khác một phần | HTML | PASS | P2 | Bổ sung cho các ảnh còn lại được Lighthouse liệt kê |
| P-10 | Font | Font tự host hoặc preconnect, `font-display: swap` | Be Vietnam Pro; Lighthouse báo render-blocking resources | Phụ lục C | PASS (GĐ2) | P2 | Kiểm tra lại nguồn font và preload file woff2 dùng cho heading |
| P-11 | Caching và nén | Asset có hash được cache lâu; nén br/gzip | `Cache-Control: public, max-age=31536000, immutable`; Brotli; CDN HIT | `curl -I` CSS/JS | PASS | — | — |
| P-12 | Horizontal overflow | Không có cuộn ngang ở 375px | `scrollWidth = clientWidth = 375` trên 6 trang | Đo trong trình duyệt (iframe 375×812) | PASS | — | — |
| P-13 | Accessibility – tương phản | Không có lỗi `color-contrast` | 9 phần tử trang chủ không đạt (số liệu `text-navy` cỡ 48px, đoạn `text-muted-foreground`, H3) | Lighthouse mobile `/` | FAIL | P2 | Điều chỉnh màu do designer quyết định (không đổi trong audit) |
| P-14 | Accessibility – tổng | Lighthouse Accessibility ≥ 90 | 96 trên 4 lần chạy | Phụ lục C | PASS | — | — |

## 5. Production readiness

| ID | Hạng mục | Tiêu chí nghiệm thu | Hiện trạng | Bằng chứng | PASS/FAIL/NOT VERIFIED | Mức ưu tiên | Đề xuất xử lý |
|---|---|---|---|---|---|---|---|
| R-01 | Kiến trúc URL site cũ | Liệt kê URL có giá trị cần giữ | bkaitech.vn là website một trang: chỉ `/` trả 200. Các mục là anchor (`#gioi-thieu`, `#giai-phap`, `#quy-trinh`, `#thiet-bi`, `#khach-hang`, `#hoi-dap`, `#lien-he`…). Không có robots.txt và sitemap (404) | `curl`: `/` 200; `/robots.txt`, `/sitemap.xml`, `/lien-he`, `/en/` → 404 (Apache) | PASS (đã lập danh sách) | — | Không cần redirect ngoài trang chủ vì anchor không phải URL riêng. Bảng mapping ở phụ lục D |
| R-02 | URL mapping / 301 | URL cũ có giá trị trỏ 301 về URL mới tương ứng | `/` → `/` giữ nguyên. Ảnh site cũ (`/assets/hero-ai-core.png`…) sẽ 404 | Phụ lục D | PASS | P2 | Không bắt buộc 301 cho anchor. P2: nếu Search Console cho thấy ảnh cũ có traffic, 301 về ảnh tương đương |
| R-03 | www và non-www | Một host chuẩn, host còn lại 301 | `https://www.bkaitech.vn/` trả 200 (nội dung trùng); `http://www` → 301 về `https://www` | `curl` | NOT VERIFIED (GĐ1: đã có code) | P0 | 301 `www` → `https://bkaitech.vn` khi chuyển DNS sang Cloudflare |
| R-04 | Schema đang có | Không làm mất structured data đang có | Site cũ có LocalBusiness + Service; site mới chưa có | G-03 | PASS (GĐ1) | P0 | Làm G-03, G-04 trước khi đổi DNS |
| R-05 | Môi trường demo không cạnh tranh index | Domain demo có `noindex` hoặc chặn truy cập | `*.workers.dev` trả 200, robots `Allow: /`, không có `X-Robots-Tag` | T-14, T-16 | PASS (GĐ1) | P0 | Thêm header `X-Robots-Tag: noindex` cho mọi host khác `bkaitech.vn`, hoặc bảo vệ bằng Cloudflare Access. Không dùng robots Disallow làm biện pháp duy nhất (URL đã biết vẫn có thể được index) |
| R-06 | Google Search Console | Domain property đã xác minh; gửi sitemap sau go-live | Không thể kiểm tra quyền. Site cũ không có thẻ `google-site-verification` (có thể xác minh bằng DNS) | HTML bkaitech.vn | NOT VERIFIED | P0 | Xác minh Domain property qua DNS TXT trước khi đổi DNS; sau go-live gửi sitemap, kiểm tra URL Inspection cho `/` và `/en/` |
| R-07 | GA4 | Có GA4 đo pageview trên cả hai ngôn ngữ | Không có mã GA4/GTM trong source | `grep gtag/googletagmanager/dataLayer` trong `src` = 0 | FAIL | P0 | Thêm GA4 (qua GTM) kèm banner đồng ý cookie nếu áp dụng; tham số ngôn ngữ trang |
| R-08 | Conversion tracking | Sự kiện gửi form thành công được ghi nhận | Không có | Như R-07 | FAIL | P0 | Sự kiện `generate_lead` khi form trả thành công; đánh dấu là key event trong GA4 |
| R-09 | Form Liên hệ | Form gửi tới endpoint thật ở production | Endpoint lấy từ biến môi trường `VITE_CONTACT_ENDPOINT`; không gửi thử để tránh tạo dữ liệu thật | `src/routes/lien-he.tsx:29` | NOT VERIFIED | P0 | Xác nhận biến môi trường production và gửi thử một lần với dữ liệu test được đồng ý |
| R-10 | Bing Webmaster / sitemap ping | Đăng ký Bing (import từ GSC) | Chưa kiểm tra được | — | NOT VERIFIED | P2 | Import từ Search Console sau go-live |
| R-11 | Theo dõi sau go-live | Có checklist 2–4 tuần: Coverage, 404, CWV, truy vấn thương hiệu | Chưa có | — | NOT VERIFIED | P1 | Lập lịch kiểm tra trong Search Console sau 7, 14 và 28 ngày |

---

## Phụ lục A – Metadata hiện tại (HTML server trả về)

| URL | HTTP | Title | Meta description | og:image | canonical | hreflang | `<html lang>` |
|---|---|---|---|---|---|---|---|
| `/` | 200 | BKAI – Xây dựng nền tảng vận hành thông minh | BKAI phát triển giải pháp công nghệ chuyên biệt trên nền quy trình đã chuẩn hóa, giúp doanh nghiệp sản xuất gỡ điểm nghẽn vận hành. | — | — | — | vi |
| `/giai-phap` | 200 | Giải pháp cho nhà máy – BKAI | Bốn nhóm giải pháp: chuẩn hóa quy trình, đào tạo đội ngũ, số hóa dữ liệu và tích hợp AI cho doanh nghiệp sản xuất. | — | — | — | vi |
| `/cong-nghe` | 200 | Công nghệ và thiết bị – BKAI | Thiết bị công nghiệp, nền tảng BKAI-IoT và ứng dụng tại nhà máy cho quá trình chuẩn hóa, số hóa và AI hóa. | — | — | — | vi |
| `/hoat-dong` | 200 | Hoạt động – Dấu ấn triển khai của BKAI | Dự án, tư vấn, đào tạo và tin tức từ các hoạt động của BKAI cùng doanh nghiệp sản xuất. | — | — | — | vi |
| `/hoat-dong/dau-moc-dau-tien-…` | 200 | Dấu mốc đầu tiên cùng doanh nghiệp FDI Nhật Bản – BKAI | (excerpt bài) | — | — | — | vi |
| `/lien-he` | 200 | Liên hệ – Đăng ký khảo sát nhà máy \| BKAI | Để lại thông tin, kỹ sư BKAI sẽ liên hệ hẹn lịch khảo sát trực tiếp tại nhà máy. Hotline (+84) 777 68 58 79. | — | — | — | vi |
| `/ve-bkai` | 307 → `/#gioi-thieu` | — | — | — | — | — | — |
| `/khong-ton-tai` | 404 | BKAI – Giải pháp công nghệ cho nhà máy | (mặc định) | — | — | — | vi |
| `/en`, `/sitemap.xml`, `/llms.txt` | 404 | — | — | — | — | — | — |
| `/?lang=en` | 200 | (giống hệt `/`, tiếng Việt) | | | | | vi |

## Phụ lục B – Heading trong HTML server (trích, minh họa lỗi lặp)

| URL | H1 (text thô crawler đọc) | H2 (text thô) |
|---|---|---|
| `/` | “Xây dựng nền tảngXây dựng nền tảngvận hành thông minhvận hành thông minh” | “Chuẩn hóa trước,Chuẩn hóa trước,số hóa sausố hóa sau”; “Hành trình Hành trình phát triểnphát triển”; … (6 H2, đều lặp) |
| `/giai-phap` | Giải pháp cho nhà máy | “Bài toán Bài toán vận hànhvận hành”; “Giải pháp và Giải pháp và dịch vụdịch vụ”; “Lộ trình Lộ trình triển khaitriển khai”; “Giá trị Giá trị mang lạimang lại” |
| `/cong-nghe` | Công nghệ và thiết bị | “Thiết bị Thiết bị công nghiệpcông nghiệp”; “BKAI-IoTBKAI-IoT”; “Triển khai Triển khai dựándự án” |
| `/hoat-dong` | Dấu ấn triển khai | “Hoạt động Hoạt động nổi bậtnổi bật”; “Tin tức & Tin tức & Hoạt độngHoạt động” |
| `/lien-he` | “Đăng ký khảo sátĐăng ký khảo sát” | “Câu hỏi Câu hỏi thường gặpthường gặp” |

Cấu trúc gốc của H1 trang chủ: `<span class="sr-only">Xây dựng nền tảng</span><span aria-hidden="true"><span class="split-char">X</span><span class="split-char">â</span>…`

## Phụ lục C – Lighthouse 12 (lab), 15/12/2026

| Trang | Thiết bị | Perf | A11y | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index | Tổng tải | Phần tử LCP |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | 51 | 96 | 100 | 100 | 4,0 s | 5,5 s | 740 ms | 0,016 | 4,4 s | 1.950 KiB | `<video>` hero |
| `/` | Desktop | 85 | 96 | 100 | 100 | 1,4 s | 1,8 s | 30 ms | 0,003 | 2,1 s | 1.950 KiB | `<video>` hero |
| `/giai-phap` | Mobile | 66 | 96 | 100 | 100 | 3,4 s | 6,8 s | 200 ms | 0 | 3,8 s | 1.856 KiB | đoạn mô tả `.prob-text` |
| `/giai-phap` | Desktop | 94 | 96 | 100 | 100 | 0,7 s | 1,4 s | 10 ms | 0 | 1,4 s | 1.855 KiB | bộ đếm số `tabular-nums` |

- Audit dưới ngưỡng (trang chủ mobile): render-blocking-resources, unused-javascript, modern-image-formats, uses-responsive-images, offscreen-images, dom-size (856 phần tử), color-contrast (9), bootup-time, lcp-discovery.
- Lưu ý: điểm SEO 100 của Lighthouse chỉ kiểm tra cơ bản (title, description, status, crawlable link). Điểm này **không** phát hiện thiếu canonical, hreflang, sitemap hay schema.
- File JSON gốc: `C:\Users\Admin\AppData\Local\Temp\claude\s\868635572352\scratchpad\seo\lh-*.json`.

**Asset lớn nhất (build):**
- `home-video-lastest-final.mp4`: 709 KB
- `client-nam-do-luxta.png`: 490 KB
- `index-*.js`: 417 KB (chưa nén)
- Các ảnh `iot-devices`, `iot-box-open`, `ecosystem`, `fdi-1…4`: mỗi ảnh 330–380 KB

## Phụ lục D – URL mapping bkaitech.vn → site mới

| URL cũ | Trạng thái cũ | URL mới (VI) | URL mới (EN, đề xuất) | Xử lý |
|---|---|---|---|---|
| `https://bkaitech.vn/` | 200 | `/` | `/en/` | Giữ nguyên, không redirect |
| `https://www.bkaitech.vn/` | 200 (trùng) | — | — | 301 → `https://bkaitech.vn/` |
| `http://bkaitech.vn/` | 301 → https | — | — | Giữ 301 |
| `/#gioi-thieu`, `/#khach-hang` | anchor | `/#gioi-thieu`, `/#khach-hang` | `/en/#…` | Không cần (fragment); id đã giữ nguyên |
| `/#giai-phap`, `/#thuc-trang`, `/#quy-trinh`, `/#loi-ich` | anchor | `/giai-phap` (`#thuc-trang`, `#quy-trinh`) | `/en/giai-phap` | Không redirect được fragment phía server; nếu cần, thêm script nhỏ phía client chuyển `/#giai-phap` → `/giai-phap` (P2) |
| `/#thiet-bi` | anchor | `/cong-nghe#thiet-bi` | `/en/cong-nghe#thiet-bi` | Như trên (P2) |
| `/#hoi-dap`, `/#lien-he` | anchor | `/lien-he#hoi-dap`, `/lien-he` | `/en/lien-he` | Như trên (P2) |
| `/assets/hero-ai-core.png` (og:image cũ) | 200 | — | — | Không cần; cập nhật og:image mới |
| `/ve-bkai` (route trong site mới) | — | `/` | `/en/` | Đổi 307 → 301 |

## Phụ lục E – Kế hoạch go-live đề xuất

1. **Trước khi đổi DNS (P0):**
   - URL EN `/en/…`, kèm hreflang, canonical, meta theo ngôn ngữ và `<html lang>` đúng.
   - sitemap.xml và dòng Sitemap trong robots.
   - JSON-LD Organization và Service.
   - `X-Robots-Tag: noindex` cho host khác production.
   - GA4 kèm sự kiện `generate_lead`.
   - Xác nhận endpoint form.
   - Xác minh Search Console bằng DNS.
2. **Đổi DNS:**
   - Gắn custom domain `bkaitech.vn` vào Worker.
   - 301 `www` về non-www; bật Always Use HTTPS.
3. **Ngay sau go-live:**
   - Gửi sitemap; URL Inspection cho `/` và `/en/`.
   - Kiểm tra Rich Results Test cho Organization và Article.
   - Kiểm tra form thật và sự kiện trong GA4 DebugView.
4. **Sau 7, 14 và 28 ngày:** xem báo cáo Pages, 404, Core Web Vitals (dữ liệu thực tế) và truy vấn thương hiệu.

---

## 6. Kết quả Giai đoạn 1 – SEO Foundation (15/12/2026)

- **Môi trường kiểm thử:** https://bkai-website-dev.bkaiweb-demo.workers.dev/ (version `a1487948`). Chưa deploy production, chưa thay đổi DNS hay custom domain.
- **Kiểm thử chạy:**
  - `npm run build`: thành công.
  - `tsc --noEmit`: 0 lỗi.
  - `npm test` (vitest): 1/1 test qua.
  - ESLint trên file đã sửa: không có lỗi logic mới. Số lỗi định dạng `prettier` (CRLF) giảm từ 4.521 xuống 1.601; lỗi này có từ trước.
  - curl 19 URL (status, header, HTML server).
  - Worker build chạy local (`wrangler dev`) để thử theo từng Host.
  - Trình duyệt: DOM sau render, accessibility tree, nút chuyển ngôn ngữ, viewport 375px và 1024px.
  - Lighthouse 12 mobile.

| ID | Trạng thái trước | Thay đổi đã thực hiện | Bằng chứng kiểm thử | Trạng thái sau | Vấn đề còn lại |
|---|---|---|---|---|---|
| L-01 | FAIL | Thêm route `/en`, `/en/giai-phap`, `/en/cong-nghe`, `/en/hoat-dong`, `/en/hoat-dong/{slug}`, `/en/lien-he`. Bản VI giữ nguyên URL. Component trang tách ra `src/pages/*` để VI và EN dùng chung | 6 URL EN → 200; `/en/hoat-dong/khong-co` → 404 | PASS | Slug EN giữ dạng tiếng Việt (ví dụ `/en/giai-phap`), cố ý để mapping 1–1 và không đổi URL VI |
| L-02 | FAIL | Ngôn ngữ lấy từ URL (`/en/...`) trong `I18nProvider`. Bỏ cơ chế localStorage nên SSR trả đúng ngôn ngữ | `curl /en`: `<html lang="en">`, H1 “Building Smart Operations Platforms”, H2 tiếng Anh | PASS | — |
| L-03 | FAIL | `<link rel="alternate" hreflang="vi\|en\|x-default">` hai chiều trên 5 trang và 5 bài (cả hai bản đều có nội dung tương đương) | HTML `/giai-phap` và `/en/giai-phap` khai báo chéo nhau; Lighthouse audit `hreflang` = 1 | PASS | x-default trỏ bản VI |
| L-04 | FAIL | `<html lang>`, title, description, og:locale theo ngôn ngữ. Meta lấy từ đề xuất mục SEO trong BKAI_Content_Audit.md | Phụ lục F | PASS | Nội dung trang (không phải meta) vẫn theo bản dịch hiện tại; các đề xuất chỉnh EN trong Content Audit chưa áp dụng |
| L-05 | FAIL | Canonical tự tham chiếu theo ngôn ngữ | `/en/lien-he` → canonical `https://bkaitech.vn/en/lien-he` | PASS | — |
| T-07 | FAIL | Canonical tuyệt đối theo `https://bkaitech.vn` cho mọi trang và bài | 12 trang kiểm tra đều có đúng 1 canonical; Lighthouse audit `canonical` = 1 | PASS | — |
| T-08 | FAIL | Thêm `og:url`, `og:image`, `og:site_name`, `og:locale`, `og:locale:alternate`, `twitter:title/description/image`. Bỏ og mặc định ở root để không bị kế thừa sai | Trang: `og:image` = `https://bkaitech.vn/video/hero-poster.jpg`; bài viết: ảnh bìa bài | PASS | Ảnh chia sẻ mặc định là poster video 1280×720 có sẵn, chưa phải ảnh 1200×630 thiết kế riêng (cần BKAI cung cấp) |
| T-06 | PASS | Cập nhật description `/`, `/cong-nghe`, `/lien-he` theo đề xuất Content Audit | Phụ lục F | PASS | — |
| T-10 / G-02 | FAIL | `SplitText`: chữ thật chỉ còn một lần (`sr-only`). Lớp ký tự trang trí vẽ bằng `::before { content: attr(data-ch) }`, vẫn `aria-hidden`. Thêm khoảng trắng giữa hai dòng tiêu đề. Trạng thái ẩn chờ hiệu ứng chỉ áp dụng khi `<html class="js">`; script trong `<head>` gỡ class này nếu app không hydrate sau 4 giây | HTML server: H1 `/` = “Xây dựng nền tảng vận hành thông minh”; mọi H2 không còn lặp (phụ lục G). DOM sau render: `textContent` H1/H2 đúng một lần. Accessibility tree: heading “Building Smart Operations Platforms”. Không JS: HTML không có class `js`, nên CSS ẩn chữ không áp dụng | PASS | Animation giữ nguyên CSS (transform/opacity). Chụp màn hình `/giai-phap` cho thấy chữ gradient hiển thị và thẳng hàng |
| T-13 | FAIL | Breadcrumb dùng `t.common.home` và link theo ngôn ngữ; thêm BreadcrumbList | `/en/lien-he` hiển thị “Home / Contact”; bài EN “Home / Activities / BKAI Weekly Field Highlights” | PASS | — |
| T-14 | FAIL | `public/robots.txt` thêm `Sitemap: https://bkaitech.vn/sitemap.xml`; vẫn `Allow: /` (không chặn crawler đọc noindex) | `curl /robots.txt` | PASS | — |
| T-15 | FAIL | `/sitemap.xml` sinh trong Worker (`src/lib/sitemap.ts`): 10 URL × 2 ngôn ngữ, có `xhtml:link` hreflang và `lastmod` cho bài | `/sitemap.xml` → 200, 20 `<url>`, `application/xml` | PASS | Trang chính chưa có `lastmod` (không có ngày cập nhật thực tế) |
| T-17 | FAIL | `/ve-bkai` dùng 301. Worker chuẩn hoá URL có `/` cuối bằng 301 | `/ve-bkai` → 301; `/lien-he/` → 301 `/lien-he`; `/en/` → 301 `/en` | PASS | — |
| G-03 / R-04 | FAIL | JSON-LD `Organization` trên mọi trang, chỉ gồm dữ liệu đang hiển thị: tên pháp nhân VI/EN, email, điện thoại, địa chỉ, năm thành lập 2019, Facebook. Không có chứng nhận, đánh giá hay `postalCode` | JSON hợp lệ (parse được) trên 12 trang | PASS | Chưa chạy Google Rich Results Test (công cụ online cần URL production hoặc dán code; nên chạy sau go-live) |
| G-04 | FAIL | 4 `Service` ở `/giai-phap` và `/en/giai-phap`, tên và mô tả lấy nguyên văn từ trang, `provider` = Organization | 4 khối `Service` trong HTML | PASS | — |
| G-05 | FAIL | `Article` cho 5 bài (VI/EN): headline, description, image, datePublished, author/publisher = Organization | `/hoat-dong/dau-moc-…`: `Article` + `BreadcrumbList` | PASS | Không có `dateModified` (không có dữ liệu) |
| G-06 | FAIL | `BreadcrumbList` cho 4 trang con và 5 bài, cả hai ngôn ngữ | Có trong HTML từng trang con | PASS | — |
| R-05 | FAIL | Worker gắn `X-Robots-Tag: noindex, nofollow` cho mọi host khác `bkaitech.vn` (HTML, sitemap, 404, redirect) | Dev: header có trên 18/18 phản hồi Worker. Local, Host `bkaitech.vn`: **không** có header (production không kế thừa). Lighthouse trên dev báo “blocked by x-robots-tag” (SEO 69, đúng kỳ vọng cho môi trường demo) | PASS | File tĩnh (ảnh, JS, robots.txt) do Cloudflare Assets phục vụ trực tiếp nên không đi qua Worker; không ảnh hưởng lập chỉ mục trang |
| R-03 | FAIL | Worker 301 `www.bkaitech.vn` → `https://bkaitech.vn` (giữ path) | Local, Host `www.bkaitech.vn` → 301 | NOT VERIFIED | Chỉ có hiệu lực khi `www` được trỏ vào Worker (thay đổi DNS, ngoài phạm vi). Hiện `www.bkaitech.vn` vẫn là server cũ trả 200 |
| T-04 | FAIL | Không thay đổi | 404 EN vẫn dùng title mặc định tiếng Việt | FAIL | P2: thêm title 404 theo ngôn ngữ |
| T-20 | FAIL | Không thay đổi (cài đặt domain) | — | FAIL | Bật “Always Use HTTPS” khi gắn domain |
| P-06 | FAIL | Ngoài phạm vi GĐ1 | Lighthouse mobile `/` sau GĐ1: Perf 34 / 40 / 42 (3 lần), LCP 5,6–6,6 s, TBT 1.010–2.350 ms, CLS 0,003 | FAIL | **TBT lab cao hơn lần audit (740 ms).** Chưa xác định là do dao động máy kiểm thử hay do thay đổi GĐ1 (thêm JSON-LD, pseudo-element). Cần đo so sánh có kiểm soát ở Giai đoạn Performance |

### Phụ lục F – Metadata sau Giai đoạn 1 (HTML server)

| URL | `<html lang>` | Title | Canonical | JSON-LD |
|---|---|---|---|---|
| `/` | vi | BKAI – Xây dựng nền tảng vận hành thông minh | https://bkaitech.vn/ | Organization |
| `/en` | en | BKAI – Building a Smart Operational Foundation | https://bkaitech.vn/en | Organization |
| `/giai-phap` | vi | Giải pháp cho nhà máy – BKAI | https://bkaitech.vn/giai-phap | Organization, BreadcrumbList, Service ×4 |
| `/en/giai-phap` | en | Factory Solutions – BKAI | https://bkaitech.vn/en/giai-phap | Organization, BreadcrumbList, Service ×4 |
| `/cong-nghe` | vi | Công nghệ và thiết bị – BKAI | https://bkaitech.vn/cong-nghe | Organization, BreadcrumbList |
| `/en/cong-nghe` | en | Technology & Equipment – BKAI | https://bkaitech.vn/en/cong-nghe | Organization, BreadcrumbList |
| `/hoat-dong` | vi | Hoạt động – Dấu ấn triển khai của BKAI | https://bkaitech.vn/hoat-dong | Organization, BreadcrumbList |
| `/en/hoat-dong` | en | Activities – BKAI Project Highlights | https://bkaitech.vn/en/hoat-dong | Organization, BreadcrumbList |
| `/lien-he` | vi | Liên hệ – Đăng ký khảo sát nhà máy \| BKAI | https://bkaitech.vn/lien-he | Organization, BreadcrumbList |
| `/en/lien-he` | en | Contact – Request an On-site Assessment \| BKAI | https://bkaitech.vn/en/lien-he | Organization, BreadcrumbList |
| `/hoat-dong/dau-moc-…` | vi | Dấu mốc đầu tiên cùng doanh nghiệp FDI Nhật Bản – BKAI | https://bkaitech.vn/hoat-dong/dau-moc-… | Organization, BreadcrumbList, Article |
| `/en/hoat-dong/dau-moc-…` | en | First Milestone with a Japanese FDI Precision Manufacturer – BKAI | https://bkaitech.vn/en/hoat-dong/dau-moc-… | Organization, BreadcrumbList, Article |

### Phụ lục G – Heading trong HTML server sau Giai đoạn 1

| URL | H1 | H2 (trích) |
|---|---|---|
| `/giai-phap` | Giải pháp cho nhà máy | Bài toán vận hành · Giải pháp và dịch vụ · Lộ trình triển khai · Giá trị mang lại |
| `/en/cong-nghe` | Technology & Equipment | Industrial Devices · BKAI-IoT · Project Deployment |
| `/hoat-dong` | Dấu ấn triển khai | Hoạt động nổi bật · Tin tức & Hoạt động |
| `/lien-he` | Đăng ký khảo sát | Câu hỏi thường gặp |

### File đã thay đổi trong Giai đoạn 1

| File | Thay đổi |
|---|---|
| `src/lib/seo.ts` (mới) | Domain production, helper locale/path, meta VI–EN, `buildHead` (canonical, hreflang, OG, Twitter), JSON-LD Organization / BreadcrumbList / Service / Article |
| `src/lib/seo-article.ts` (mới) | Head cho bài viết theo ngôn ngữ |
| `src/lib/sitemap.ts` (mới) | Sinh sitemap.xml |
| `src/lib/i18n.tsx` | Ngôn ngữ lấy từ URL; thêm `lp()` và `altHref()`; bỏ localStorage |
| `src/pages/*.tsx` (mới) | Component các trang (Home, Solutions, Tech, Activities, Article, Contact), chuyển nguyên văn từ file route |
| `src/routes/{index,giai-phap,cong-nghe,hoat-dong,hoat-dong_.$slug,lien-he}.tsx` | Thành route mỏng: head theo ngôn ngữ và component dùng chung |
| `src/routes/en/*.tsx` (mới) | 6 route EN |
| `src/routes/ve-bkai.tsx` | Redirect 301 |
| `src/routes/__root.tsx` | `<html lang>` theo URL; bỏ og mặc định; script class `js` có dự phòng; link 404 theo ngôn ngữ |
| `src/routeTree.gen.ts` | Sinh lại tự động |
| `src/server.ts` | `X-Robots-Tag` cho host không phải production; 301 www → non-www; 301 bỏ `/` cuối; phục vụ `/sitemap.xml` |
| `public/robots.txt` | Thêm dòng Sitemap |
| `src/components/site/SplitText.tsx`, `src/styles.css` | Ký tự trang trí bằng pseudo-element; ẩn chờ hiệu ứng chỉ khi có class `js` |
| `src/components/site/Header.tsx` | Nút ngôn ngữ thành link sang trang tương ứng (`hreflang`, `aria-current`, `aria-label`); link nav theo ngôn ngữ |
| `src/components/site/{Footer,AboutSections,HeroScrollytelling,PostCard,Blocks}.tsx` | Link nội bộ theo ngôn ngữ; breadcrumb “Trang chủ” dịch theo ngôn ngữ; khoảng trắng giữa hai dòng tiêu đề |

### Cần quyền truy cập hoặc xác nhận từ BKAI

1. **DNS / custom domain:** gắn `bkaitech.vn` và `www.bkaitech.vn` vào Worker, bật Always Use HTTPS (R-03, T-20).
2. **Google Search Console:** xác minh Domain property qua DNS TXT; sau go-live gửi `https://bkaitech.vn/sitemap.xml` (R-06).
3. **GA4 / GTM và conversion:** cần Measurement ID chính thức (R-07, R-08).
4. **Endpoint form Liên hệ ở production** (`VITE_CONTACT_ENDPOINT`) và đồng ý gửi một yêu cầu thử (R-09).
5. **Ảnh chia sẻ 1200×630** chính thức nếu muốn thay poster video.
6. **Nội dung EN:** các đề xuất chỉnh câu chữ trong BKAI_Content_Audit.md chưa áp dụng vào nội dung trang (chỉ áp dụng cho title/description). Cần BKAI duyệt.
7. **Rich Results Test và URL Inspection:** chạy sau go-live trên domain production.

---

## 7. Kết quả Giai đoạn 2 – Performance Optimization (15/12/2026)

### Mốc khôi phục và phạm vi

- Thay đổi GĐ1 được commit riêng (`5f6f7cb`) và gắn tag **`phase1-seo-foundation`**. Hai thay đổi giao diện trước đó (bỏ dot nav, dời nhãn IoT) và file Content Audit được commit riêng (`a1ecc17`, `45c1e59`). Chưa push.
- GĐ2 chỉ thay cách triển khai: ảnh, thứ tự tải font và poster, lazy-load. Không đổi layout, màu, font, nội dung, video hay animation.
- Đã deploy dev: version `30cc9477`. Production không thay đổi.

### Phương pháp đo

- Ba bản build chạy song song trên cùng máy bằng `wrangler dev` (local): **Trước GĐ1** (`45c1e59`), **Sau GĐ1** (tag `phase1-seo-foundation`), **Sau GĐ2**.
- Lighthouse 12, mỗi trang × 3 lần, lấy **median**. Mobile dùng throttling mô phỏng mặc định (4G chậm, CPU ×4); desktop dùng preset desktop.
- Số liệu ở các mục 1–6 đo trên domain dev qua Internet, nên không so trực tiếp với bảng dưới. Trong lần đo đó, TBT 1.010–2.350 ms là do dao động mạng và máy: đo cùng điều kiện thì GĐ1 không làm chậm trang (bảng dưới).

### Bảng so sánh

| Chỉ số | Trước GĐ1 | Sau GĐ1 | Sau GĐ2 | Mức cải thiện (Sau GĐ1 → GĐ2) | Bằng chứng |
|---|---|---|---|---|---|
| Performance mobile – `/` | 73 | 75 | 77 | +2 | LH ×3: 73/74/72 · 75/75/75 · 77/76/77 |
| Performance mobile – `/giai-phap` | 77 | 76 | 81 | +5 | 79/75/77 · 74/76/77 · 81/81/83 |
| Performance mobile – `/cong-nghe`, `/en`, `/en/giai-phap` | — | — | 77 / 81 / 82 | — | LH ×3 mỗi trang (chỉ đo sau GĐ2) |
| Performance desktop – `/` | 95 | 96 | 97 | +1 | 95/95/95 · 95/96/96 · 96/97/97 |
| LCP mobile – `/` | 4,8 s | 4,7 s | 4,3 s | −0,4 s | Phần tử LCP: poster của `<video>` hero |
| LCP mobile – `/giai-phap` | 4,8 s | 5,6 s | 4,3 s | −1,3 s | Phần tử LCP: đoạn văn `.prob-text` (hiện dần khi cuộn) |
| LCP desktop – `/` | 1,2 s | 1,1 s | 1,0 s | −0,1 s | — |
| FCP mobile – `/` / `/giai-phap` | 3,6 / 3,0 s | 3,5 / 2,3 s | 3,5 / 2,2 s | 0 / −0,1 s | Font không còn chặn render (`render-blocking`: còn 1 file CSS của site) |
| TBT mobile – `/` | 130 ms | 90 ms | 84 ms | −6 ms | ≤ 200 ms |
| TBT mobile – `/giai-phap` | 10 ms | 9 ms | 139 ms | +130 ms | Vẫn ≤ 200 ms; tăng do 1–2 long task lúc hydrate trùng thời điểm đo (dao động giữa các lần) |
| CLS mobile – `/` | 0,016 | 0,016 | 0,016 | 0 | Font đổi sang tải không chặn nhưng CLS không tăng |
| Dung lượng tải – `/` | 1.937 KB | 1.943 KB | 1.424 KB | −519 KB (−27%) | `total-byte-weight` |
| Dung lượng tải – `/giai-phap` | 1.843 KB | 1.850 KB | 784 KB | −1.066 KB (−58%) | `total-byte-weight` |
| Tổng ảnh trong `src/assets` (bản build) | 9,0 MB | 9,0 MB | 4,2 MB | −53% | Script chuyển đổi |
| Accessibility mobile | 96 | 96 | 96–100 (5 trang) | không giảm | Lỗi còn lại: `color-contrast` (có từ trước), `definition-list` ở `/cong-nghe` (có từ trước) |
| Best Practices | 100 | 100 | 100 | — | — |
| Horizontal overflow 375px | không | không | không | — | `scrollWidth` = viewport |

### Nguyên nhân đã xác định (từ trace)

1. **Font Google chặn render:** CSS Be Vietnam Pro nằm trong `<head>` dạng stylesheet thường. Lighthouse ước tính chặn khoảng 900 ms trên mobile. *Đã xử lý.*
2. **Ảnh quá nặng và sai kích thước:**
   - Logo PNG 1200×629 (216 KB) hiển thị ở 96×50.
   - Ảnh JPG 2048 px nặng 300–490 KB.
   - Ở mobile, 4 ảnh chương của `/giai-phap` nằm trong khối `hidden lg:block` nhưng vẫn tải (khoảng 1 MB không dùng). *Đã xử lý.*
3. **Poster video (phần tử LCP của trang chủ) được phát hiện muộn:** trình duyệt chỉ thấy poster khi đã dựng `<video>`. *Đã preload với `fetchpriority="high"`.*
4. **Render delay còn lại (66–86% của LCP):** trace không throttle cho thấy trang vẽ lần đầu ở khoảng 1,0 s. Phần lớn thời gian còn lại là chi phí CPU, bị nhân 4 lần khi mô phỏng mobile:
   - Layout khoảng 175 ms lúc khởi tạo.
   - GPU khoảng 440 ms cho layer video và `will-change`.
   - 354 `<span>` ký tự (hiệu ứng chữ tách ký tự có gradient `background-clip:text`) trên trang chủ.
   - Hydrate React: JS chính 102 KB, Lighthouse báo khoảng 47% chưa dùng lúc tải.
5. **LCP của `/giai-phap` gắn với hiệu ứng:** đoạn văn LCP có `opacity:0` cho tới khi JS bật trạng thái hiện, cộng độ trễ 0,5 s và thời gian chuyển 0,7 s. LCP vì vậy phụ thuộc thời điểm hydrate.
6. **SplitText, pseudo-element và DOM:** so sánh trước/sau GĐ1 cho thấy cách vẽ ký tự bằng `::before` của GĐ1 **không** làm tăng chi phí: DOM giữ nguyên 856 node, điểm và TBT không xấu đi.

### Thay đổi đã thực hiện

| Hạng mục | Thay đổi | Ảnh hưởng hiển thị |
|---|---|---|
| Font | CSS Google Fonts chuyển sang `preload` và gắn bằng script nhỏ trong `<head>`, có `<noscript>` dự phòng. Vẫn dùng Be Vietnam Pro 400–700, `display=swap` | Không đổi font. CLS không tăng |
| Ảnh | Mọi ảnh JPG/PNG import trong `src/assets` có bản WebP (q82 cho ảnh, q90 cho logo khách hàng). Ảnh lớn hơn 1600 px giảm về 1600 px; logo BKAI 384 px (gấp 4 kích thước hiển thị); logo khách hàng tối đa 480 px. Import đổi sang `.webp` | Ảnh so sánh pixel: logo và ảnh không khác biệt nhìn thấy được |
| Lazy-load | Thêm `loading="lazy" decoding="async"`: ảnh đào tạo, ảnh đội ngũ, sơ đồ hệ sinh thái, ảnh triển khai `/cong-nghe`, và 4 ảnh chương `/giai-phap` (không tải ở mobile vì khối bị ẩn) | Không đổi |
| Poster hero | `preload(…, { fetchPriority: "high" })` qua `react-dom` | Không đổi |
| Sửa lỗi phát sinh từ GĐ1 | Khoảng trắng giữa các từ trong tiêu đề tách ký tự bị rộng gấp đôi (ví dụ “Bài toán  vận hành”). Trả lại khoảng trắng thường như trước GĐ1 | Trở lại giống bản trước GĐ1 |
| Accessibility | `aria-label` nút ngôn ngữ đổi thành “VI – Tiếng Việt” / “EN – English” để chứa chữ hiển thị (lỗi `label-content-name-mismatch` phát sinh cuối GĐ1) | Không đổi |

### Visual regression

- Chụp headless Chrome 1440×900 và 375×812 cho `/`, `/giai-phap`, `/cong-nghe`, `/hoat-dong`, `/lien-he` (cả 3 bản) và `/en`, `/en/giai-phap`, `/en/cong-nghe`, rồi so pixel.
- **Trước GĐ1 → Sau GĐ2:** tiêu đề và logo trùng khớp. Vùng khác biệt còn lại là khung hình video nền (mỗi lần chụp ra một frame khác).
- **Sau GĐ1 → Sau GĐ2:** khác biệt duy nhất là khoảng trắng tiêu đề đã sửa.
- Kiểm tra thực tế trên dev:
  - Video tự phát.
  - Font Be Vietnam Pro đã tải (`document.fonts.check` = true).
  - Cuộn hero chuyển sang cảnh “AI-Vision Quality Check”.
  - Hàng “Bài toán vận hành” hiện dần khi cuộn.
  - Không có cuộn ngang.

### Kiểm tra lại SEO/GEO sau GĐ2 (dev, version `30cc9477`)

- `/`, `/en`, `/giai-phap`, `/en/cong-nghe` và bài viết:
  - Trả 200, có `x-robots-tag: noindex, nofollow`.
  - Canonical đúng `https://bkaitech.vn/...`.
  - Đủ hreflang vi/en/x-default.
  - JSON-LD còn nguyên: trang chủ 1 khối, `/giai-phap` 6 khối, bài viết 3 khối.
- `/sitemap.xml`: 200, 20 URL.
- `tsc --noEmit`: 0 lỗi. `npm test`: 1/1. Build thành công.

### Trạng thái tiêu chí sau GĐ2

| ID | Trước GĐ2 | Sau GĐ2 | Ghi chú |
|---|---|---|---|
| P-04 TBT | FAIL | **PASS** | Mobile `/` 84 ms, `/giai-phap` 139 ms, `/en` 144 ms (median, local) |
| P-08 Ảnh | FAIL | **PASS** | WebP, đúng kích thước tối đa. Chưa có `srcset` nhiều kích thước (xem bên dưới) |
| P-10 Font | NOT VERIFIED | **PASS** | Preconnect, `display=swap`, không còn chặn render |
| P-01 LCP mobile | FAIL | FAIL | 4,3 s (mục tiêu 2,5 s) |
| P-06 Lighthouse mobile | FAIL | FAIL | 77–82 (mục tiêu ≥ 90) |
| P-07 Video | FAIL | FAIL | Giữ `preload="auto"` (video tự phát nên vẫn tải ngay). Có thể nén lại file video, cần BKAI duyệt chất lượng |
| P-13 Tương phản | FAIL | FAIL | Có từ trước. Sửa cần đổi màu chữ, thuộc phạm vi thiết kế, cần BKAI duyệt |

### Vấn đề còn tồn tại và giới hạn kỹ thuật

- **Chưa đạt Performance mobile ≥ 90 và LCP ≤ 2,5 s.** Phần còn lại đến từ chính các hiệu ứng đã chốt:
  - Video hero tự phát với layer transform.
  - Tiêu đề tách 354 ký tự có gradient.
  - Nội dung hiện dần sau khi hydrate.

  Các hướng có thể làm tiếp, **cần BKAI xác nhận** vì có rủi ro thay đổi cảm nhận chuyển động:
  1. Viết lại hiệu ứng tách ký tự thành hiệu ứng theo từ hoặc dòng (ít span hơn), giữ cùng kiểu xuất hiện.
  2. Cho nội dung trong màn hình đầu hiện ngay không chờ JS (bỏ trạng thái ẩn ban đầu ở màn hình đầu).
  3. Nén lại video hero và tạo bản riêng cho mobile.
  4. Tách code để giảm JS lúc hydrate.
- `srcset` nhiều kích thước cho ảnh chưa làm. Ảnh đã nhẹ hơn khoảng 50%; thêm `srcset` cần sửa nhiều component.
- File JPG/PNG gốc vẫn nằm trong `src/assets` (không còn được import, không vào bản build). Có thể xoá khi BKAI đồng ý.
- Số liệu là lab trên máy local. Dữ liệu thực tế (CrUX/INP) chỉ có sau go-live (P-05).

### File thay đổi trong GĐ2

| File | Thay đổi |
|---|---|
| `src/routes/__root.tsx` | Font CSS tải không chặn render (`preload` + script + `noscript`) |
| `src/components/site/HeroScrollytelling.tsx` | Preload poster hero ưu tiên cao |
| `src/components/site/SplitText.tsx`, `src/styles.css` | Trả khoảng trắng thường giữa các từ |
| `src/components/site/Header.tsx` | `aria-label` nút ngôn ngữ chứa chữ hiển thị |
| `src/components/site/AboutSections.tsx`, `src/pages/SolutionsPage.tsx`, `src/pages/TechPage.tsx` | Lazy-load ảnh ngoài màn hình đầu; import WebP |
| `src/data/posts.ts` và các file import ảnh khác | Import `.webp` thay `.jpg`/`.png` |
| `src/assets/**/*.webp` (mới) | Bản WebP của ảnh |

---

## 8. Kết quả Giai đoạn 2.1 – Final Performance Optimization (15/12/2026)

- **Mốc khôi phục:** GĐ2 được commit (`e7dea79`) và gắn tag **`phase2-performance`**. Các thay đổi GĐ2.1 chưa commit.
- **Dev:** version `3c9ea626`. Production, DNS, GA4 và Search Console không thay đổi.

### Thay đổi đã thực hiện

| # | Hạng mục | Thay đổi | Kết quả kiểm thử |
|---|---|---|---|
| 1 | Code splitting, JS, hydration | **Không thay đổi.** Bundle client đã tách theo route (mỗi trang một chunk 1–13 KB gzip). Phần lớn JS là React + router (khoảng 104 KB gzip) và React DOM. Bản dịch VI+EN chỉ khoảng 12 KB gzip: tách theo ngôn ngữ tiết kiệm khoảng 6 KB nhưng phải đổi cách i18n đọc dữ liệu đồng bộ (rủi ro lệch nội dung VI/EN). | Phân tích chunk trong `.output/public/assets`. Không đáng để đổi |
| 2 | Responsive images | Tạo bản `-800w.webp` cho 23 ảnh rộng hơn 900 px (giữ nguyên ảnh gốc và ảnh WebP lớn). `src/lib/responsive-image.ts` sinh `srcset` (800w + độ rộng thật) và `sizes` theo bố cục cho 12 vị trí ảnh: thẻ bài viết, ảnh bài viết, ảnh chương `/giai-phap`, sơ đồ hệ sinh thái, ảnh `/cong-nghe`, ảnh đào tạo, mốc lịch sử, đội ngũ, bài nổi bật | `srcSet` có trong HTML. Ảnh chụp so pixel với GĐ2: 0–30 pixel khác (không nhìn thấy) |
| 3 | Thứ tự tải, render delay | Giữ preload poster và font không chặn render từ GĐ2. Render delay còn lại là chi phí CPU của hiệu ứng (xem giới hạn bên dưới) | Không có thay đổi thêm an toàn với design lock |
| 4 | Video | File 640×360, 480 kbps. Nén thêm làm giảm rõ chất lượng hình, bản mobile riêng sẽ phải cắt khung (đổi nội dung), nên **không áp dụng**. Chỉ bỏ track âm thanh AAC 96 kbps không bao giờ phát (video luôn `muted`): `-c:v copy`, khung hình giải mã giống hệt (MD5 trùng `fc83bd10…`). File gốc giữ nguyên | 726 KB → 602 KB (−17%). Video tự phát trên dev |
| 5 | Title 404 | Worker thay `<title>` trang 404 theo ngôn ngữ của URL và gắn `x-robots-tag: noindex` cho trang 404 (cả production) | Dev: `/khong-co` → 404 “Không tìm thấy trang – BKAI”; `/en/khong-co` → 404 “Page not found – BKAI” |
| 6 | Semantic, accessibility | `/cong-nghe`: `<dl>` có con không hợp lệ (`div` của hiệu ứng `Reveal` bọc `dt`/`dd`), Lighthouse báo `definition-list`. Đổi thành `h4` + `p` dưới H3 của từng khối. Giữ class nên hiển thị không đổi | Heading `/en/cong-nghe`: H2 → H3 → H4 đúng cấp. So pixel `/cong-nghe` VI/EN: 0 pixel khác |
| 7 | Regression tests | `src/test/seo-regression.test.ts`, 44 test:<br>• 20 URL VI–EN (trang + bài) khớp route.<br>• Title/description/og:url/og:image, 1 canonical tự tham chiếu và hreflang vi/en/x-default cho 10 trang.<br>• Canonical, hreflang và Article/BreadcrumbList/Organization cho 5 bài.<br>• Sitemap 20 URL trên domain production, có hreflang.<br>• Worker: noindex ở host demo, không noindex ở `bkaitech.vn`, www → https 301, bỏ `/` cuối 301.<br>• Title 404 | `npm test`: 45/45. `tsc`: 0 lỗi. Build thành công |

### Lighthouse (median 3 lần) – phân biệt môi trường

Máy đo bị dao động mạnh trong phiên này: cùng một bản build, kết quả mobile trang chủ lần thấp nhất 48, lần cao nhất 73. Median vẫn chịu ảnh hưởng, nên chỉ nên đọc xu hướng. **Dung lượng tải** là số ổn định nhất.

**Local** (`wrangler dev`, cùng máy, chạy song song GĐ2 và GĐ2.1):

| Trang | Chỉ số | Sau GĐ2 | Sau GĐ2.1 |
|---|---|---|---|
| `/` mobile | Perf · LCP · TBT · KB | 52 · 4,4 s · 998 ms · 1.424 | 76 · 4,3 s · 108 ms · 1.085 |
| `/en` mobile | Perf · LCP · TBT · KB | 73 · 4,0 s · 869 ms · 1.388 | 80 · 3,8 s · 141 ms · 1.049 |
| `/giai-phap` mobile | Perf · LCP · TBT · KB | 81 · 4,4 s · 74 ms · 784 | 69 · 4,2 s · 580 ms · 487 |
| `/en/giai-phap` mobile | Perf · LCP · TBT · KB | 80 · 4,2 s · 177 ms · 755 | 80 · 3,9 s · 244 ms · 458 |
| `/cong-nghe` mobile | Perf · LCP · TBT · KB | 71 · 4,6 s · 181 ms · 956 | 77 · 4,4 s · 100 ms · 877 |
| `/` desktop | Perf · LCP · CLS | 79 · 1,0 s · 0,004 | 95 · 1,1 s · 0,006 |
| `/en` desktop | Perf · LCP · CLS | 96 · 1,0 s · 0,042 | 92 · 0,9 s · 0,042 |

Các số TBT 580–998 ms là do máy đo: cùng bản build, trong 3 lần có lần TBT dưới 150 ms. Ở mục 7 (máy ổn định hơn), GĐ2 đo được TBT trang chủ 84 ms.

**Link dev** (`bkai-website-dev…workers.dev`, qua Internet, bản GĐ2.1):

| Trang | Perf | FCP | LCP | TBT | CLS | KB |
|---|---|---|---|---|---|---|
| `/` mobile | 70 | 4,4 s | 5,2 s | 90 ms | 0,016 | 1.100 |
| `/en` mobile | 74 | 3,8 s | 4,6 s | 95 ms | 0,003 | 1.064 |
| `/giai-phap` mobile | 76 | 3,0 s | 5,1 s | 38 ms | 0 | 502 |
| `/en/giai-phap` mobile | 78 | 3,0 s | 4,6 s | 26 ms | 0 | 472 |
| `/cong-nghe` mobile | 74 | 3,2 s | 5,3 s | 78 ms | 0 | 892 |
| `/` desktop | 87 | 1,6 s | 1,7 s | 0 ms | 0,006 | 1.190 |
| `/en` desktop | 87 | 1,5 s | 1,6 s | 0 ms | 0,042 | 1.154 |

Trên dev, FCP/LCP cao hơn local khoảng 0,7–1 s vì độ trễ mạng tới Cloudflare (TTFB) và việc tải font từ Google qua mạng thật.

### Visual regression và animation

- Chụp 1440×900 và 375×812 cho 9 URL VI/EN (trang chủ, Giải pháp, Công nghệ, Hoạt động, Liên hệ, bài viết), so pixel GĐ2 với GĐ2.1:
  - 14/18 ảnh trùng hoàn toàn hoặc lệch dưới 0,03%.
  - 4 ảnh trang chủ khác ở vùng video nền (mỗi lần chụp một khung hình khác).
- Kiểm tra trên dev:
  - Video tự phát với file không âm thanh.
  - Font Be Vietnam Pro đã tải.
  - Showcase IoT và hiệu ứng hiện dần ở `/cong-nghe` chạy bình thường.
  - Không có cuộn ngang.

### Kiểm tra lại SEO/GEO trên dev (version `3c9ea626`)

- **17 URL:** 10 trang VI/EN, 2 bài viết, 2 trang 404, sitemap, `/ve-bkai`, `/lien-he/`.
- **Trang và bài viết:** 200, `x-robots-tag: noindex, nofollow`, `<html lang>` đúng, canonical tự tham chiếu, 3 hreflang. JSON-LD: trang chủ 1, `/giai-phap` 6, trang con 2, bài viết 3.
- **404:** title theo ngôn ngữ.
- **Sitemap:** 200, 20 URL.
- **Chuyển hướng:** `/ve-bkai` và `/lien-he/` trả 301.

### Thay đổi trạng thái tiêu chí

| ID | Trước GĐ2.1 | Sau GĐ2.1 | Bằng chứng |
|---|---|---|---|
| T-04 Trang 404 – metadata | FAIL | **PASS** | Title VI/EN riêng trên dev; test `Trang 404` |
| T-11 Thứ bậc heading | PASS | PASS | Sửa thêm `dl` sai cấu trúc ở `/cong-nghe` |
| P-01 LCP mobile | FAIL | FAIL | Local 3,8–4,4 s, dev 4,6–5,3 s (mục tiêu ≤ 2,5 s) |
| P-06 Lighthouse mobile | FAIL | FAIL | Local 69–80, dev 70–78 (mục tiêu ≥ 90) |
| P-07 Video | FAIL | FAIL | Đã giảm 17% không mất chất lượng. Vẫn `preload="auto"` và tải ngay vì video tự phát (thuộc design) |
| P-13 Tương phản | FAIL | FAIL | Cần đổi màu chữ, thuộc design |

### Giới hạn kỹ thuật – dừng tối ưu

Với design lock hiện tại, **không thể đạt Performance mobile ≥ 90 và LCP ≤ 2,5 s**. Theo trace, phần còn lại nằm ở chính những thứ không được phép thay đổi:

1. **Video hero tự phát** (LCP trang chủ là poster của video) cùng layer transform/zoom theo cuộn. Chi phí GPU và layout lúc khởi tạo bị nhân 4 lần khi mô phỏng CPU mobile.
2. **Tiêu đề tách 354 ký tự** có gradient `background-clip:text` trên trang chủ: chi phí style, layout và paint lớn khi khởi tạo.
3. **Nội dung hiện dần sau hydrate** (LCP `/giai-phap` là đoạn văn có `opacity:0` cho tới khi JS bật trạng thái hiện): LCP phụ thuộc thời điểm hydrate React.
4. **Nền tảng React + TanStack Router** khoảng 104 KB gzip là mức tối thiểu của kiến trúc đã chốt.

Các hướng còn lại đều thay đổi trực quan hoặc trải nghiệm, **chỉ báo cáo, không thực hiện**:

- Hiện ngay nội dung màn hình đầu, không chờ hiệu ứng.
- Tách chữ theo từ hoặc dòng.
- Bỏ zoom/pan video theo cuộn.
- Tạo video mobile cắt khung dọc.
- Đổi màu chữ để đạt tương phản.

### Vấn đề còn tồn tại (hiện trạng mới nhất, khác với audit ban đầu ở mục 1–5)

| Nhóm | Còn tồn tại | Trạng thái so với audit ban đầu |
|---|---|---|
| Performance | P-01 LCP mobile, P-06 điểm mobile, P-07 video tải ngay | Đã cải thiện: dung lượng giảm khoảng 45% (trang chủ 1.937 → 1.085 KB local), TBT đạt. Chưa đạt LCP/điểm |
| Accessibility | P-13 tương phản (9 phần tử trang chủ) | Không đổi, cần quyết định design |
| Technical SEO | T-20 HTTPS bắt buộc | Chờ gắn domain |
| Production | R-03 www, R-06 GSC, R-07/R-08 GA4 và conversion, R-09 form endpoint và các mục NOT VERIFIED | Chờ quyền truy cập từ BKAI |
| Đo thực tế | P-05 INP (CrUX) | Chỉ có sau go-live |

### File thay đổi trong GĐ2.1

| File | Thay đổi |
|---|---|
| `src/lib/responsive-image.ts`, `src/lib/image-widths.ts` (mới) | Sinh `srcset`/`sizes` |
| `src/assets/**/*-800w.webp` (mới, 23 file) | Bản 800 px |
| `src/assets/videos/home-video-lastest-final-noaudio.mp4` (mới) | Video không track âm thanh (file gốc giữ nguyên) |
| `src/components/site/HeroScrollytelling.tsx` | Dùng video không âm thanh |
| `src/components/site/{PostCard,AboutSections}.tsx`, `src/pages/{SolutionsPage,TechPage,ArticlePage,ActivitiesPage}.tsx` | Thêm `srcset`/`sizes` |
| `src/pages/TechPage.tsx` | `dl/dt/dd` sai cấu trúc → `div/h4/p` |
| `src/lib/not-found.ts` (mới), `src/server.ts` | Title 404 theo ngôn ngữ, noindex cho 404 |
| `src/test/seo-regression.test.ts` (mới) | 44 regression test SEO/routing |

---

## 9. Giai đoạn 3 – Production Readiness (15/12/2026)

- **Mốc khôi phục:**
  - Commit `469a3d6`, tag **`phase2.1-final-optimization`**.
  - Giữ các tag `phase1-seo-foundation` và `phase2-performance`.
  - Chưa push. Chưa thay đổi DNS, production, tài khoản Google hay email.
- **Kết quả Performance:** chốt theo mục 8. Không tối ưu thêm.
- **Tài liệu triển khai:** `BKAI_PRODUCTION_READINESS.md` gồm trạng thái, checklist, thông tin cần BKAI, quy trình go-live, backup/rollback, kiểm thử sau go-live và theo dõi 7/14/28 ngày.
- **Không có tiêu chí nào đổi trạng thái trong giai đoạn này:** chưa có bằng chứng mới, vì mọi hạng mục còn lại cần production hoặc quyền truy cập.

**Tổng hiện tại: 45 PASS · 7 FAIL · 7 NOT VERIFIED** (59 ID; G-10 `llms.txt` không tính).

### 9.1 Lỗi còn tồn tại, có thể xử lý khi có quyết định hoặc quyền

| ID | Vấn đề | Cần gì để xử lý | Trạng thái |
|---|---|---|---|
| T-20 | HTTPS bắt buộc trên domain production | Gắn domain vào Cloudflare, bật Always Use HTTPS (Readiness mục 4, bước C) | FAIL |
| P-13 | 9 lỗi tương phản, đều ở các mốc **đang mờ** của timeline “Hành trình”. Ảnh đánh dấu: `docs/production-readiness/color-contrast-*.png` | BKAI chọn: chấp nhận, hoặc tăng độ đậm trạng thái mờ (thay đổi trực quan) | FAIL |
| R-07 | Chưa có GA4 | Measurement ID chính thức | FAIL |
| R-08 | Chưa có sự kiện chuyển đổi `generate_lead` | GA4 + endpoint form hoạt động. Phương án ở Readiness mục 3.2 | FAIL |

### 9.2 Giới hạn Performance được chấp nhận (design lock)

| ID | Hiện trạng chốt | Lý do chấp nhận |
|---|---|---|
| P-01 | LCP mobile local 3,8–4,4 s, dev 4,6–5,3 s | Video hero tự phát có zoom theo cuộn, tiêu đề tách ký tự, nội dung hiện dần sau hydrate là design đã duyệt |
| P-06 | Performance mobile 69–80; desktop 87–95 | Như trên |
| P-07 | Video 602 KB tải ngay vì tự phát | Không nén thêm vì giảm chất lượng; không làm bản mobile vì phải cắt khung |

Ba tiêu chí này vẫn ghi **FAIL** theo tiêu chí nghiệm thu, nhưng được xếp vào nhóm “giới hạn đã chấp nhận”, không phải lỗi chờ sửa.

### 9.3 Tiêu chí chưa thể xác minh

| ID | Hạng mục | Xác minh khi nào |
|---|---|---|
| R-03 | www → non-www | Code và test đã có. Xác minh trên production sau cut-over |
| R-06 | Search Console | Khi BKAI cấp quyền; gửi sitemap sau go-live |
| R-09 | Form Liên hệ | Khi có endpoint thật; kiểm thử gửi thật. Hiện còn thiếu: chống spam, câu đồng ý dữ liệu (Nghị định 13/2023), số điện thoại quốc tế |
| R-10 | Bing Webmaster | Sau go-live (có thể nhập từ Search Console) |
| R-11 | Theo dõi sau go-live | Theo kế hoạch 7/14/28 ngày |
| P-05 | INP thực tế (CrUX) | Khi có đủ dữ liệu người dùng, khoảng 28 ngày sau go-live |
| G-09 | Thông tin chuyên gia (E-E-A-T) | BKAI cung cấp thông tin đội ngũ, chuyên gia |

### 9.4 Phát hiện mới trong rà soát Giai đoạn 3

- **DNS** đang ở PA Vietnam, chưa ở Cloudflare. Muốn gắn Custom Domain cho Worker thì cần chuyển nameserver (hoặc dùng phương án partial/SaaS).
- **Email:**
  - Đang dùng Google Workspace: MX Google, SPF `include:_spf.google.com`, DKIM `google._domainkey`. Các bản ghi này phải giữ nguyên.
  - **Không có bản ghi DMARC.** Không ảnh hưởng website; đề xuất bổ sung `p=none` khi BKAI đồng ý.
- **Worker:**
  - Worker dev nằm trên tài khoản Cloudflare cá nhân; production nên đặt trên tài khoản BKAI.
  - Worker dev không có secret, nên Basic Auth đang tắt.
- **Form:** biến `VITE_CONTACT_ENDPOINT` chưa đặt, nên form trên dev luôn báo lỗi khi gửi.
- **Ảnh chia sẻ:** og:image của bài viết là WebP (từ GĐ2), có thể không hiển thị trên Zalo. Đề xuất dùng JPG gốc cho og:image bài viết trước go-live (cần BKAI đồng ý).
