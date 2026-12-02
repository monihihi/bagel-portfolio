import { motion } from "framer-motion";
import { TOPICS } from "../../lib/topics";
import { Folder } from "./Folder";

export const TopicFolders = ({ value, onChange, allLabel = "everything" }) => (
  <div className="flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar pt-8 pb-6 px-1 -mx-1" style={{ perspective: "900px" }} data-testid="topic-folders">
    <button
      onClick={() => onChange("all")}
      data-testid="topic-filter-all"
      className={`shrink-0 self-end h-[84px] px-5 rounded-xl border-2 border-black font-black tracking-tighter text-lg transition-colors ${value === "all" ? "bg-black text-white" : "bg-white hover:bg-[#ffd400]"}`}
    >
      {allLabel}
    </button>
    {TOPICS.map((t, i) => (
      <motion.div
        key={t.slug}
        className="shrink-0 folder-wobble"
        style={{ animationDelay: `${i * -1.3}s` }}
        animate={{ y: value === t.slug ? -14 : 0 }}
        whileHover={{ rotateY: 360, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
      >
        <div className={value === t.slug ? "ring-4 ring-offset-4 rounded-xl" : ""} style={{ "--tw-ring-color": t.tab }}>
          <Folder topic={t} width={132} testId={`topic-filter-${t.slug}`} onOpen={() => onChange(t.slug)} />
        </div>
      </motion.div>
    ))}
  </div>
);
