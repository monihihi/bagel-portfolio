import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MaskText, Reveal } from "../components/Motion";
import { usePost, usePosts, imgSrc, fmtDate } from "../lib/api";
import { topicBy } from "../lib/topics";

export default function Post() {
  const { slug } = useParams();
  const { data: post, isLoading, isError } = usePost(slug);
  const { items: all } = usePosts();
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 120]);

  if (isLoading) return <main className="pt-32 px-5 font-mono text-sm uppercase" data-testid="post-loading">opening file…</main>;
  if (isError || !post) {
    return (
      <main className="pt-32 px-5 sm:px-10" data-testid="post-not-found">
        <p className="font-black text-6xl tracking-tighter">file not found.</p>
        <Link to="/blog" className="pill-link mt-6 inline-flex">back to blog</Link>
      </main>
    );
  }
  const t = topicBy(post.topic);
  const idx = all.findIndex((p) => p.slug === post.slug);
  const next = all.length > 1 ? all[(idx + 1) % all.length] : null;
  const paras = (post.content || "").split(/\n{2,}/).filter(Boolean);

  return (
    <main className="pt-20" data-testid="post-page">
      <div className="px-5 sm:px-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#1f5bff]" data-testid="post-back-link">
          <ArrowLeft className="w-4 h-4" /> all dispatches
        </Link>
        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-mono uppercase">
          <Link to={`/topic/${post.topic}`} className="px-2 py-1" style={{ background: t?.tab, color: post.topic === "everyday" ? "#000" : "#fff" }} data-testid="post-topic-link">
            {t?.file}
          </Link>
          <span className="text-zinc-600">{fmtDate(post.created_at)}</span>
          <span className="text-zinc-600">.{post.ext}</span>
        </div>
        <MaskText as="h1" lines={[post.title]} className="mt-4 font-black tracking-mega leading-[0.85] text-5xl sm:text-7xl lg:text-8xl break-words" />
      </div>
      {post.cover && (
        <div className="mt-10 mx-5 sm:mx-10 overflow-hidden h-[52vh] sm:h-[70vh]" style={{ clipPath: "inset(0 round 6px)" }}>
          <motion.img style={{ y: imgY, scale: 1.2 }} src={imgSrc(post.cover)} alt={post.title} className="w-full h-full object-cover" data-testid="post-cover" />
        </div>
      )}
      <article className="px-5 sm:px-10 mt-14 grid lg:grid-cols-[1fr_2fr] gap-10">
        <aside className="text-sm text-zinc-700 tracking-tight lg:sticky lg:top-24 self-start">
          <p className="font-bold text-black text-lg leading-snug">{post.excerpt}</p>
          <p className="mt-4 font-mono text-[11px] uppercase">filed by manasa</p>
        </aside>
        <div className="max-w-2xl space-y-6 text-lg sm:text-xl tracking-tight leading-relaxed" data-testid="post-content">
          {paras.map((p, i) => (
            <Reveal key={i} y={18}><p className={i === 0 ? "first-letter:text-6xl first-letter:font-black first-letter:float-left first-letter:mr-2 first-letter:leading-[0.8]" : ""} style={i === 0 ? { "--tw-text-opacity": 1 } : undefined}>{p}</p></Reveal>
          ))}
        </div>
      </article>
      {next && next.slug !== post.slug && (
        <Link to={`/blog/${next.slug}`} className="group mt-24 mx-5 sm:mx-10 flex items-end justify-between border-t-2 border-black pt-6" data-testid="post-next-link">
          <div>
            <p className="font-mono text-xs uppercase text-zinc-600">next file</p>
            <p className="font-black text-4xl sm:text-6xl tracking-tighter group-hover:text-[#1f5bff] transition-colors">{next.title}</p>
          </div>
          <ArrowUpRight className="w-10 h-10 transition-transform duration-500 group-hover:rotate-45" />
        </Link>
      )}
    </main>
  );
}
