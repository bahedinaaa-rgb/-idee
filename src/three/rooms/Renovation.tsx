"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RevealWall } from "./shared/RevealWall";
import type { RoomComponentProps } from "./types";

export function RenovationRoom({ centerZ, active, reducedMotion }: RoomComponentProps) {
  const furnitureRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!furnitureRef.current) return;
    const target = active ? 1 : 0.001;
    const s = furnitureRef.current.scale;
    const speed = reducedMotion ? 1 : delta * 1.6;
    s.x += (target - s.x) * Math.min(1, speed);
    s.y += (target - s.y) * Math.min(1, speed);
    s.z += (target - s.z) * Math.min(1, speed);
  });

  return (
    <group>
      {/* full back wall transformation */}
      <RevealWall
        position={[0, 1.9, centerZ - 4]}
        width={6.2}
        height={2.9}
        beforeColor="#3d382e"
        afterColor="#efe9dc"
        active={active}
        reducedMotion={reducedMotion}
      />
      {/* floor transformation */}
      <RevealWall
        position={[0, 0.02, centerZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        width={4.5}
        height={8}
        beforeColor="#2c261e"
        afterColor="#8a6a45"
        active={active}
        reducedMotion={reducedMotion}
      />
      {/* new furniture that appears once transformed */}
      <group ref={furnitureRef} position={[0, 0, centerZ + 1.5]} scale={[0.001, 0.001, 0.001]}>
        <mesh position={[-1.1, 0.35, 0]} castShadow>
          <boxGeometry args={[1.6, 0.7, 0.7]} />
          <meshStandardMaterial color="#8a8478" roughness={0.6} />
        </mesh>
        <mesh position={[1.3, 0.25, 0.4]} castShadow>
          <boxGeometry args={[0.8, 0.5, 0.8]} />
          <meshStandardMaterial color="#c9a45c" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.02, -1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.3, 32]} />
          <meshStandardMaterial color="#e8e4dc" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
