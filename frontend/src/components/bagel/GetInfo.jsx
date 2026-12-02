import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { imgSrc } from "../../lib/api";
import { topicBy } from "../../lib/topics";
import { FolderGlyph } from "../Logo";

export const GetInfo = ({ info, className = "" }) => {
  if (!info) return null;
  const t = info.post ? topicBy(info.post.topic) : null;
  return (
    <div className={`mac-window w-[300px] ${className}`} data-testid="get-info-panel">
      <div className="flex items-center gap-1.5 px-3 h-7 border-b border-black/10 bg-[#f3f3f3]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[11px] font-medium truncate">Get Info — {info.label}</span>
      </div>
      <div className="p-3 flex gap-3">
        {info.img ? (
          <img src={imgSrc(info.img)} alt="" className="w-20 h-20 object-cover border border-black/10 shrink-0" />
        ) : (
          <div className="w-20 h-20 grid place-items-center shrink-0 bg-[#f6f6f6]"><FolderGlyph color={info.color} className="w-12 h-10" /></div>
        )}
        <div className="min-w-0 text-[12px] leading-snug">
          <p className="font-bold text-[14px] tracking-tight truncate">{info.label}</p>
          <p className="text-zinc-600">Kind: {info.kind === "post" ? `${info.post.ext} document` : "folder"}</p>
          {t && <p style={{ color: t.ink }} className="font-semibold">Where: {t.file}</p>}
          <p className="text-zinc-700 mt-1 line-clamp-2">{info.post?.excerpt || info.blurb}</p>
        </div>
      </div>
      <Link
        to={info.to}
        data-testid="get-info-open-link"
        className="flex items-center justify-between px-3 py-2 border-t border-black/10 text-[12px] font-bold hover:bg-[#1f5bff] hover:text-white transition-colors"
      >
        open file <ArrowUpRight className="w-4 h-4" />
      </Link>
    </div>
  );
};
