"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useExperience } from "@/store/experience";
import { CameraRig } from "./CameraRig";
import { Lighting } from "./Lighting";
import { House } from "./House";

export default function SceneCanvas() {
  const quality = useExperience((s) => s.quality);
  const dpr: [number, number] = quality === "low" ? [1, 1] : quality === "medium" ? [1, 1.5] : [1, 2];

  return (
    <Canvas
      shadows={quality === "high"}
      dpr={dpr}
      gl={{ antialias: quality !== "low", powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <color attach="background" args={["#0a0a0b"]} />
      <fog attach="fog" args={["#0a0a0b", 14, 46]} />
      <Suspense fallback={null}>
        <CameraRig />
        <Lighting quality={quality} />
        <House />
        {quality === "high" && (
          <EffectComposer multisampling={0}>
            <Bloom luminanceThreshold={0.5} intensity={0.35} mipmapBlur />
            <Vignette eskil={false} offset={0.15} darkness={0.6} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  );
}
