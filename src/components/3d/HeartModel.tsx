"use client";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Color, Group, MathUtils, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { hotspots } from "@/data/site";

const URL = "/models/heart.glb";
const S = 12; // the file is ~0.28 units tall; scale to scene size

// Measured from the file: the front-half pieces are saved "swung open" and close onto the
// back half by a 165 degree turn about a vertical hinge at this point (x, z).
const PIVOT = new Vector3(-0.00997, 0, -0.0035);
const CLOSED_X = -0.0825; // horizontal centre of the closed heart
const OPEN_X = -0.0115;   // horizontal centre of the fully open heart
const CENTER_Y = 0.175;
const CENTER_Z = -0.0035;
const CLOSE_ANGLE = MathUtils.degToRad(165);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

type Parts = { hinge: Group; tagged: { mesh: Mesh; id: string }[]; mats: MeshStandardMaterial[] };

function prepare(scene: Group): Parts {
  const cached = scene.userData.parts as Parts | undefined;
  if (cached) return cached;
  const hinge = new Group();
  hinge.position.copy(PIVOT);
  scene.add(hinge);
  const meshes: Mesh[] = [];
  scene.traverse((o) => { if ((o as Mesh).isMesh) meshes.push(o as Mesh); });
  const tagged: Parts["tagged"] = [];
  const mats: MeshStandardMaterial[] = [];
  for (const m of meshes) {
    const n = m.name.replace(/_/g, " ").toLowerCase();
    if (n.includes("stand")) { m.visible = false; continue; } // hide the teaching-model stand
    const mat = (m.material as MeshStandardMaterial).clone();
    mat.emissive = new Color("#c0273f");
    mat.emissiveIntensity = 0;
    m.material = mat;
    mats.push(mat);
    if (n.includes("front half")) {
      hinge.add(m);
      m.position.set(-PIVOT.x, 0, -PIVOT.z);
    }
    for (const h of hotspots) if (h.mesh && n.includes(h.mesh)) tagged.push({ mesh: m, id: h.id });
  }
  const parts = { hinge, tagged, mats };
  scene.userData.parts = parts;
  return parts;
}

// Subtle lub-dub: about 2% scale change.
function beat(t: number) {
  const c = t % 0.95;
  const p = Math.exp(-Math.pow((c - 0.12) / 0.07, 2)) * 0.6 + Math.exp(-Math.pow((c - 0.34) / 0.09, 2)) * 0.4;
  return 1 + 0.022 * p;
}

type Props = { progress: MutableRefObject<number>; active: MutableRefObject<string> };

export default function HeartModel({ progress, active }: Props) {
  const { scene } = useGLTF(URL) as unknown as { scene: Group };
  const parts = useMemo(() => prepare(scene), [scene]);
  const root = useRef<Group>(null);
  const inner = useRef<Group>(null);

  useEffect(() => () => parts.mats.forEach((m) => m.dispose()), [parts]);

  useFrame(({ clock }) => {
    if (!root.current || !inner.current) return;
    const p = progress.current;
    const open = ease(clamp((p - 0.4) / 0.15)); // 40-55%: cutaway opens
    parts.hinge.rotation.y = -CLOSE_ANGLE * (1 - open);
    root.current.rotation.y = ease(clamp((p - 0.1) / 0.3)) * Math.PI * 2; // 10-40%: one slow turn
    root.current.scale.setScalar(1 + (beat(clock.elapsedTime) - 1) * (1 - 0.7 * open));
    const cx = MathUtils.lerp(CLOSED_X, OPEN_X, open);
    inner.current.position.set(-cx * S, -CENTER_Y * S, -CENTER_Z * S);
    const showing = p > 0.5 && p < 0.9;
    for (const t of parts.tagged) {
      const mat = t.mesh.material as MeshStandardMaterial;
      const target = showing && active.current === t.id ? 0.55 : 0;
      mat.emissiveIntensity = MathUtils.lerp(mat.emissiveIntensity, target, 0.15);
    }
  });

  return (
    <group ref={root}>
      <group ref={inner} scale={S}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload(URL);
