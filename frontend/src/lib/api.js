// Static data layer. Posts and photos come from src/data/content.js
// (no backend or database). The hook names match the old API version
// so the pages did not need to change.
import { POSTS, PHOTOS } from "../data/content";

const byNewest = (a, b) => (a.created_at < b.created_at ? 1 : a.created_at > b.created_at ? -1 : 0);

const ALL_POSTS = POSTS.map((p) => ({ ...p, id: p.slug })).sort(byNewest);
const ALL_PHOTOS = PHOTOS.map((p, i) => ({ ...p, id: `photo-${i + 1}` })).sort(byNewest);

const filterTopic = (items, topic) => (topic && topic !== "all" ? items.filter((i) => i.topic === topic) : items);

export const usePosts = (topic = "all") => ({
  items: filterTopic(ALL_POSTS, topic),
  isLoading: false,
  isError: false,
});

export const usePhotos = (topic = "all") => ({
  items: filterTopic(ALL_PHOTOS, topic),
  isLoading: false,
  isError: false,
});

export const usePost = (slug) => {
  const data = ALL_POSTS.find((p) => p.slug === slug);
  return { data, isLoading: false, isError: !data };
};

// Full links and data: URLs pass through. Local files such as "/images/me.jpg"
// are resolved against the site's base path so they also work on GitHub Pages.
export const imgSrc = (src) => {
  if (!src) return "";
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  const base = (process.env.PUBLIC_URL || "").replace(/\/$/, "");
  return `${base}${src.startsWith("/") ? "" : "/"}${src}`;
};

export const fmtDate = (iso) => {
  const s = /^\d{4}-\d{2}-\d{2}$/.test(iso || "") ? `${iso}T12:00:00` : iso;
  const d = new Date(s);
  return isNaN(d) ? "" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};
