import { useEffect } from "react";
import "@/App.css";
import { HashRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "./components/ui/sonner";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Post from "./pages/Post";
import Photos from "./pages/Photos";
import Topic from "./pages/Topic";

const SmoothScroll = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); window.__lenis = null; };
  }, []);
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const NotFound = () => (
  <main className="pt-32 px-5 sm:px-10" data-testid="not-found-page">
    <p className="font-black text-7xl tracking-tighter">404.<br />file moved to trash.</p>
    <Link to="/" className="pill-link mt-8 inline-flex">back to the bagel</Link>
  </main>
);

function App() {
  return (
    <HashRouter>
      <SmoothScroll />
      <div className="grain" aria-hidden />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Post />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/topic/:slug" element={<Topic />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Toaster position="bottom-center" />
    </HashRouter>
  );
}

export default App;
