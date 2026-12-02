import { Link, useSearchParams } from "react-router-dom";
import { MaskText, Reveal } from "../components/Motion";
import { TopicFolders } from "../components/folders/TopicFolders";
import { usePosts, imgSrc, fmtDate } from "../lib/api";
import { topicBy } from "../lib/topics";

const SPANS = ["md:col-span-7", "md:col-span-5 md:mt-24", "md:col-span-5", "md:col-span-7 md:-mt-16"];

export const PostCard = ({ p, i }) => {
  const t = topicBy(p.topic);
  return (
    <Reveal className={`${SPANS[i % 4]}`} delay={(i % 2) * 0.08}>
      <Link to={`/blog/${p.slug}`} className="group block" data-testid="blog-card-item">
        <div className="relative overflow-hidden aspect-[4/3] bg-zinc-100" style={{ clipPath: "inset(0 round 4px)" }}>
          <img src={imgSrc(p.cover)} alt={p.title} className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" loading="lazy" />
          <span className="absolute top-3 left-3 px-2 py-1 text-[11px] font-mono uppercase text-white" style={{ background: t?.tab, color: p.topic === "everyday" ? "#000" : "#fff" }}>
            {t?.name}/
          </span>
          <span className="absolute bottom-3 right-3 px-2 py-1 bg-white text-[11px] font-mono uppercase">.{p.ext}</span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-6">
          <h3 className="font-black text-2xl sm:text-3xl tracking-tighter leading-[0.95] group-hover:text-[#1f5bff] transition-colors">{p.title}</h3>
          <span className="shrink-0 text-xs font-mono uppercase text-zinc-600 pt-1">{fmtDate(p.created_at)}</span>
        </div>
        <p className="mt-2 text-zinc-700 tracking-tight max-w-md">{p.excerpt}</p>
      </Link>
    </Reveal>
  );
};

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const topic = params.get("topic") || "all";
  const { items: posts, isLoading } = usePosts(topic);
  return (
    <main className="pt-24 px-5 sm:px-10" data-testid="blog-page">
      <MaskText lines={["ble$$ed", "dispatches"]} className="font-black tracking-mega leading-[0.8] text-[19vw] sm:text-[13vw] text-[#1f5bff]" />
      <p className="mt-6 max-w-md text-zinc-700 tracking-tight">every file pinned to the bagel, opened up. filter by folder.</p>
      <TopicFolders value={topic} onChange={(v) => setParams(v === "all" ? {} : { topic: v })} />
      <section className="grid md:grid-cols-12 gap-x-8 gap-y-16 pt-8">
        {posts.map((p, i) => <PostCard key={p.id} p={p} i={i} />)}
        {!isLoading && posts.length === 0 && (
          <p className="md:col-span-12 text-zinc-600 font-mono text-sm uppercase" data-testid="blog-empty">this folder is empty. for now.</p>
        )}
      </section>
    </main>
  );
}
