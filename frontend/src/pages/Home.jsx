import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BagelHero } from "../components/bagel/BagelHero";
import { FolderCarousel } from "../components/folders/FolderCarousel";
import { Marquee, MaskText, Reveal } from "../components/Motion";
import { usePosts, usePhotos, imgSrc, fmtDate } from "../lib/api";
import { topicBy } from "../lib/topics";

const FinderList = ({ posts }) => (
  <div className="mac-window overflow-hidden" data-testid="finder-list">
    <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[2fr_1fr_1fr_auto] gap-4 px-4 py-2 text-[11px] font-mono uppercase text-zinc-600 border-b border-black/10 bg-[#f6f6f6]">
      <span>name</span><span className="hidden sm:block">where</span><span className="hidden sm:block">date modified</span><span>kind</span>
    </div>
    {posts.slice(0, 6).map((p, i) => {
      const t = topicBy(p.topic);
      return (
        <Link
          key={p.id}
          to={`/blog/${p.slug}`}
          data-testid={`finder-row-${p.slug}`}
          className={`group grid grid-cols-[1fr_auto] sm:grid-cols-[2fr_1fr_1fr_auto] gap-4 items-center px-4 py-3 hover:bg-[#1f5bff] hover:text-white transition-colors ${i % 2 ? "bg-[#f7f9ff]" : ""}`}
        >
          <span className="flex items-center gap-3 min-w-0">
            <img src={imgSrc(p.cover)} alt="" className="w-9 h-9 object-cover border border-black/10 shrink-0" />
            <span className="font-bold tracking-tight truncate">{p.title}</span>
          </span>
          <span className="hidden sm:block text-sm font-semibold" style={{ color: "inherit" }}>
            <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: t?.tab }} />{t?.name}/
          </span>
          <span className="hidden sm:block text-sm opacity-80">{fmtDate(p.created_at)}</span>
          <span className="font-mono text-[11px] uppercase">.{p.ext}</span>
        </Link>
      );
    })}
  </div>
);

export default function Home() {
  const { items: posts } = usePosts();
  const { items: photos } = usePhotos();
  return (
    <main data-testid="home-page">
      <BagelHero posts={posts} />

      <Marquee
        speed={80}
        className="border-y-2 border-black py-4 text-2xl sm:text-4xl font-black tracking-tighter"
        items={["ubiquitous but inimitable", "a desktop on a bagel", "file everything under feeling", "ble$$ed", "glitter never leaves", "four frames, one self"]}
      />

      <section id="folders" className="px-5 sm:px-10 pt-24 sm:pt-32">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-end">
          <MaskText inView lines={["the filing", "cabinet."]} className="font-black tracking-mega leading-[0.85] text-6xl sm:text-8xl" />
          <Reveal>
            <p className="max-w-md text-base sm:text-lg tracking-tight text-zinc-800">
              five folders, five textures. each one ties the about, blog and photo pages together by topic. spin them, drag them, open one.
            </p>
          </Reveal>
        </div>
        <FolderCarousel />
      </section>

      <section className="px-5 sm:px-10 pt-28">
        <div className="flex items-end justify-between gap-4 mb-8">
          <MaskText inView lines={["recently", "modified"]} className="font-black tracking-mega leading-[0.85] text-5xl sm:text-7xl text-[#1f5bff]" />
          <Link to="/blog" data-testid="home-all-posts-link" className="pill-link">all posts <ArrowUpRight className="w-4 h-4" /></Link>
        </div>
        <Reveal><FinderList posts={posts} /></Reveal>
      </section>

      <section className="pt-28">
        <div className="px-5 sm:px-10 flex items-end justify-between gap-4 mb-8">
          <MaskText inView lines={["camera", "roll."]} className="font-black tracking-mega leading-[0.85] text-5xl sm:text-7xl" />
          <Link to="/photos" data-testid="home-all-photos-link" className="pill-link">all photos <ArrowUpRight className="w-4 h-4" /></Link>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track gap-4 px-4" style={{ animationDuration: "90s" }}>
            {[...photos, ...photos].map((ph, i) => (
              <Link to="/photos" key={`${ph.id}-${i}`} className="block shrink-0 w-[220px] sm:w-[300px]" data-testid={i < photos.length ? `home-photo-${ph.id}` : undefined}>
                <div className="aspect-[3/4] overflow-hidden bg-zinc-100">
                  <img src={imgSrc(ph.image)} alt={ph.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
                <p className="mt-2 text-[12px] font-mono uppercase text-zinc-700">{ph.title}.jpg</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
