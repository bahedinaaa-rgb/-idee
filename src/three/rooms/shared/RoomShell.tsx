"use client";

import { CORRIDOR_WIDTH, CORRIDOR_HEIGHT, ZONE_DEPTH } from "@/three/layout";
import { palette } from "@/three/palette";

interface RoomShellProps {
  centerZ: number;
  accent: string;
  quality: "high" | "medium" | "low";
  label: string;
  index: number;
}

// Generic corridor-zone shell: floor patch, side wall accents and a ceiling
// spot. Every room composes this plus its own props, so replacing this
// shell with real architecture later only touches this one file.
export function RoomShell({ centerZ, accent, quality, label, index }: RoomShellProps) {
  const halfW = CORRIDOR_WIDTH / 2;
  const castShadows = quality !== "low";

  return (
    <group>
      <mesh
        position={[0, 0, centerZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow={castShadows}
      >
        <planeGeometry args={[CORRIDOR_WIDTH, ZONE_DEPTH]} />
        <meshStandardMaterial color={palette.corridorFloor} roughness={0.85} metalness={0.05} />
      </mesh>

      {/* left accent wall panel */}
      <mesh position={[-halfW, CORRIDOR_HEIGHT / 2, centerZ]} receiveShadow={castShadows}>
        <boxGeometry args={[0.15, CORRIDOR_HEIGHT, ZONE_DEPTH - 0.4]} />
        <meshStandardMaterial color={accent} roughness={0.7} metalness={0.08} />
      </mesh>

      {/* right accent wall panel */}
      <mesh position={[halfW, CORRIDOR_HEIGHT / 2, centerZ]} receiveShadow={castShadows}>
        <boxGeometry args={[0.15, CORRIDOR_HEIGHT, ZONE_DEPTH - 0.4]} />
        <meshStandardMaterial color={accent} roughness={0.7} metalness={0.08} />
      </mesh>

      {quality !== "low" && (
        <pointLight
          position={[0, CORRIDOR_HEIGHT - 0.3, centerZ]}
          intensity={6}
          distance={9}
          decay={2}
          color="#fff2d8"
          castShadow={quality === "high"}
        />
      )}

      {/* floor number marker, subtle wayfinding detail */}
      <mesh position={[-halfW + 0.4, 0.02, centerZ + ZONE_DEPTH / 2 - 0.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.22, 24]} />
        <meshStandardMaterial color={palette.gold} roughness={0.4} metalness={0.4} />
      </mesh>
      <group name={`zone-${index}-${label}`} />
    </group>
  );
}
