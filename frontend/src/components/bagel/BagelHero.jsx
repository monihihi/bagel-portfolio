import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BagelScene } from "./BagelScene";
import { surfacePoint } from "./geometry";
import { GetInfo } from "./GetInfo";
import { GlitterTrail } from "./GlitterTrail";
import { MaskText } from "../Motion";
import { FolderGlyph } from "../Logo";
import { imgSrc } from "../../lib/api";
import { TOPICS } from "../../lib/topics";

const buildIcons = (posts) => {
  const items = [
    ...posts.slice(0, 10).map((p) => ({ key: p.id, kind: "post", label: p.title, img: p.cover, to: `/blog/${p.slug}`, post: p })),
    ...TOPICS.map((t) => ({ key: t.slug, kind: "folder", label: `${t.name}/`, color: t.tab, to: `/topic/${t.slug}`, blurb: t.blurb })),
    { key: "about", kind: "folder", label: "about_me", color: "#5aa9ff", to: "/about", blurb: "hello! who made this bagel." },
    { key: "photos", kind: "folder", label: "photos", color: "#5aa9ff", to: "/photos", blurb: "the raw camera roll." },
    { key: "blog", kind: "folder", label: "blog", color: "#5aa9ff", to: "/blog", blurb: "every dispatch, in one list." },
  ];
  return items.map((it, i) => {
    const u = (i * 2.39996 + 0.4) % (Math.PI * 2);
    const v = 0.38 + ((i * 0.61803 + 0.2) % 1) * 1.95;
    return { ...it, ...surfacePoint(u, v) };
  });
};

export const BagelHero = ({ posts }) => {
  const navigate = useNavigate();
  const state = useRef({ mx: 0, my: 0, hover: false, spinVel: 0, down: null, moved: 0 });
  const iconEls = useRef([]);
  const icons = useMemo(() => buildIcons(posts), [posts]);
  const [info, setInfo] = useState(null);

  useEffect(() => {
    setInfo((cur) => cur || icons[0] || null);
  }, [icons]);

  useEffect(() => {
    const onMove = (e) => {
      const s = state.current;
      s.mx = (e.clientX / window.innerWidth) * 2 - 1;
      s.my = (e.clientY / window.innerHeight) * 2 - 1;
      if (s.down !== null) {
        const dx = e.clientX - s.down;
        s.moved += Math.abs(dx);
        s.spinVel = Math.max(-4, Math.min(4, s.spinVel + dx * 0.004));
        s.down = e.clientX;
      }
    };
    const onUp = () => { state.current.down = null; };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const open = (ic) => {
    if (state.current.moved > 8) return;
    navigate(ic.to);
  };

  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-white" data-testid="hero">
      <GlitterTrail />
      <div className="absolute inset-x-0 bottom-[9vh] sm:bottom-[3vh] px-3 sm:px-6 pointer-events-none select-none">
        <MaskText
          as="h1"
          lines={["manasa"]}
          delay={0.2}
          className="font-black text-[#1f5bff] tracking-mega leading-[0.8] text-[27vw] sm:text-[24vw]"
        />
      </div>
      <div className="absolute top-16 left-4 sm:left-8 z-10 max-w-[260px]">
        <MaskText
          lines={["a desktop,", "on a bagel."]}
          delay={0.5}
          className="font-bold text-2xl sm:text-3xl tracking-tighter leading-[0.95]"
        />
        <p className="mt-3 text-sm text-zinc-700 tracking-tight">seminar portfolio — every file on the crust opens a story.</p>
      </div>
      <div
        className="absolute inset-0 top-10 cursor-grab active:cursor-grabbing"
        style={{ touchAction: "pan-y" }}
        data-testid="bagel-canvas-container"
        onPointerDown={(e) => { state.current.down = e.clientX; state.current.moved = 0; }}
      >
        <div className="bagel-shadow" aria-hidden />
        <BagelScene icons={icons} iconEls={iconEls} state={state} />
        <div className="absolute inset-0 pointer-events-none">
          {icons.map((ic, i) => (
            <button
              key={ic.key}
              ref={(el) => { iconEls.current[i] = el; }}
              className="bagel-icon"
              style={{ opacity: 0 }}
              data-testid={`bagel-icon-${ic.key}`}
              onClick={() => open(ic)}
              onMouseEnter={() => { state.current.hover = true; setInfo(ic); }}
              onMouseLeave={() => { state.current.hover = false; }}
              onFocus={() => setInfo(ic)}
            >
              {ic.kind === "post" ? (
                <img src={imgSrc(ic.img)} alt="" draggable={false} className="w-10 h-10 object-cover border-[2.5px] border-white shadow-md" />
              ) : (
                <FolderGlyph color={ic.color} className="w-11 h-9 drop-shadow" />
              )}
              <span className="bagel-label">{ic.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="absolute bottom-4 left-4 sm:left-8 z-10 font-mono text-[11px] uppercase text-zinc-700">
        <span className="hidden sm:inline">move to tilt · drag to spin · click a file</span>
        <span className="sm:hidden">swipe to spin · tap a file</span>
      </div>
      <GetInfo info={info} className="absolute z-20 right-8 bottom-8 hidden sm:block" />
    </section>
  );
};
