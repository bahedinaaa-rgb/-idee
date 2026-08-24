"use client";

import type { RoomComponentProps } from "./types";

export function JoineryRoom({ centerZ }: RoomComponentProps) {
  return (
    <group position={[0, 0, centerZ]}>
      {/* door frame */}
      <mesh position={[-1.4, 1.15, 0]} castShadow>
        <boxGeometry args={[0.12, 2.3, 0.14]} />
        <meshStandardMaterial color="#5a3f2a" roughness={0.5} />
      </mesh>
      <mesh position={[-0.4, 1.15, 0]} castShadow>
        <boxGeometry args={[0.12, 2.3, 0.14]} />
        <meshStandardMaterial color="#5a3f2a" roughness={0.5} />
      </mesh>
      <mesh position={[-0.9, 2.28, 0]} castShadow>
        <boxGeometry args={[1.1, 0.12, 0.14]} />
        <meshStandardMaterial color="#5a3f2a" roughness={0.5} />
      </mesh>
      {/* door slab */}
      <mesh position={[-0.85, 1.05, 0.1]} castShadow>
        <boxGeometry args={[0.9, 2.05, 0.06]} />
        <meshStandardMaterial color="#7a5636" roughness={0.4} />
      </mesh>
      <mesh position={[-0.55, 1.05, 0.14]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#c9a45c" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* architrave sample */}
      <mesh position={[1, 1, 0.05]} castShadow>
        <boxGeometry args={[0.12, 1.8, 0.03]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.4} />
      </mesh>
      {/* bespoke shelving unit */}
      <group position={[1.9, 0, -1.5]}>
        {[0.3, 0.9, 1.5].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.1, 0.05, 0.35]} />
            <meshStandardMaterial color="#6b4a30" roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[-0.5, 0.9, 0]}>
          <boxGeometry args={[0.05, 1.8, 0.35]} />
          <meshStandardMaterial color="#6b4a30" roughness={0.5} />
        </mesh>
        <mesh position={[0.5, 0.9, 0]}>
          <boxGeometry args={[0.05, 1.8, 0.35]} />
          <meshStandardMaterial color="#6b4a30" roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
}
