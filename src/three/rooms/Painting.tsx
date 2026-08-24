"use client";

import { RevealWall } from "./shared/RevealWall";
import type { RoomComponentProps } from "./types";

export function PaintingRoom({ centerZ, active, reducedMotion }: RoomComponentProps) {
  return (
    <group>
      <RevealWall
        position={[-3.15, 1.9, centerZ]}
        rotation={[0, Math.PI / 2, 0]}
        width={ZONE_INNER_DEPTH}
        height={2.8}
        beforeColor="#4a4438"
        afterColor="#d9c9a3"
        active={active}
        reducedMotion={reducedMotion}
      />
      {/* paint cans */}
      {[-1.4, -0.9, -0.4].map((x, i) => (
        <mesh key={i} position={[x, 0.25, centerZ + 3]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.5, 20]} />
          <meshStandardMaterial color={i === 1 ? "#c9a45c" : "#e8e4dc"} roughness={0.4} metalness={0.2} />
        </mesh>
      ))}
      {/* roller/tray */}
      <mesh position={[1.4, 0.06, centerZ + 3.2]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <boxGeometry args={[0.7, 1, 0.12]} />
        <meshStandardMaterial color="#2b2c30" roughness={0.6} />
      </mesh>
      <mesh position={[1.4, 0.35, centerZ + 2.9]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.9, 16]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.5} />
      </mesh>
      {/* drop cloth */}
      <mesh position={[0.9, 0.005, centerZ + 3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.8, 1.6]} />
        <meshStandardMaterial color="#efe9dc" roughness={0.9} />
      </mesh>
    </group>
  );
}

const ZONE_INNER_DEPTH = 8.2;
