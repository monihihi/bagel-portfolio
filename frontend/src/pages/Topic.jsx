import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MaskText, Reveal } from "../components/Motion";
import { Folder } from "../components/folders/Folder";
import { PostCard } from "./Blog";
import { PhotoGrid } from "./Photos";
import { Dialog, DialogContent, DialogTitle } from "../components/ui/dialog";
import { usePosts, usePhotos, imgSrc } from "../lib/api";
import { IMG, TOPICS, topicBy } from "../lib/topics";

export default function Topic() {
  const { slug } = useParams();
  const topic = topicBy(slug);
  const navigate = useNavigate();
  const { items: posts } = usePosts(topic ? slug : "all");
  const { items: photos } = usePhotos(topic ? slug : "all");
  const [open, setOpen] = useState(null);

  if (!topic) {
    return (
      <main className="pt-32 px-5 sm:px-10" data-testid="topic-not-found">
        <p className="font-black text-6xl tracking-tighter">no such folder.</p>
        <Link to="/" className="pill-link mt-6 inline-flex">back to the bagel</Link>
      </main>
    );
  }
  const others = TOPICS.filter((t) => t.slug !== slug);
  return (
    <main className="pt-10" data-testid="topic-page">
      <section className="relative h-[62vh] min-h-[420px] overflow-hidden" style={{ background: topic.tab }}>
        <div className="absolute inset-0 bg-cover bg-center scale-110" style={topic.style} />
        {topic.booth && <div className="absolute inset-0 grid grid-cols-4">{[0, 1, 2, 3].map((i) => <img key={i} src={IMG.booth[i]} alt="" className="w-full h-full object-cover grayscale" />)}</div>}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 px-5 sm:px-10 pb-8">
          <p className="font-mono text-xs uppercase mb-3 bg-white inline-block px-2 py-1">{topic.file}</p>
          <MaskText as="h1" lines={[`${topic.name}/`]} className="font-black tracking-mega leading-[0.8] text-[22vw] sm:text-[14vw]" lineClass="" />
        </div>
      </section>
      <div className="px-5 sm:px-10">
        <Reveal>
          <p className="mt-8 max-w-2xl text-2xl sm:text-3xl font-bold tracking-tighter leading-tight" style={{ color: topic.ink }} data-testid="topic-blurb">{topic.blurb}</p>
        </Reveal>

        <div className="mt-20 flex items-baseline justify-between gap-4">
          <h2 className="font-black text-4xl sm:text-6xl tracking-tighter">posts <span className="text-zinc-400">{posts.length}</span></h2>
          <Link to={`/blog?topic=${slug}`} className="pill-link" data-testid="topic-to-blog">in blog</Link>
        </div>
        <section className="grid md:grid-cols-12 gap-x-8 gap-y-16 pt-10">
          {posts.map((p, i) => <PostCard key={p.id} p={p} i={i} />)}
          {posts.length === 0 && <p className="md:col-span-12 font-mono text-sm uppercase text-zinc-600">no posts filed here yet.</p>}
        </section>

        <div className="mt-24 flex items-baseline justify-between gap-4">
          <h2 className="font-black text-4xl sm:text-6xl tracking-tighter">photos <span className="text-zinc-400">{photos.length}</span></h2>
          <Link to={`/photos?topic=${slug}`} className="pill-link" data-testid="topic-to-photos">in photos</Link>
        </div>
        <div className="pt-10"><PhotoGrid photos={photos} onOpen={setOpen} /></div>

        <h2 className="mt-24 font-black text-4xl sm:text-6xl tracking-tighter">other folders</h2>
        <div className="mt-14 flex gap-6 overflow-x-auto no-scrollbar pb-4 pt-4">
          {others.map((t, i) => (
            <div key={t.slug} className="shrink-0 folder-wobble" style={{ animationDelay: `${i * -1.2}s` }}>
              <Folder topic={t} width={170} onOpen={() => navigate(`/topic/${t.slug}`)} testId={`topic-other-${t.slug}`} />
            </div>
          ))}
        </div>
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl p-3 bg-white rounded-none border-2 border-black" data-testid="topic-photo-lightbox">
          <DialogTitle className="sr-only">{open?.title}</DialogTitle>
          {open && <img src={imgSrc(open.image)} alt={open.title} className="w-full max-h-[80vh] object-contain" />}
        </DialogContent>
      </Dialog>
    </main>
  );
}
