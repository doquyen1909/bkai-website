import { IMAGE_WIDTHS } from "./image-widths";

/**
 * srcset cho ảnh trong src/assets: mỗi ảnh rộng hơn 900px có thêm bản `<tên>-800w.webp`.
 * Trình duyệt tự chọn bản 800px khi khung hiển thị × mật độ điểm ảnh ≤ 800px, nên chất lượng không giảm.
 */
const urls = import.meta.glob("/src/assets/**/*.webp", { eager: true, query: "?url", import: "default" }) as Record<
  string,
  string
>;


const variantOf = new Map<string, { small: string; width: number }>();
for (const [path, url] of Object.entries(urls)) {
  if (path.endsWith("-800w.webp")) continue;
  const small = urls[path.replace(/\.webp$/, "-800w.webp")];
  const width = IMAGE_WIDTHS[path];
  if (small && width) variantOf.set(url, { small, width });
}

export function responsiveImg(src: string, sizes: string): { src: string; srcSet?: string; sizes?: string } {
  const v = variantOf.get(src);
  if (!v) return { src };
  return { src, srcSet: `${v.small} 800w, ${src} ${v.width}w`, sizes };
}
