"use client";

import type { QualityTier } from "@/store/experience";
import { ENTRANCE_Z, corridorCenterZ } from "@/three/layout";

export function Lighting({ quality }: { quality: QualityTier }) {
  const shadows = quality === "high";

  return (
    <>
      <ambientLight intensity={0.35} color="#e9e4d8" />
      <directionalLight
        position={[6, 10, ENTRANCE_Z + 4]}
        intensity={0.6}
        color="#fff4de"
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
      />
      <hemisphereLight
        color="#cfd8dc"
        groundColor="#0e0d0b"
        intensity={0.25}
        position={[0, 5, corridorCenterZ]}
      />
    </>
  );
}
