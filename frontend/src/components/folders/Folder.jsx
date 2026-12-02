import { IMG } from "../../lib/topics";

const Booth = () => (
  <span className="absolute inset-0 flex gap-2 p-2 pl-3 bg-[#f4f1ec]">
    {[0, 1].map((col) => (
      <span key={col} className="flex flex-col gap-1 bg-black p-1 w-[34%] -rotate-2 odd:rotate-3">
        {IMG.booth.slice(col, col + 3).map((src) => (
          <img key={src} src={src} alt="" className="w-full flex-1 min-h-0 object-cover grayscale" draggable={false} />
        ))}
      </span>
    ))}
    <span className="crayon absolute right-2 top-2 text-[#8a1538] text-3xl rotate-[-8deg]">me!</span>
  </span>
);

export const Folder = ({ topic, width = 240, onOpen, count, testId }) => (
  <button
    type="button"
    onClick={onOpen}
    data-testid={testId || `folder-${topic.slug}`}
    className="relative block text-left group"
    style={{ width, height: width * 0.76 }}
  >
    <span className="absolute -top-[20px] left-0 h-[24px] w-[46%] rounded-t-[10px] flex items-center px-3" style={{ background: topic.tab }}>
      <span className="text-[10px] font-mono uppercase" style={{ color: topic.slug === "everyday" ? "#000" : "#fff" }}>{topic.name}</span>
    </span>
    <span className="absolute inset-x-3 -top-2 h-8 bg-white border border-black/10 rounded-sm transition-transform duration-500 group-hover:-translate-y-3" />
    <span className="absolute inset-0 rounded-[12px] rounded-tl-none overflow-hidden border border-black/15 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.5)]" style={{ background: topic.tab }}>
      <span className="absolute inset-0 bg-cover bg-center" style={topic.style} />
      {topic.booth && <Booth />}
    </span>
    <span className="absolute left-3 right-3 bottom-3 bg-white/95 px-3 py-2 border border-black/10">
      <span className="block font-mono text-[10px] uppercase text-zinc-600">{topic.file}{count != null ? ` · ${count} items` : ""}</span>
      <span className="block font-black text-xl sm:text-2xl tracking-tighter leading-none mt-0.5" style={{ color: topic.ink }}>{topic.name}</span>
    </span>
  </button>
);
