import { createFileRoute, redirect } from "@tanstack/react-router";

/*
 * Nội dung "Về BKAI" đã gộp vào trang chủ (xem components/site/AboutSections.tsx).
 * Giữ route này để đường dẫn cũ /ve-bkai và /ve-bkai#gia-tri, #doi-ngu không bị hỏng.
 */
const KNOWN = ["gioi-thieu", "hanh-trinh", "gia-tri", "tieu-chuan", "doi-ngu", "khach-hang"];

export const Route = createFileRoute("/ve-bkai")({
  beforeLoad: ({ location }) => {
    const hash = KNOWN.includes(location.hash) ? location.hash : "gioi-thieu";
    throw redirect({ to: "/", hash, replace: true, statusCode: 301 });
  },
});
