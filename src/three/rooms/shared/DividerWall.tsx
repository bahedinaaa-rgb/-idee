"use client";

import { CORRIDOR_WIDTH, CORRIDOR_HEIGHT } from "@/three/layout";
import { palette } from "@/three/palette";

interface DividerWallProps {
  z: number;
  opening?: boolean;
  doorWidth?: number;
  doorHeight?: number;
}

// A full-width partition at a zone boundary with a doorway-sized opening,
// so each room reads as a distinct, physically separated space glimpsed
// through a doorway rather than an open-plan strip where every zone's
// props are visible simultaneously down the corridor.
export function DividerWall({ z, opening = true, doorWidth = 2.3, doorHeight = 2.5 }: DividerWallProps) {
  const sideWidth = (CORRIDOR_WIDTH - doorWidth) / 2;
  const thickness = 0.2;

  if (!opening) {
    return (
      <mesh position={[0, CORRIDOR_HEIGHT / 2, z]} receiveShadow>
        <boxGeometry args={[CORRIDOR_WIDTH, CORRIDOR_HEIGHT, thickness]} />
        <meshStandardMaterial color={palette.corridorWall} roughness={0.8} />
      </mesh>
    );
  }

  return (
    <group>
      <mesh position={[-(doorWidth / 2 + sideWidth / 2), CORRIDOR_HEIGHT / 2, z]} receiveShadow>
        <boxGeometry args={[sideWidth, CORRIDOR_HEIGHT, thickness]} />
        <meshStandardMaterial color={palette.corridorWall} roughness={0.8} />
      </mesh>
      <mesh position={[doorWidth / 2 + sideWidth / 2, CORRIDOR_HEIGHT / 2, z]} receiveShadow>
        <boxGeometry args={[sideWidth, CORRIDOR_HEIGHT, thickness]} />
        <meshStandardMaterial color={palette.corridorWall} roughness={0.8} />
      </mesh>
      <mesh position={[0, (CORRIDOR_HEIGHT + doorHeight) / 2, z]} receiveShadow>
        <boxGeometry args={[doorWidth, CORRIDOR_HEIGHT - doorHeight, thickness]} />
        <meshStandardMaterial color={palette.corridorWall} roughness={0.8} />
      </mesh>
      {/* door trim accent */}
      <mesh position={[0, doorHeight, z]}>
        <boxGeometry args={[doorWidth + 0.1, 0.06, thickness + 0.02]} />
        <meshStandardMaterial color={palette.gold} roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}
