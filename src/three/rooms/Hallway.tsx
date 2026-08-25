"use client";

import { ENTRANCE_Z } from "@/three/layout";
import { palette } from "@/three/palette";

export function Hallway() {
  return (
    <group>
      {/* front door frame */}
      <mesh position={[0, 1.2, ENTRANCE_Z + 0.05]} castShadow>
        <boxGeometry args={[1.6, 2.4, 0.08]} />
        <meshStandardMaterial color={palette.charcoal} roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.2, ENTRANCE_Z]}>
        <boxGeometry args={[1.3, 2.2, 0.04]} />
        <meshStandardMaterial color="#0e0f11" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* console table */}
      <mesh position={[1.6, 0.45, ENTRANCE_Z - 1]} castShadow receiveShadow>
        <boxGeometry args={[1, 0.06, 0.4]} />
        <meshStandardMaterial color={palette.gold} roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[1.6, 0.22, ENTRANCE_Z - 1]}>
        <cylinderGeometry args={[0.03, 0.03, 0.44, 8]} />
        <meshStandardMaterial color="#111" />
      </mesh>
    </group>
  );
}
