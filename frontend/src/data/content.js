// ─────────────────────────────────────────────────────────────
//  ALL OF THE SITE'S POSTS AND PHOTOS LIVE IN THIS FILE.
//  Edit the text and image links below, save, and the site updates.
//
//  Images: use a full link (https://...) OR put a file in
//  frontend/public/images/ and write "/images/my-photo.jpg".
//
//  topic must be one of: screen, excess, ornament, self, everyday
//  (these are defined in src/lib/topics.js)
//  ext is just the fake file extension shown on the bagel (e.g. "pdf").
//  Blank lines in `content` start a new paragraph.
//  The newest created_at shows first. Format: "YYYY-MM-DD".
// ─────────────────────────────────────────────────────────────

const U = "https://images.unsplash.com/";
const Q = "?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=80&w=1400";

// Sample images. Swap these for your own.
const IMG = {
  glitter: U + "photo-1618593422919-6652eb784310" + Q,
  glitter2: U + "photo-1545873692-64145c8c42ed" + Q,
  lace: U + "photo-1702634387572-9ae087ab828d" + Q,
  lace2: U + "photo-1558568368-dc03d41f78df" + Q,
  sea: U + "photo-1789408263828-c8c057a298b4" + Q,
  sea2: U + "photo-1612387626338-dd8c3c4a8764" + Q,
  sea3: U + "photo-1589566823954-99c9a30ced9b" + Q,
  booth: U + "photo-1506863530036-1efeddceb993" + Q,
  booth2: U + "photo-1620122303020-87ec826cf70d" + Q,
  booth3: U + "photo-1508184964240-ee96bb9677a7" + Q,
  yolk: U + "photo-1787869644579-0e0a2bac8486" + Q,
  yolk2: U + "photo-1769096914324-c8186f3ae3b6" + Q,
  bagels: U + "photo-1775911189121-e8caae0f991b" + Q,
  bagels2: U + "photo-1627308595260-6fad84c40413" + Q,
};

const SAMPLE_TEXT = "This is a sample entry. Replace it in src/data/content.js with your own writing.\n\nEvery file on a desktop is a small promise: I will come back to this. The bagel is the same promise in bread form. Round, ordinary, everywhere, and still no two are alike.\n\nUbiquitous but inimitable. That is the brief of this whole site. Things that show up everywhere, and somehow still feel like they could only belong to one person.";

export const POSTS = [
  {
    slug: "blessed",
    title: "ble$$ed.tiff",
    topic: "screen",
    ext: "tiff",
    excerpt: "On blue text, salt water and the internet's favourite word.",
    cover: IMG.sea,
    created_at: "2026-11-30",
    content: SAMPLE_TEXT,
  },
  {
    slug: "everything-bagel",
    title: "everything_bagel.pdf",
    topic: "everyday",
    ext: "pdf",
    excerpt: "Why a bagel is the perfect interface: a hole in the middle and everything on top.",
    cover: IMG.bagels,
    created_at: "2026-11-27",
    content: SAMPLE_TEXT,
  },
  {
    slug: "glitter-in-the-sink",
    title: "glitter_in_the_sink.jpg",
    topic: "excess",
    ext: "jpg",
    excerpt: "Glitter never leaves. Neither do the things we post.",
    cover: IMG.glitter,
    created_at: "2026-11-24",
    content: SAMPLE_TEXT,
  },
  {
    slug: "lace-edges",
    title: "lace_edges.png",
    topic: "ornament",
    ext: "png",
    excerpt: "Notes on borders, trims and the decorative edge of a page.",
    cover: IMG.lace,
    created_at: "2026-11-21",
    content: SAMPLE_TEXT,
  },
  {
    slug: "photobooth-four-frames",
    title: "four_frames.mov",
    topic: "self",
    ext: "mov",
    excerpt: "Four frames, one self, zero retakes.",
    cover: IMG.booth,
    created_at: "2026-11-18",
    content: SAMPLE_TEXT,
  },
  {
    slug: "yellow-umbrella",
    title: "yellow_umbrella.heic",
    topic: "everyday",
    ext: "heic",
    excerpt: "A yellow umbrella on a rock, and other bright accidents.",
    cover: IMG.yolk,
    created_at: "2026-11-15",
    content: SAMPLE_TEXT,
  },
  {
    slug: "tab-hoarding",
    title: "47_open_tabs.webloc",
    topic: "screen",
    ext: "webloc",
    excerpt: "A short diary of the tabs I refuse to close.",
    cover: IMG.sea3,
    created_at: "2026-11-12",
    content: SAMPLE_TEXT,
  },
  {
    slug: "sparkle-tax",
    title: "sparkle_tax.txt",
    topic: "excess",
    ext: "txt",
    excerpt: "What does it cost to be shiny every day?",
    cover: IMG.glitter2,
    created_at: "2026-11-09",
    content: SAMPLE_TEXT,
  },
];

export const PHOTOS = [
  { title: "sea, overexposed", topic: "screen", image: IMG.sea, created_at: "2026-11-30" },
  { title: "salt + blue", topic: "screen", image: IMG.sea2, created_at: "2026-11-29" },
  { title: "two swimmers", topic: "screen", image: IMG.sea3, created_at: "2026-11-28" },
  { title: "sink glitter", topic: "excess", image: IMG.glitter, created_at: "2026-11-27" },
  { title: "gold dust", topic: "excess", image: IMG.glitter2, created_at: "2026-11-26" },
  { title: "lace wall", topic: "ornament", image: IMG.lace, created_at: "2026-11-25" },
  { title: "white trim", topic: "ornament", image: IMG.lace2, created_at: "2026-11-24" },
  { title: "frame 01", topic: "self", image: IMG.booth, created_at: "2026-11-23" },
  { title: "frame 02", topic: "self", image: IMG.booth2, created_at: "2026-11-22" },
  { title: "frame 03", topic: "self", image: IMG.booth3, created_at: "2026-11-21" },
  { title: "yellow umbrella", topic: "everyday", image: IMG.yolk, created_at: "2026-11-20" },
  { title: "sunflower hands", topic: "everyday", image: IMG.yolk2, created_at: "2026-11-19" },
  { title: "bagel stack", topic: "everyday", image: IMG.bagels, created_at: "2026-11-18" },
  { title: "bagel tray", topic: "everyday", image: IMG.bagels2, created_at: "2026-11-17" },
];
