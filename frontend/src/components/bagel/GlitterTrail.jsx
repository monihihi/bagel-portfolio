import { useEffect, useRef } from "react";

const COLORS = ["#f5d77a", "#e8e8e8", "#ffffff", "#ffb3d1", "#d4a017", "#9ec5ff"];

export const GlitterTrail = () => {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return undefined;
    let n = 0;
    const onMove = (e) => {
      if (n++ % 2) return;
      const rect = host.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "glitter";
      const size = 2 + Math.random() * 5;
      s.style.cssText = `left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;width:${size}px;height:${size}px;background:${COLORS[(Math.random() * COLORS.length) | 0]};--dx:${(Math.random() - 0.5) * 60}px;--dy:${20 + Math.random() * 60}px`;
      ref.current?.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    };
    host.addEventListener("pointermove", onMove);
    return () => host.removeEventListener("pointermove", onMove);
  }, []);
  return <div ref={ref} className="absolute inset-0 pointer-events-none z-30" aria-hidden />;
};
