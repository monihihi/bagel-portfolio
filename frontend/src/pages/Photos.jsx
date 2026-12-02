import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MaskText, Reveal } from "../components/Motion";
import { TopicFolders } from "../components/folders/TopicFolders";
import { Dialog, DialogContent, DialogTitle } from "../components/ui/dialog";
import { usePhotos, imgSrc, fmtDate } from "../lib/api";
import { topicBy } from "../lib/topics";

export const PhotoGrid = ({ photos, onOpen }) => (
  <div className="columns-2 md:columns-3 lg:columns-4 gap-4 sm:gap-6 [&>*]:mb-4 sm:[&>*]:mb-6">
    {photos.map((ph, i) => (
      <Reveal key={ph.id} delay={(i % 4) * 0.06} className="break-inside-avoid">
        <button onClick={() => onOpen(ph)} className={`frame frame-${ph.topic} group block w-full text-left`} data-testid="photo-card-item">
          <div className="overflow-hidden">
            <img src={imgSrc(ph.image)} alt={ph.title} loading="lazy" className="w-full h-auto block transition-transform duration-700 group-hover:scale-105" />
          </div>
          <p className="frame-label">{ph.title}.jpg</p>
        </button>
      </Reveal>
    ))}
  </div>
);

export default function Photos() {
  const [params, setParams] = useSearchParams();
  const topic = params.get("topic") || "all";
  const { items: photos, isLoading } = usePhotos(topic);
  const [open, setOpen] = useState(null);
  const t = open ? topicBy(open.topic) : null;
  return (
    <main className="pt-24 px-5 sm:px-10" data-testid="photos-page">
      <MaskText lines={["camera", "roll"]} className="font-black tracking-mega leading-[0.8] text-[22vw] sm:text-[14vw]" lineClass="even:text-[#d9a400]" />
      <p className="mt-6 max-w-md text-zinc-700 tracking-tight">each folder frames its photos differently: blue for screen, glitter for excess, lace for ornament, booth for self, yolk for everyday.</p>
      <TopicFolders value={topic} onChange={(v) => setParams(v === "all" ? {} : { topic: v })} />
      <div className="pt-6">
        <PhotoGrid photos={photos} onOpen={setOpen} />
        {!isLoading && photos.length === 0 && <p className="text-zinc-600 font-mono text-sm uppercase" data-testid="photos-empty">no photos in this folder yet.</p>}
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl p-3 bg-white rounded-none border-2 border-black" data-testid="photo-lightbox">
          <DialogTitle className="sr-only">{open?.title}</DialogTitle>
          {open && (
            <>
              <img src={imgSrc(open.image)} alt={open.title} className="w-full max-h-[75vh] object-contain bg-zinc-50" />
              <div className="flex items-center justify-between gap-4 px-1 pt-2 text-sm">
                <span className="font-black tracking-tighter text-xl">{open.title}.jpg</span>
                <span className="font-mono text-[11px] uppercase" style={{ color: t?.ink }}>{t?.file} · {fmtDate(open.created_at)}</span>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
