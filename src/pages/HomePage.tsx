import { useEffect } from "react";
import { HeroScrollytelling } from "@/components/site/HeroScrollytelling";
import { AboutSections } from "@/components/site/AboutSections";


export function HomePage() {


  // Vào thẳng /#anchor (hoặc redirect từ /ve-bkai): cuộn tới section sau khi trang đã dựng xong
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    let tries = 0;
    let timer = 0;
    const jump = () => {
      const el = document.getElementById(id);
      if (el && Math.abs(el.getBoundingClientRect().top - 128) > 8) {
        el.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior });
      }
      if (++tries < 8) timer = window.setTimeout(jump, 150);
    };
    timer = window.setTimeout(jump, 50);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <HeroScrollytelling />
      <AboutSections />
    </>
  );
}
