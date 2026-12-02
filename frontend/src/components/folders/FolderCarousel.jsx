import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { animate, motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TOPICS } from "../../lib/topics";
import { Folder } from "./Folder";

const STEP = 360 / TOPICS.length;

export const FolderCarousel = () => {
  const navigate = useNavigate();
  const angle = useMotionValue(0);
  const paused = useRef(false);
  const drag = useRef(null);
  const [w, setW] = useState(250);

  useEffect(() => {
    const fit = () => setW(window.innerWidth < 640 ? 168 : 250);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useAnimationFrame((_, dt) => {
    if (!paused.current && !drag.current) angle.set(angle.get() - dt * 0.011);
  });

  const radius = Math.round((w / 2 / Math.tan(Math.PI / TOPICS.length)) * 1.3);
  const nudge = (d) => animate(angle, angle.get() + d * STEP, { duration: 0.9, ease: [0.16, 1, 0.3, 1] });

  return (
    <div className="relative" data-testid="folder-carousel">
      <div
        className="relative h-[360px] sm:h-[460px] select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "1300px", touchAction: "pan-y" }}
        onPointerEnter={() => { paused.current = true; }}
        onPointerLeave={() => { paused.current = false; drag.current = null; }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, a: angle.get(), moved: 0 }; }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
          angle.set(drag.current.a + dx * 0.35);
        }}
        onPointerUp={() => { setTimeout(() => { drag.current = null; }, 0); }}
      >
        <motion.div className="absolute left-1/2 top-[55%]" style={{ rotateX: -10, rotateY: angle, transformStyle: "preserve-3d" }}>
          {TOPICS.map((t, i) => (
            <div
              key={t.slug}
              className="absolute"
              style={{ transform: `translate(-50%,-50%) rotateY(${i * STEP}deg) translateZ(${radius}px)`, transformStyle: "preserve-3d" }}
            >
              <Folder
                topic={t}
                width={w}
                testId={`folder-tab-${t.slug}`}
                onOpen={() => { if (!drag.current || drag.current.moved < 6) navigate(`/topic/${t.slug}`); }}
              />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="flex justify-center gap-2 -mt-4">
        <button onClick={() => nudge(1)} data-testid="folder-carousel-prev" className="w-11 h-11 rounded-full border border-black grid place-items-center hover:bg-black hover:text-white transition-colors" aria-label="previous folder"><ArrowLeft className="w-4 h-4" /></button>
        <button onClick={() => nudge(-1)} data-testid="folder-carousel-next" className="w-11 h-11 rounded-full border border-black grid place-items-center hover:bg-black hover:text-white transition-colors" aria-label="next folder"><ArrowRight className="w-4 h-4" /></button>
      </div>
    </div>
  );
};
