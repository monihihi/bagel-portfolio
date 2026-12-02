import * as THREE from "three";

export const R = 1.55;
export const T = 0.92;
export const FLAT = 0.74;

const lump = (x, y, z) => {
  const a = Math.atan2(y, x);
  return 0.045 * Math.sin(a * 3 + 1.3) + 0.02 * Math.sin(a * 7 + 0.4) + 0.012 * Math.sin(z * 5 + a * 4);
};

export const bagelGeometry = () => {
  const geo = new THREE.TorusGeometry(R, T, 96, 220);
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  const v = new THREE.Vector3();
  const nn = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    nn.fromBufferAttribute(n, i);
    v.addScaledVector(nn, lump(v.x, v.y, v.z));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  return geo;
};

export const surfacePoint = (u, v) => {
  const normal = new THREE.Vector3(Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v));
  const pos = new THREE.Vector3((R + T * Math.cos(v)) * Math.cos(u), (R + T * Math.cos(v)) * Math.sin(u), T * Math.sin(v));
  pos.addScaledVector(normal, lump(pos.x, pos.y, pos.z) + 0.04);
  return { pos, normal };
};

const canvas = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")];
};

const STOPS = [
  [0, "#d08a43"], [0.1, "#bf7029"], [0.2, "#a5521a"], [0.27, "#9c4b16"], [0.36, "#b8692b"],
  [0.45, "#ddae72"], [0.5, "#ecd0a0"], [0.58, "#e9c895"], [0.75, "#dfb784"], [0.9, "#d59a56"], [1, "#d08a43"],
];

export const crustTexture = () => {
  const [c, g] = canvas(1024, 512);
  const grad = g.createLinearGradient(0, 0, 0, 512);
  STOPS.forEach(([uv, col]) => grad.addColorStop(1 - uv, col));
  g.fillStyle = grad;
  g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 1100; i++) {
    const x = Math.random() * 1024, y = Math.random() * 512, r = 4 + Math.random() * 30;
    const dark = Math.random() < 0.55;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, dark ? "rgba(100,42,8,0.16)" : "rgba(255,228,170,0.14)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 5000; i++) {
    g.fillStyle = `rgba(${Math.random() < 0.5 ? "80,35,8" : "255,240,210"},${Math.random() * 0.22})`;
    g.fillRect(Math.random() * 1024, Math.random() * 512, 1.5, 1.5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
};

export const bumpTexture = () => {
  const [c, g] = canvas(1024, 512);
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * 1024, y = Math.random() * 512, r = 2 + Math.random() * 14;
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    const l = Math.random() < 0.5 ? 255 : 0;
    rg.addColorStop(0, `rgba(${l},${l},${l},0.12)`);
    rg.addColorStop(1, "rgba(128,128,128,0)");
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
};
