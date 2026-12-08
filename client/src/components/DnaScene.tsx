import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createElement, useEffect, useMemo, useRef, useState } from "react";

const PURPLE = "#9a19f5";
const LILAC = "#d9b2ff";
const h = createElement;
const STRAND_RADIUS = 0.105;
const SPIN_PERIOD_SECONDS = 24;

function makeHelixCurve(phase: number) {
  const points: THREE.Vector3[] = [];
  const turns = 3.15;
  const segments = 180;
  for (let index = 0; index <= segments; index += 1) {
    const progress = index / segments;
    const angle = progress * Math.PI * 2 * turns + phase;
    points.push(new THREE.Vector3(Math.cos(angle) * 1.28, (progress - 0.5) * 6.9, Math.sin(angle) * 1.28));
  }
  return new THREE.CatmullRomCurve3(points);
}

function orientBetween(object: THREE.Object3D, start: THREE.Vector3, end: THREE.Vector3) {
  const midpoint = start.clone().add(end).multiplyScalar(0.5);
  const direction = end.clone().sub(start);
  object.position.copy(midpoint);
  object.scale.set(1, direction.length(), 1);
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
}

function DnaModel({ reducedMotion }: { reducedMotion: boolean }) {
  const spinGroup = useRef<THREE.Group>(null);
  const detailGroup = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const scroll = useRef(0);
  const curves = useMemo(() => [makeHelixCurve(0), makeHelixCurve(Math.PI)], []);
  const strandGeometries = useMemo(() => curves.map((curve) => new THREE.TubeGeometry(curve, 180, STRAND_RADIUS, 12, false)), [curves]);
  const rungs = useMemo(() => {
    const items: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];
    for (let index = 0; index <= 32; index += 1) {
      const progress = index / 32;
      if (index % 2 === 0) {
        const start = curves[0].getPointAt(progress);
        const end = curves[1].getPointAt(progress);
        const direction = end.clone().sub(start).normalize();
        const inset = STRAND_RADIUS + 0.035;
        items.push({ start: start.add(direction.clone().multiplyScalar(inset)), end: end.add(direction.clone().multiplyScalar(-inset)) });
      }
    }
    return items;
  }, [curves]);
  const particles = useMemo(() => {
    const positions = new Float32Array(22 * 3);
    for (let index = 0; index < 22; index += 1) {
      const angle = index * 2.399;
      const radius = 2.1 + (index % 4) * 0.22;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = ((index % 11) - 5) * 0.7;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  useEffect(() => {
    const onScroll = () => { scroll.current = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state, delta) => {
    if (!spinGroup.current || !detailGroup.current) return;
    const targetX = reducedMotion ? 0.06 : pointer.y * 0.12;
    const targetZ = reducedMotion ? -0.34 : -0.34 + pointer.x * 0.1;
    detailGroup.current.rotation.x = THREE.MathUtils.lerp(detailGroup.current.rotation.x, targetX, 0.04);
    detailGroup.current.rotation.z = THREE.MathUtils.lerp(detailGroup.current.rotation.z, targetZ + 0.34, 0.04);
    detailGroup.current.position.y = THREE.MathUtils.lerp(detailGroup.current.position.y, Math.sin(state.clock.elapsedTime * 0.42) * 0.08 - scroll.current * 0.14, 0.04);
    if (!reducedMotion) spinGroup.current.rotation.y += delta * (Math.PI * 2 / SPIN_PERIOD_SECONDS);
  });

  const strandMeshes = strandGeometries.map((geometry, index) => h("mesh", { key: `strand-${index}`, geometry }, h("meshPhysicalMaterial", {
    color: index === 0 ? "#6f24c1" : "#b26bea", emissive: "#431078", emissiveIntensity: 0.08, roughness: 0.035, metalness: 0.02, transmission: 0.96, ior: 1.52, thickness: 0.38, attenuationColor: index === 0 ? "#5b21b6" : "#8b5cf6", attenuationDistance: 1.8, transparent: true, opacity: 0.78, clearcoat: 1, clearcoatRoughness: 0.035,
  })));
  const rungMeshes = rungs.map(({ start, end }, index) => h("mesh", { key: `rung-${index}`, ref: (object: THREE.Object3D | null) => object && orientBetween(object, start, end) }, h("cylinderGeometry", { args: [0.018, 0.018, 1, 8] }), h("meshPhysicalMaterial", {
    color: "#f2e8ff", emissive: "#8b5cf6", emissiveIntensity: 0.18, roughness: 0.025, metalness: 0.02, transmission: 0.94, ior: 1.5, thickness: 0.22, transparent: true, opacity: 0.7, clearcoat: 1, clearcoatRoughness: 0.03,
  })));
  const particleMesh = h("points", null, h("bufferGeometry", null, h("bufferAttribute", { attach: "attributes-position", args: [particles, 3], count: particles.length / 3 })), h("pointsMaterial", { color: LILAC, size: 0.065, transparent: true, opacity: 0.9, sizeAttenuation: true }));

  return h("group", { ref: spinGroup, rotation: [0, -0.18, -0.34] },
    h("group", { ref: detailGroup, rotation: [0.04, 0, 0] },
      ...strandMeshes,
      ...rungMeshes,
      particleMesh,
    ),
  );
}

function SceneEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    return () => {
      if (scene.environment === target.texture) scene.environment = null;
      target.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function SceneFallback() {
  return <div className="dna-static-fallback" aria-hidden="true"><span /><span /><span /><span /></div>;
}

export function DnaScene() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    try {
      const canvas = document.createElement("canvas");
      setWebgl(Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
    } catch {
      setWebgl(false);
    }
    return () => media.removeEventListener("change", update);
  }, []);

  if (!webgl) return <SceneFallback />;

  return h(Canvas, { className: "dna-canvas", dpr: [1, 1.5], camera: { position: [0, 0.2, 9.2], fov: 34 }, gl: { antialias: true, alpha: true, powerPreference: "high-performance" }, fallback: h(SceneFallback, null) },
    h(SceneEnvironment, null),
    h("ambientLight", { intensity: 0.38 }),
    h("pointLight", { position: [1.4, 2.8, 5], color: "#ffffff", intensity: 18, distance: 10 }),
    h("pointLight", { position: [2.5, 3.5, 4], color: LILAC, intensity: 9, distance: 10 }),
    h("pointLight", { position: [-3, -2, 1], color: PURPLE, intensity: 11, distance: 8 }),
    h(DnaModel, { reducedMotion }),
    h(EffectComposer, { multisampling: 0, children: h(Bloom, { intensity: 0.65, luminanceThreshold: 0.72, luminanceSmoothing: 0.28, mipmapBlur: true }) }),
  );
}
