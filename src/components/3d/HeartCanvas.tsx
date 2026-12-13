"use client";
import { Suspense, type MutableRefObject } from "react";
import { Canvas } from "@react-three/fiber";
import HeartModel from "./HeartModel";
import ParticleField from "./ParticleField";
import CameraController from "./CameraController";

type Props = {
  progress: MutableRefObject<number>;
  active: MutableRefObject<string>;
  mobile: boolean;
};

export default function HeartCanvas({ progress, active, mobile }: Props) {
  return (
    <Canvas dpr={mobile ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0, 6.2], fov: 38 }} gl={{ antialias: !mobile, powerPreference: "high-performance" }} aria-hidden>
      <color attach="background" args={["#100D10"]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 2, 4]} intensity={2.2} color="#fff0e8" />
      <pointLight position={[-4, 1, -2]} intensity={30} color="#c0273f" />
      <Suspense fallback={null}>
        <HeartModel progress={progress} active={active} />
      </Suspense>
      <ParticleField count={mobile ? 150 : 450} />
      <CameraController progress={progress} />
    </Canvas>
  );
}
