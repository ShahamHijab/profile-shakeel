"use client";
import type { MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

// Maps scroll progress (0-1) to camera position. Tune against the model.
export default function CameraController({ progress }: { progress: MutableRefObject<number> }) {
  useFrame(({ camera, size }) => {
    const p = progress.current;
    const fit = Math.max(1, 1.1 / (size.width / size.height)); // pull back on tall (phone) screens
    const close = ease(clamp((p - 0.25) / 0.15));   // 25-40%: move closer
    const inside = ease(clamp((p - 0.7) / 0.15));   // 70-85%: explore the interior
    const out = ease(clamp((p - 0.85) / 0.15));     // 85-100%: pull back
    const z = (6.2 - 2.4 * close - 0.6 * inside) * fit + 4 * out;
    camera.position.set(0.4 * inside, 0.1 * inside, z);
    camera.lookAt(0, 0, 0);
  });
  return null;
}
