import { useEffect, useRef, useState, type ReactNode } from "react";

/** Tôn trọng cài đặt "giảm chuyển động" của hệ điều hành. */
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/**
 * Hiện khi khối đi vào màn hình. Kiểu hiệu ứng nằm trong styles.css ([data-reveal]):
 * up = trượt nhẹ lên, fade = hiện mờ, clip = ảnh mở từ phải sang, zoom = ảnh thu nhẹ về,
 * curtain = tấm màu trượt đi lộ ảnh, rise = chữ trượt lên quãng dài.
 * Khi bật "giảm chuyển động", CSS không áp dụng nên nội dung hiện ngay.
 */
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  variant?: "up" | "fade" | "clip" | "zoom" | "curtain" | "rise";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        // Chạy lại khi cuộn xuống lần nữa: chỉ ẩn lại khi phần tử đã ra khỏi khung nhìn ở PHÍA DƯỚI (người dùng cuộn lên trên nó).
        if (e?.isIntersecting) setShown(true);
        else if (e && e.boundingClientRect.top > 0) setShown(false);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-reveal={variant} data-shown={shown ? "" : undefined} style={{ transitionDelay: `${delay}ms` }} className={className}>
      {children}
    </div>
  );
}

/**
 * true khi phần tử đã cuộn tới (chạy lại mỗi lần cuộn xuống tới nơi; chỉ reset khi phần tử ở dưới khung nhìn).
 * Bật "giảm chuyển động" thì luôn true.
 */
export function useInViewReplay<T extends HTMLElement>(margin = "0px 0px -15% 0px") {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOn(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setOn(true);
        else if (e && e.boundingClientRect.top > 0) setOn(false);
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return { ref, on };
}

/** Trả về chỉ số bước đang nằm giữa màn hình. */
export function useActiveStep(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["step"]));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.slice(0, count).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);
  const bind = (i: number) => ({
    ref: (el: HTMLElement | null) => {
      refs.current[i] = el;
    },
    "data-step": i,
  });
  return { active, bind };
}

/**
 * Scrollytelling hai cột: cột trái dính (sticky) hiển thị phần "đang kể",
 * cột phải là các bước cuộn qua. Bước giữa màn hình được làm nổi.
 */
export function StickySteps<T>({
  items,
  aside,
  renderStep,
  asideClassName = "",
}: {
  items: T[];
  aside: (active: number) => ReactNode;
  renderStep: (item: T, i: number, active: boolean) => ReactNode;
  asideClassName?: string;
}) {
  const { active, bind } = useActiveStep(items.length);
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      <div className={`lg:sticky lg:top-36 lg:self-start ${asideClassName}`}>{aside(active)}</div>
      <div>
        {items.map((it, i) => (
          <div key={i} {...bind(i)} data-active={i === active ? "" : undefined} className="scroll-mt-40">
            {renderStep(it, i, i === active)}
          </div>
        ))}
      </div>
    </div>
  );
}
