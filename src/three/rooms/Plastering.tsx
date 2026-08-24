"use client";

import { RevealWall } from "./shared/RevealWall";
import type { RoomComponentProps } from "./types";

export function PlasteringRoom({ centerZ, active, reducedMotion }: RoomComponentProps) {
  return (
    <group>
      <RevealWall
        position={[0, 1.9, centerZ - 4]}
        rotation={[0, 0, 0]}
        width={5.6}
        height={2.8}
        beforeColor="#59544a"
        afterColor="#efece3"
        active={active}
        reducedMotion={reducedMotion}
      />
      {/* trowel */}
      <mesh position={[1.6, 0.9, centerZ + 2.6]} rotation={[0, 0.4, 0.2]} castShadow>
        <boxGeometry args={[0.35, 0.02, 0.16]} />
        <meshStandardMaterial color="#c8c8c8" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* mixing bucket */}
      <mesh position={[-1.6, 0.3, centerZ + 2.6]} castShadow>
        <cylinderGeometry args={[0.32, 0.28, 0.55, 20]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.6} />
      </mesh>
    </group>
  );
}
