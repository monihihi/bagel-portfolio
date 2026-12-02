import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { bagelGeometry, crustTexture, bumpTexture, FLAT } from "./geometry";

const HALF_TAN = Math.tan(THREE.MathUtils.degToRad(15));

const Bagel = ({ icons, iconEls, state }) => {
  const group = useRef();
  const mesh = useRef();
  const geo = useMemo(bagelGeometry, []);
  const map = useMemo(crustTexture, []);
  const bump = useMemo(bumpTexture, []);
  const { camera, size } = useThree();
  const tmp = useMemo(() => ({ p: new THREE.Vector3(), n: new THREE.Vector3(), c: new THREE.Vector3() }), []);

  useEffect(() => {
    const aspect = size.width / size.height;
    camera.position.z = Math.max(8.4 / (2 * HALF_TAN), 6.3 / aspect / (2 * HALF_TAN));
    camera.updateProjectionMatrix();
  }, [size, camera]);

  useFrame((st, dt) => {
    const t = st.clock.elapsedTime;
    const e = 1 - Math.pow(1 - Math.min(1, t / 1.9), 3);
    const s = state.current;
    s.spinVel *= 0.94;
    mesh.current.rotation.z += dt * ((s.hover ? 0.025 : 0.14) + s.spinVel) + (1 - e) * dt * 4;
    const g = group.current;
    g.rotation.x += (-0.52 - s.my * 0.38 - g.rotation.x) * 0.06;
    g.rotation.y += (s.mx * 0.6 - g.rotation.y) * 0.06;
    g.scale.setScalar(0.5 + 0.5 * e);
    g.position.y = 0.45 + Math.sin(t * 0.8) * 0.07;
    g.updateMatrixWorld();
    const mw = mesh.current.matrixWorld;
    icons.forEach((ic, i) => {
      const el = iconEls.current[i];
      if (!el) return;
      tmp.p.copy(ic.pos).applyMatrix4(mw);
      tmp.n.copy(ic.normal).transformDirection(mw);
      const f = tmp.n.dot(tmp.c.copy(camera.position).sub(tmp.p).normalize());
      tmp.p.project(camera);
      const x = (tmp.p.x * 0.5 + 0.5) * size.width;
      const y = (-tmp.p.y * 0.5 + 0.5) * size.height;
      const o = Math.min(1, Math.max(0, (f - 0.12) * 5)) * Math.max(0, e * 1.4 - 0.4);
      el.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${0.72 + 0.34 * Math.max(f, 0)})`;
      el.style.opacity = o;
      el.style.pointerEvents = o > 0.5 ? "auto" : "none";
      el.style.zIndex = String(Math.round(f * 100) + 100);
    });
  });

  return (
    <group ref={group}>
      <mesh ref={mesh} geometry={geo} scale={[1, 1, FLAT]}>
        <meshPhysicalMaterial
          map={map}
          bumpMap={bump}
          bumpScale={1.4}
          roughness={0.5}
          clearcoat={0.55}
          clearcoatRoughness={0.4}
          sheen={0.5}
          sheenColor="#ffcf8a"
          sheenRoughness={0.6}
        />
      </mesh>
    </group>
  );
};

export const BagelScene = (props) => (
  <Canvas dpr={[1, 2]} camera={{ fov: 30, position: [0, 0, 12] }} gl={{ alpha: true, antialias: true }} data-testid="bagel-canvas">
    <ambientLight intensity={0.45} />
    <hemisphereLight args={["#ffffff", "#f1c88e", 0.7]} />
    <directionalLight position={[3, 5, 7]} intensity={2.4} color="#fff6e8" />
    <directionalLight position={[-5, -3, 4]} intensity={0.6} color="#ffd9a8" />
    <pointLight position={[0, 0, -4]} intensity={8} color="#ffb35c" />
    <Bagel {...props} />
  </Canvas>
);
