"use client";

import { useExperience } from "@/store/experience";
import {
  roomZones,
  corridorCenterZ,
  corridorLength,
  ENTRANCE_Z,
  CORRIDOR_WIDTH,
  CORRIDOR_HEIGHT,
  dividerBoundaries,
} from "@/three/layout";
import { zoneAccent, palette } from "@/three/palette";
import { roomRegistry } from "@/three/rooms";
import { RoomShell } from "@/three/rooms/shared/RoomShell";
import { Hallway } from "@/three/rooms/Hallway";
import { DividerWall } from "@/three/rooms/shared/DividerWall";
import type { ServiceCategory } from "@/data/services";

export function House() {
  const { currentRoomIndex, quality, reducedMotion } = useExperience();

  return (
    <group>
      {/* corridor enclosure: floor / ceiling strips spanning the whole run */}
      <mesh
        position={[0, -0.01, corridorCenterZ]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow={quality !== "low"}
      >
        <planeGeometry args={[CORRIDOR_WIDTH + 0.3, corridorLength + 4]} />
        <meshStandardMaterial color={palette.corridorFloor} roughness={0.9} />
      </mesh>
      <mesh position={[0, CORRIDOR_HEIGHT, corridorCenterZ]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[CORRIDOR_WIDTH + 0.3, corridorLength + 4]} />
        <meshStandardMaterial color={palette.corridorCeiling} roughness={0.95} />
      </mesh>

      <Hallway />

      {roomZones.map((zone) => {
        const RoomComponent = roomRegistry[zone.key as ServiceCategory];
        const active = zone.index === currentRoomIndex;
        return (
          <group key={zone.key}>
            <RoomShell
              centerZ={zone.centerZ}
              accent={zoneAccent[zone.key] ?? palette.corridorWall}
              quality={quality}
              label={zone.key}
              index={zone.index}
            />
            <RoomComponent
              centerZ={zone.centerZ}
              active={active}
              quality={quality}
              reducedMotion={reducedMotion}
            />
          </group>
        );
      })}

      {dividerBoundaries.map((b, i) => (
        <DividerWall key={i} z={b.z} opening={b.opening} />
      ))}

      {/* front door light spill */}
      <pointLight position={[0, 2.2, ENTRANCE_Z]} intensity={4} distance={10} color="#fff6e0" />
    </group>
  );
}
