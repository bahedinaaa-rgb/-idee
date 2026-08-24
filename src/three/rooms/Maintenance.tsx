"use client";

import type { RoomComponentProps } from "./types";

export function MaintenanceRoom({ centerZ }: RoomComponentProps) {
  return (
    <group position={[0, 0, centerZ]}>
      {/* ladder */}
      <group position={[-1.6, 0, -1]} rotation={[0, 0.3, 0]}>
        {[0.3, 0.9, 1.5].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} castShadow>
            <boxGeometry args={[0.5, 0.04, 0.04]} />
            <meshStandardMaterial color="#c9a45c" metalness={0.4} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[-0.23, 0.9, 0]}>
          <boxGeometry args={[0.04, 1.8, 0.04]} />
          <meshStandardMaterial color="#8a8478" metalness={0.3} roughness={0.5} />
        </mesh>
        <mesh position={[0.23, 0.9, 0]}>
          <boxGeometry args={[0.04, 1.8, 0.04]} />
          <meshStandardMaterial color="#8a8478" metalness={0.3} roughness={0.5} />
        </mesh>
      </group>
      {/* toolbox */}
      <mesh position={[0.9, 0.22, 2.2]} castShadow>
        <boxGeometry args={[0.6, 0.35, 0.3]} />
        <meshStandardMaterial color="#40454c" roughness={0.5} />
      </mesh>
      <mesh position={[0.9, 0.42, 2.2]} rotation={[0, 0, 0.0]}>
        <torusGeometry args={[0.16, 0.02, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#40454c" metalness={0.4} />
      </mesh>
      {/* small repair patch on wall */}
      <mesh position={[2.1, 1.6, -3.4]}>
        <planeGeometry args={[1, 0.8]} />
        <meshStandardMaterial color="#efece3" roughness={0.7} />
      </mesh>
      <mesh position={[2.1, 1.6, -3.39]}>
        <planeGeometry args={[0.4, 0.3]} />
        <meshStandardMaterial color="#c9c4b6" roughness={0.9} />
      </mesh>
    </group>
  );
}
