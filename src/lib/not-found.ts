import { localeFromPath } from "./seo";

/** Title riêng cho trang 404 theo ngôn ngữ của URL (route gốc không biết trang có tồn tại hay không). */
export function notFoundTitle(pathname: string): string {
  return localeFromPath(pathname) === "en" ? "Page not found – BKAI" : "Không tìm thấy trang – BKAI";
}

/** Thay `<title>` mặc định trong HTML 404 bằng title theo ngôn ngữ. */
export function localizeNotFoundHtml(html: string, pathname: string): string {
  return html.replace(/<title>[^<]*<\/title>/, `<title>${notFoundTitle(pathname)}</title>`);
}
