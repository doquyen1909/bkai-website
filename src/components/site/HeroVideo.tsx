import { useEffect, useRef, useState } from "react";

/**
 * Video nền Hero trang chủ (video BKAI cung cấp: tư vấn → IoT → vận hành thông minh).
 * - Video có cắt cảnh cứng nên KHÔNG scrub theo cuộn: tự phát lặp, chỉ autoplay điều khiển currentTime.
 * - Cuộn trang: video trôi chậm + zoom nhẹ, lớp chữ trôi nhanh hơn (biến --hero-p trên section). Không pin, không chặn cuộn.
 * - Mobile dùng bản 480p nhẹ hơn; prefers-reduced-motion chỉ hiện poster tĩnh.
 * - Có nút tạm dừng; dừng khi Hero ra khỏi màn hình; gỡ mọi listener khi rời trang.
 */
const SRC = { desktop: "/video/hero.mp4", mobile: "/video/hero-mobile.mp4", poster: "/video/hero-poster.jpg" };

export function HeroVideo() {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = video.current;
    const w = wrap.current;
    const section = w?.parentElement;
    if (!v || !w || !section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");

    const load = () => {
      if (reduce.matches) {
        v.pause();
        v.removeAttribute("src");
        v.load();
        setPaused(true);
        return;
      }
      const src = mobile.matches ? SRC.mobile : SRC.desktop;
      if (!v.src.endsWith(src)) v.src = src;
      if (!userPaused.current) v.play().catch(() => {});
    };
    load();
    mobile.addEventListener("change", load);
    reduce.addEventListener("change", load);

    const io = new IntersectionObserver(([e]) => {
      if (!v.src || userPaused.current) return;
      if (e?.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(w);

    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce.matches) {
        w.style.transform = "";
        section.style.setProperty("--hero-p", "0");
        return;
      }
      const r = section.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / r.height));
      const k = mobile.matches ? 0.5 : 1; // mobile: parallax nhẹ hơn
      w.style.transform = `translate3d(0, ${(p * 120 * k).toFixed(1)}px, 0) scale(${(1.03 + p * 0.07 * k).toFixed(4)})`;
      section.style.setProperty("--hero-p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      mobile.removeEventListener("change", load);
      reduce.removeEventListener("change", load);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      v.pause();
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v || !v.src) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      userPaused.current = true;
      v.pause();
      setPaused(true);
    }
  };

  return (
    <>
      <div ref={wrap} aria-hidden className="absolute inset-0 origin-[60%_50%] will-change-transform">
        <video
          ref={video}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={SRC.poster}
          className="absolute inset-0 size-full object-cover object-[62%_center]"
        />
      </div>
      {/* Scrim cục bộ: đậm dưới cột chữ bên trái (vùng cột tối sẵn có trong video), để lộ người và màn hình bên phải */}
      <div aria-hidden className="absolute inset-0 hidden md:block bg-[linear-gradient(90deg,rgba(6,19,46,.88)_0%,rgba(6,19,46,.7)_32%,rgba(6,19,46,.18)_62%,rgba(6,19,46,0)_80%)]" />
      <div aria-hidden className="absolute inset-0 md:hidden bg-[linear-gradient(180deg,rgba(6,19,46,.55)_0%,rgba(6,19,46,.8)_55%,rgba(6,19,46,.92)_100%)]" />
      {/* Chân Hero: chuyển dần sang nền navy của khối số liệu */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(6,19,46,.85))]" />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Phát video nền" : "Tạm dừng video nền"}
        className="absolute bottom-4 right-4 z-20 grid size-9 place-items-center rounded-full border border-on-navy/30 bg-navy-deep/40 text-on-navy backdrop-blur transition-colors hover:bg-navy-deep/70 motion-reduce:hidden"
      >
        {paused ? (
          <svg viewBox="0 0 16 16" className="size-3.5 fill-current"><path d="M4 2.5v11l9-5.5z" /></svg>
        ) : (
          <svg viewBox="0 0 16 16" className="size-3.5 fill-current"><path d="M4 2h3v12H4zM9 2h3v12H9z" /></svg>
        )}
      </button>
    </>
  );
}
