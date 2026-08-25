"use client";

import { RevealWall } from "./shared/RevealWall";
import { GLTFRoomBase } from "./shared/GLTFRoomBase";
import type { RoomComponentProps } from "./types";

const HIDDEN = ["Painting_RevealWall"];

export function PaintingRoom({ centerZ, active, reducedMotion }: RoomComponentProps) {
  return (
    <group>
      <GLTFRoomBase url="/models/painting.glb" hiddenNodeNames={HIDDEN} />
      <RevealWall
        position={[-2.5, 1.9, centerZ]}
        rotation={[0, Math.PI / 2, 0]}
        width={8.2}
        height={2.8}
        beforeColor="#4a4438"
        afterColor="#d9c9a3"
        active={active}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
