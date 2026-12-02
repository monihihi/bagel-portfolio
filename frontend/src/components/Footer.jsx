import { Link } from "react-router-dom";
import { IMG } from "../lib/topics";

export const Footer = () => (
  <footer className="relative mt-24" data-testid="site-footer">
    <div
      className="lace-edge h-28 sm:h-36"
      style={{ backgroundImage: `url(${IMG.lace})` }}
      aria-hidden
    />
    <div className="bg-[#0c0c0e] text-white px-5 sm:px-10 pt-14 pb-10">
      <p className="font-black tracking-tightest leading-[0.85] text-[16vw] sm:text-[11vw] text-[#1f5bff]">
        see you on<br />the bagel.
      </p>
      <div className="mt-12 flex flex-wrap items-end gap-x-8 gap-y-3 text-sm text-zinc-300">
        <Link to="/about" className="hover:text-white" data-testid="footer-link-about">about</Link>
        <Link to="/blog" className="hover:text-white" data-testid="footer-link-blog">blog</Link>
        <Link to="/photos" className="hover:text-white" data-testid="footer-link-photos">photos</Link>
        <span className="ml-auto font-mono text-xs uppercase">© {new Date().getFullYear()} manasa · ubiquitous but inimitable</span>
      </div>
    </div>
  </footer>
);
