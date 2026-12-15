import { memo, useEffect, useMemo, useRef, useState } from "react";

type SplitMode = "enter" | "exit" | "hidden";

/**
 * Tách chuỗi tiếng Việt theo từng từ (giữ nguyên không ngắt giữa từ)
 * và từng ký tự/grapheme (dùng Intl.Segmenter để không vỡ dấu tiếng Việt).
 */
function splitWordsAndChars(text: string): { word: string; chars: string[] }[] {
  const segmenter =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter("vi", { granularity: "grapheme" })
      : null;

  // Chỉ tách ở khoảng trắng thường; khoảng trắng không ngắt (U+00A0) giữ cụm từ thành một khối
  return text.split(/([^\S\u00a0]+)/).map((part) => {
    if (/^[^\S\u00a0]+$/.test(part)) return { word: part, chars: [] };
    const chars = segmenter
      ? Array.from(segmenter.segment(part), (s) => s.segment)
      : Array.from(part);
    return { word: part, chars };
  });
}

/**
 * Hiệu ứng chữ tách ký tự (tương tự Splitting.js + GSAP char reveal trên fptsoftware.com).
 * - Nếu truyền `state`: điều khiển trực tiếp theo cảnh scrollytelling ("enter" | "exit" | "hidden").
 * - Nếu không truyền `state`: tự kích hoạt khi cuộn vào khung nhìn (IntersectionObserver).
 * - Tôn trọng `prefers-reduced-motion: reduce` (hiển thị ngay lập tức qua CSS).
 * - Văn bản thật chỉ xuất hiện MỘT lần trong HTML (thẻ sr-only). Lớp ký tự trang trí vẽ bằng
 *   `::before { content: attr(data-ch) }` nên không lặp chữ trong HTML/DOM text cho crawler.
 */
export const SplitText = memo(function SplitText({
  text,
  state,
  className = "",
  charClassName = "",
  staggerMs = 18,
  baseDelayMs = 0,
}: {
  text: string;
  state?: SplitMode;
  className?: string;
  charClassName?: string;
  staggerMs?: number;
  baseDelayMs?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Trạng thái "hidden" chỉ có tác dụng khi <html> có class "js" (xem __root.tsx):
  // không có JavaScript hoặc JavaScript lỗi thì chữ vẫn hiện.
  const [inView, setInView] = useState(state !== undefined);

  useEffect(() => {
    if (state !== undefined) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // Chạy lại khi cuộn xuống lần nữa: chỉ ẩn lại khi phần tử đã ra khỏi khung nhìn ở PHÍA DƯỚI (người dùng cuộn lên trên nó).
        if (entry?.isIntersecting) setInView(true);
        else if (entry && entry.boundingClientRect.top > 0) setInView(false);
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [state]);

  const tokens = useMemo(() => splitWordsAndChars(text), [text]);
  const mode: SplitMode = state ?? (inView ? "enter" : "hidden");

  let charIndex = 0;

  return (
    <span ref={ref} className={`split-text ${className}`} data-split-state={mode}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((tok, wi) => {
          if (tok.chars.length === 0) {
            return <span key={`s-${wi}`} className="split-space" />;
          }
          return (
            <span key={`w-${wi}`} className="inline-block whitespace-nowrap">
              {tok.chars.map((ch, ci) => {
                const idx = charIndex++;
                const delay = baseDelayMs + idx * staggerMs;
                return (
                  <span key={`c-${wi}-${ci}`} className="split-char-mask">
                    <span
                      className={`split-char ${charClassName}`}
                      style={{ transitionDelay: `${delay}ms` }}
                      data-ch={ch}
                    />
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </span>
  );
});
