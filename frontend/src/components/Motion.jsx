import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

const lineV = {
  hidden: { y: "112%" },
  show: (i) => ({ y: "0%", transition: { duration: 1.1, ease: EASE, delay: i * 0.11 } }),
};

export const MaskText = ({ lines, className = "", lineClass = "", inView = false, delay = 0, as = "div" }) => {
  const Tag = motion[as];
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.15 } }
    : { animate: "show" };
  return (
    <Tag className={className} initial="hidden" {...trigger} transition={{ delayChildren: delay }}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <motion.span className={`block ${lineClass}`} variants={lineV} custom={i + delay * 9}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export const Reveal = ({ children, className = "", delay = 0, y = 32 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

export const Marquee = ({ items, speed = 70, className = "" }) => (
  <div className={`overflow-hidden whitespace-nowrap ${className}`} data-testid="editorial-marquee">
    <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
      {[...items, ...items].map((it, i) => (
        <span key={i} className="inline-flex items-center gap-6 pr-6">
          {it}
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#1f5bff]" />
        </span>
      ))}
    </div>
  </div>
);
