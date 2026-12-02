const U = "https://images.unsplash.com/";
const Q = "?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=75&w=900";

export const IMG = {
  sea: U + "photo-1789408263828-c8c057a298b4" + Q,
  glitter: U + "photo-1618593422919-6652eb784310" + Q,
  lace: U + "photo-1702634387572-9ae087ab828d" + Q,
  booth: [
    U + "photo-1506863530036-1efeddceb993" + Q,
    U + "photo-1620122303020-87ec826cf70d" + Q,
    U + "photo-1508184964240-ee96bb9677a7" + Q,
    U + "photo-1533933269825-da140ad3132f" + Q,
  ],
  yolk: U + "photo-1787869644579-0e0a2bac8486" + Q,
};

export const TOPICS = [
  {
    slug: "screen",
    name: "screen",
    file: "01_screen.fldr",
    tab: "#1f5bff",
    ink: "#1f5bff",
    blurb: "ble$$ed blue. salt water, blue links and the internet's favourite words.",
    style: { backgroundImage: `linear-gradient(140deg, rgba(31,91,255,.6), rgba(0,210,255,.1)), url(${IMG.sea})` },
  },
  {
    slug: "excess",
    name: "excess",
    file: "02_excess.fldr",
    tab: "#d9a400",
    ink: "#b88a00",
    blurb: "glitter in the sink. the things that never fully wash off.",
    style: { backgroundImage: `linear-gradient(160deg, rgba(255,215,120,.25), rgba(255,255,255,0)), url(${IMG.glitter})` },
  },
  {
    slug: "ornament",
    name: "ornament",
    file: "03_ornament.fldr",
    tab: "#0c0c0e",
    ink: "#0c0c0e",
    blurb: "lace, trims and borders. the decorative edge of everything.",
    style: { backgroundImage: `url(${IMG.lace})`, filter: "grayscale(1) contrast(1.5) brightness(.9)" },
  },
  {
    slug: "self",
    name: "self",
    file: "04_self.fldr",
    tab: "#8a1538",
    ink: "#8a1538",
    blurb: "four frames, one self. portraits, diaries and the photobooth.",
    booth: true,
    style: { background: "#f4f1ec" },
  },
  {
    slug: "everyday",
    name: "everyday",
    file: "05_everyday.fldr",
    tab: "#ffd400",
    ink: "#a68600",
    blurb: "bagels, umbrellas and other bright, ordinary things.",
    style: { backgroundImage: `linear-gradient(0deg, rgba(255,212,0,.75), rgba(255,236,77,.55)), url(${IMG.yolk})`, backgroundBlendMode: "multiply" },
  },
];

export const topicBy = (slug) => TOPICS.find((t) => t.slug === slug);
