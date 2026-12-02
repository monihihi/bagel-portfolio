import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MaskText, Reveal } from "../components/Motion";
import { Folder } from "../components/folders/Folder";
import { IMG, TOPICS } from "../lib/topics";
import { useNavigate } from "react-router-dom";

const Strip = ({ imgs, className, testId }) => (
  <div className={`bg-[#111] p-2 flex flex-col gap-2 w-[150px] sm:w-[190px] shadow-2xl ${className}`} data-testid={testId}>
    {imgs.map((src, i) => (
      <img key={i} src={src} alt="photobooth frame" className="w-full aspect-[4/5] object-cover grayscale contrast-125" />
    ))}
  </div>
);

export default function About() {
  const navigate = useNavigate();
  return (
    <main className="pt-24 px-5 sm:px-10" data-testid="about-page">
      <section className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-6 items-center min-h-[80vh]">
        <div className="max-w-xl">
          <MaskText lines={["hello!"]} className="inline-block" lineClass="bg-black text-white font-black tracking-tighter text-6xl sm:text-8xl px-4 pb-2 leading-none" />
          <Reveal delay={0.3}>
            <div className="mt-8 space-y-5 text-base sm:text-lg font-semibold tracking-tight leading-snug text-zinc-900" data-testid="about-bio">
              <p>I'm manasa.</p>
              <p className="text-zinc-500">[write a few lines about yourself here: what you study, what you make, what you can't stop thinking about.]</p>
              <p>
                this site is my seminar portfolio, built like a computer desktop that somehow ended up on a bagel. every file is a post, every folder is a topic, and every topic has its own texture.
              </p>
              <p className="text-zinc-500">[add your seminar course name, the assignment brief, or anything your professor should know.]</p>
            </div>
          </Reveal>
        </div>
        <div className="relative h-[560px] sm:h-[640px]">
          <motion.div initial={{ y: 80, rotate: 0, opacity: 0 }} animate={{ y: 0, rotate: -4, opacity: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }} className="absolute left-[8%] top-0">
            <Strip imgs={IMG.booth.slice(0, 3)} testId="about-strip-1" />
          </motion.div>
          <motion.div initial={{ y: 120, rotate: 0, opacity: 0 }} animate={{ y: 40, rotate: 5, opacity: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }} className="absolute right-[6%] top-0">
            <Strip imgs={[IMG.booth[3], IMG.booth[1], IMG.booth[0]]} testId="about-strip-2" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="crayon absolute inset-x-0 top-[22%] text-center text-[#8a1538] text-[26vw] sm:text-[11rem] leading-[0.8] pointer-events-none"
            data-testid="about-crayon-title"
          >
            about<br />myself
          </motion.p>
        </div>
      </section>

      <section className="pt-24">
        <MaskText inView lines={["filed under"]} className="font-black tracking-mega text-5xl sm:text-7xl leading-[0.9]" />
        <p className="mt-4 max-w-lg text-zinc-700 tracking-tight">the things i keep coming back to. open a folder to see the posts and photos that live inside it.</p>
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-14">
          {TOPICS.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.08}>
              <div className="folder-wobble" style={{ animationDelay: `${i * -1.1}s` }}>
                <Folder topic={t} width={Math.min(220, 160)} onOpen={() => navigate(`/topic/${t.slug}`)} testId={`about-folder-${t.slug}`} />
              </div>
              <p className="mt-3 text-sm text-zinc-700 tracking-tight max-w-[180px]">{t.blurb}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link to="/blog" className="pill-link" data-testid="about-to-blog">read the blog</Link>
          <Link to="/photos" className="pill-link" data-testid="about-to-photos">see the photos</Link>
        </div>
      </section>
    </main>
  );
}
