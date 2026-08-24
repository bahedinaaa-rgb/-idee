"use client";

import { RevealWall } from "./shared/RevealWall";
import type { RoomComponentProps } from "./types";

export function BathroomRoom({ centerZ, active, reducedMotion }: RoomComponentProps) {
  return (
    <group>
      <RevealWall
        position={[3.15, 1.9, centerZ]}
        rotation={[0, -Math.PI / 2, 0]}
        width={8.2}
        height={2.8}
        beforeColor="#4a4238"
        afterColor="#dfe6e6"
        active={active}
        reducedMotion={reducedMotion}
      />
      {/* bathtub */}
      <mesh position={[-1.2, 0.28, centerZ - 1.6]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.5, 0.8]} />
        <meshStandardMaterial color="#f2f1ec" roughness={0.2} metalness={0.05} />
      </mesh>
      {/* vanity counter */}
      <mesh position={[-1.4, 0.5, centerZ + 2]} castShadow receiveShadow>
        <boxGeometry args={[1.3, 0.08, 0.55]} />
        <meshStandardMaterial color="#2b2c30" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[-1.4, 0.25, centerZ + 2]} castShadow>
        <boxGeometry args={[1.3, 0.5, 0.5]} />
        <meshStandardMaterial color="#3a3a3e" roughness={0.5} />
      </mesh>
      {/* sink basin */}
      <mesh position={[-1.4, 0.56, centerZ + 2]}>
        <cylinderGeometry args={[0.24, 0.2, 0.08, 24]} />
        <meshStandardMaterial color="#f5f4ef" roughness={0.15} />
      </mesh>
      {/* mirror */}
      <mesh position={[-1.4, 1.5, centerZ + 2.3]}>
        <planeGeometry args={[0.7, 0.9]} />
        <meshStandardMaterial color="#8fa5ab" roughness={0.05} metalness={0.6} />
      </mesh>
      {/* toilet */}
      <mesh position={[1.1, 0.22, centerZ + 2.2]} castShadow>
        <boxGeometry args={[0.42, 0.42, 0.55]} />
        <meshStandardMaterial color="#f2f1ec" roughness={0.2} />
      </mesh>
      <mesh position={[1.1, 0.55, centerZ + 2.4]} castShadow>
        <boxGeometry args={[0.42, 0.28, 0.16]} />
        <meshStandardMaterial color="#f2f1ec" roughness={0.2} />
      </mesh>
      {/* shower glass panel */}
      <mesh position={[1.1, 1.2, centerZ - 1.6]}>
        <planeGeometry args={[1, 2]} />
        <meshPhysicalMaterial
          color="#bcd4d6"
          roughness={0.05}
          transmission={0.7}
          thickness={0.1}
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}
